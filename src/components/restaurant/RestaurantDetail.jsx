import React, { useMemo, useState, useEffect } from 'react';
import { MapPin, Star, Clock, Phone, Info, ShoppingCart } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { MenuCategory } from '../menu/MenuCategory.jsx';
import { MenuList } from '../menu/MenuList.jsx';
import { useCartStore } from '../../store/cartStore.js';
import { useAuthStore } from '../../store/authStore.js';
import { cartAPI } from '../../api/cart.api.js';
import { Card, CardContent } from '../ui/Card.jsx';
import { Badge } from '../ui/Badge.jsx';
import { ToastContainer, showToast } from '../ui/ToastContainer.jsx';
import { SwitchRestaurantModal } from '../modals/SwitchRestaurantModal.jsx';

export const RestaurantDetail = ({ restaurant }) => {
  const navigate = useNavigate();
  const setItems = useCartStore((s) => s.setItems);
  const addItemOptimistic = useCartStore((s) => s.addItemOptimistic);
  const cartItems = useCartStore((s) => s.items);
  const isAuthenticated = !!useAuthStore((s) => s.token);
  const [pendingSwitchMenu, setPendingSwitchMenu] = useState(null);
  const [menuStock, setMenuStock] = useState({});

  // Initialize menuStock from restaurant.menus
  useEffect(() => {
    if (restaurant?.menus) {
      const stockMap = {};
      restaurant.menus.forEach(menu => {
        stockMap[menu.id] = menu.stock || 0;
      });
      setMenuStock(stockMap);
    }
  }, [restaurant?.id]);

  // Count items from this restaurant in cart
  const itemsFromThisRestaurant = useMemo(() => {
    return cartItems.filter((item) => item.restaurantId === restaurant?.id);
  }, [cartItems, restaurant?.id]);

  const itemsFromThisRestaurantCount = itemsFromThisRestaurant.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const menusByCategory = useMemo(() => {
    const menus = restaurant?.menus || [];
    return menus.reduce((acc, m) => {
      const stock = menuStock[m.id] !== undefined ? menuStock[m.id] : (Number.isFinite(m.stock) ? m.stock : m.available ? 1 : 0);
      const isAvailable = typeof m.isAvailable === 'boolean' ? m.isAvailable : !!m.available;
      const key = m.category || 'Menu';
      acc[key] = acc[key] || [];
      acc[key].push({ ...m, stock, isAvailable });
      return acc;
    }, {});
  }, [restaurant, menuStock]);

  if (!restaurant) return null;

  const handleConfirmSwitch = async () => {
    if (!pendingSwitchMenu) return;

    try {
      const result = await cartAPI.switchRestaurant(pendingSwitchMenu.id, 1);
      if (result?.success) {
        showToast('Keranjang diperbarui', 'success');
        // Sync cart
        try {
          const updatedCart = await cartAPI.get();
          setItems(updatedCart?.data || []);
        } catch {
          setItems([result.data]);
        }
      } else {
        showToast('Gagal mengganti restoran', 'error');
      }
    } catch (error) {
      showToast(error.message || 'Gagal mengganti restoran', 'error');
    } finally {
      setPendingSwitchMenu(null);
    }
  };

  const handleAdd = (menu) => {
    return new Promise(async (resolve, reject) => {
      if (!menu) {
        reject(new Error('Menu not found'));
        return;
      }
      if (!isAuthenticated) {
        showToast('Silakan login terlebih dahulu untuk menambah ke keranjang.', 'error');
        navigate('/login');
        reject(new Error('Not authenticated'));
        return;
      }

      // Check if cart has items from different restaurant
      const hasDifferentRestaurant = cartItems.length > 0 &&
        cartItems.some(item => item.restaurantId !== restaurant?.id);

      if (hasDifferentRestaurant) {
        // Show confirmation dialog instead of error
        setPendingSwitchMenu(menu);
        reject(new Error('Different restaurant'));
        return;
      }

      // Optimistic update: tambahkan ke cart langsung
      addItemOptimistic(menu, 1);
      const previousStock = menuStock[menu.id] || 0;
      // Update local stock for instant UI feedback
      setMenuStock(prev => ({
        ...prev,
        [menu.id]: Math.max(0, (prev[menu.id] || 0) - 1)
      }));

      try {
        const added = await cartAPI.add(menu.id, 1);
        if (!added?.success) {
          throw new Error('Failed to add to cart');
        }
      } catch (error) {
        // Restore local stock on error
        setMenuStock(prev => ({
          ...prev,
          [menu.id]: previousStock
        }));
        // Check for different restaurant error from backend
        if (error?.response?.data?.code === 409 ||
          error?.response?.data?.data === 'DIFFERENT_RESTAURANT') {
          setPendingSwitchMenu(menu);
          reject(new Error('Different restaurant'));
          return;
        }
        // Check for out of stock error
        if (error?.response?.data?.data === 'OUT_OF_STOCK') {
          showToast('Stok tidak mencukupi', 'error');
          reject(error);
          return;
        }
        showToast(error.message || 'Gagal menambahkan menu ke keranjang.', 'error');
        reject(error);
        return;
      }

      // Sync dengan server di background
      try {
        const updatedCart = await cartAPI.get();
        setItems(updatedCart?.data || []);
      } catch {
        // Silent fail, keep optimistic data
      }

      showToast('Ditambahkan ke keranjang', 'success');
      resolve();
    });
  };

  return (
    <div className="space-y-6 py-6 sm:py-8">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-[#2a2a2a] bg-[#1a1a1a] shadow-sm ring-1 ring-white/5">
        <div className="relative aspect-[16/10] sm:aspect-[21/9] bg-[#1a1a1a]">
          <img
            src={restaurant.photo || '/images/placeholder-restaurant.svg'}
            alt={restaurant.name}
            className="h-full w-full object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = '/images/placeholder-restaurant.svg';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_70%_30%,rgba(0,0,0,0.15),transparent_55%)]" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
                {restaurant.name}
              </h1>
              <p className="mt-1 flex items-center gap-1 text-sm text-white/90">
                <MapPin className="h-4 w-4" />
                {restaurant.address}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="rating" className="gap-1 backdrop-blur">
                <Star className="h-3 w-3 fill-white" />
                <span className="tabular-nums">{(restaurant.rating ?? 0).toFixed?.(1) ?? 0}</span>
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Restaurant Info Card */}
      <Card className="border-[#2a2a2a] bg-[#111111]">
        <CardContent className="p-4 sm:p-5">
          <div className="flex flex-wrap items-center gap-2 text-sm text-[#a1a1a1]">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#2a2a2a] bg-[#1a1a1a] px-3 py-1">
              <MapPin className="h-4 w-4 text-[#6b6b6b]" />
              <span className="font-medium text-white">{restaurant.city}</span>
            </div>
            {restaurant.phone && (
              <div className="inline-flex items-center gap-2 rounded-full border border-[#2a2a2a] bg-[#1a1a1a] px-3 py-1">
                <Phone className="h-4 w-4 text-[#6b6b6b]" />
                <span>{restaurant.phone}</span>
              </div>
            )}
            {restaurant._count?.menus != null && (
              <div className="inline-flex items-center gap-2 rounded-full border border-[#2a2a2a] bg-[#1a1a1a] px-3 py-1">
                <Info className="h-4 w-4 text-[#6b6b6b]" />
                <span>{restaurant._count.menus} menu tersedia</span>
              </div>
            )}
          </div>
          {restaurant.description && (
            <p className="mt-3 text-sm leading-relaxed text-[#a1a1a1]">{restaurant.description}</p>
          )}
        </CardContent>
      </Card>

      {/* Toast Container - Portal render ke body */}
      <ToastContainer />

      {/* Menu Section */}
      <div>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-white">Menu</h2>
            <p className="mt-1 text-sm text-[#a1a1a1]">Pilih menu, lalu tambah ke keranjang.</p>
          </div>
          {itemsFromThisRestaurantCount > 0 && (
            <Link
              to="/cart"
              className="inline-flex items-center gap-2 rounded-full bg-[#1a1a1a] px-3 py-1.5 text-sm font-medium text-white transition hover:bg-[#222222] border border-[#2a2a2a]"
            >
              <ShoppingCart className="h-4 w-4" />
              {itemsFromThisRestaurantCount} item di keranjang
            </Link>
          )}
        </div>

        {Object.entries(menusByCategory).map(([category, menus]) => (
          <div key={category} className="mb-6">
            <MenuCategory label={category} />
            <div className="mt-3">
              <MenuList menus={menus} onAdd={handleAdd} />
            </div>
          </div>
        ))}

        {!restaurant.menus?.length && (
          <Card className="border-[#2a2a2a] bg-[#111111] py-12 text-center">
            <CardContent>
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1a1a1a]">
                <Info className="h-6 w-6 text-[#6b6b6b]" />
              </div>
              <p className="text-sm font-semibold text-white">Menu belum tersedia</p>
              <p className="mt-1 text-sm text-[#a1a1a1]">Coba lagi nanti atau pilih restoran lain.</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Confirmation Dialog for Restaurant Switch */}
      <SwitchRestaurantModal
        isOpen={!!pendingSwitchMenu}
        onConfirm={handleConfirmSwitch}
        onCancel={() => setPendingSwitchMenu(null)}
      />
    </div>
  );
};
