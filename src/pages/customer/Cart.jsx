import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, ChevronRight, Store, Trash2, Loader2 } from 'lucide-react';
import { useCartStore } from '../../store/cartStore.js';
import { cartAPI } from '../../api/cart.api.js';
import { CartItem } from '../../components/cart/CartItem.jsx';
import { CartSummary } from '../../components/cart/CartSummary.jsx';
import { Container, Section } from '../../components/ui/Container.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';

export default function Cart() {
  const navigate = useNavigate();
  const { items, setItems, getGroupedItems, getRestaurantCount } = useCartStore();
  const [isCheckoutLoading, setIsCheckoutLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  
  // Computed values
  const groupedRestaurants = useMemo(() => getGroupedItems(), [items, getGroupedItems]);
  const restaurantCount = useMemo(() => getRestaurantCount(), [items, getRestaurantCount]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);
  const totalQty = useMemo(() => items.reduce((sum, item) => sum + (item.quantity || 0), 0), [items]);
  
  // Loading state
  const [loading, setLoading] = useState(true);
  const hasItems = items.length > 0;

  useEffect(() => {
    // Cache hit: data sudah ada, langsung hide loading
    if (hasItems) {
      setLoading(false);
      return;
    }
    
    // Cache miss: fetch dari API
    const loadCart = async () => {
      try {
        const response = await cartAPI.get();
        setItems(response?.data || []);
        setErrorMessage('');
      } catch (error) {
        setErrorMessage(error.message || 'Gagal memuat keranjang.');
      } finally {
        setLoading(false);
      }
    };
    
    loadCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run sekali saat mount

  // Refresh cart setelah mutation (tanpa loading UI)
  const refreshCart = async () => {
    try {
      const response = await cartAPI.get();
      setItems(response?.data || []);
    } catch (error) {
      setErrorMessage(error.message || 'Gagal memperbarui keranjang.');
    }
  };

  const handleRemove = async (itemId) => {
    try {
      await cartAPI.remove(itemId);
      await refreshCart();
    } catch (error) {
      setErrorMessage(error.message || 'Gagal menghapus item.');
    }
  };

  const handleUpdateQty = async (itemId, qty) => {
    try {
      await cartAPI.update(itemId, qty);
      await refreshCart();
    } catch (error) {
      setErrorMessage(error.message || 'Gagal mengubah jumlah item.');
    }
  };

  const handleClearCart = async () => {
    if (!window.confirm('Yakin ingin mengosongkan keranjang?')) return;
    try {
      await cartAPI.clear();
      await refreshCart();
    } catch (error) {
      setErrorMessage(error.message || 'Gagal mengosongkan keranjang.');
    }
  };

  const handleCheckout = () => {
    if (totalQty === 0 || isCheckoutLoading) return;
    setIsCheckoutLoading(true);
    navigate('/checkout');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#0a0a0a]">
      <Section>
        <Container className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1a1a1a] shadow-sm ring-1 ring-white/5">
                <ShoppingCart className="h-5 w-5 text-[#a1a1a1]" />
              </div>
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-white">Keranjang</h1>
                <p className="mt-0.5 text-sm text-[#a1a1a1]">
                  {restaurantCount > 0
                    ? `${items.length} item dari ${restaurantCount} restoran`
                    : 'Periksa item sebelum checkout.'}
                </p>
              </div>
            </div>
            {items.length > 0 ? (
              <div className="flex items-center gap-2">
                <Button
                  variant="danger"
                  size="md"
                  onClick={handleClearCart}
                  className="gap-2"
                  leftIcon={<Trash2 className="h-4 w-4" />}
                >
                  Kosongkan
                </Button>
              </div>
            ) : null}
          </div>

          {loading ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#2a2a2a] border-t-white" />
              <p className="mt-4 text-sm text-[#6b6b6b]">Memuat keranjang...</p>
            </div>
          ) : items.length === 0 ? (
            <EmptyState
              title="Keranjang kosong"
              description="Yuk mulai pesan dari restoran favoritmu."
              actionLabel="Jelajahi Restoran"
              actionTo="/search"
              secondaryLabel="Kembali ke Home"
              secondaryTo="/"
            />
          ) : (
            <>
              {errorMessage ? (
                <p className="mb-4 rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-3 text-sm text-[#a1a1a1]">{errorMessage}</p>
              ) : null}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {/* Cart Items - Grouped by Restaurant */}
                <div className="space-y-6 lg:col-span-2">
                  {groupedRestaurants.map((restaurant) => (
                    <div
                      key={restaurant.restaurantId}
                      className="rounded-2xl border border-[#2a2a2a] bg-[#111111] shadow-sm"
                    >
                      {/* Restaurant Header */}
                      <div className="flex items-center gap-3 border-b border-[#2a2a2a] px-4 py-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1a1a1a]">
                          <Store className="h-4 w-4 text-[#a1a1a1]" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-white">{restaurant.restaurantName}</h3>
                          <p className="text-xs text-[#6b6b6b]">{restaurant.items.length} item</p>
                        </div>
                        <span className="text-sm font-semibold text-white">
                          {new Intl.NumberFormat('id-ID', {
                            style: 'currency',
                            currency: 'IDR',
                            minimumFractionDigits: 0
                          }).format(restaurant.subtotal)}
                        </span>
                      </div>

                      {/* Items for this restaurant */}
                      <div className="divide-y divide-[#2a2a2a] p-2">
                        {restaurant.items.map((item) => (
                          <CartItem
                            key={item.cartItemId}
                            item={item}
                            onRemove={handleRemove}
                            onUpdateQuantity={handleUpdateQty}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Summary */}
                <div className="lg:col-span-1">
                  <div className="space-y-4 lg:sticky lg:top-24">
                    <CartSummary total={total} itemCount={items.length} />
                    <button
                      type="button"
                      onClick={handleCheckout}
                      disabled={totalQty === 0 || isCheckoutLoading}
                      className={[
                        'mt-4 flex w-full min-h-[52px] items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm transition-all duration-150 focus-visible:outline-none sm:px-6 sm:text-base',
                        totalQty === 0
                          ? 'cursor-not-allowed bg-[#1a1a1a] font-semibold text-[#555555] opacity-60 border border-[#2a2a2a]'
                          : 'bg-[#1a1a1a] font-bold text-white border border-[#3a3a3a] shadow-md hover:bg-[#2a2a2a] hover:border-[#4a4a4a] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2'
                      ].join(' ')}
                    >
                      {isCheckoutLoading ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                          <span>Memproses...</span>
                        </>
                      ) : totalQty === 0 ? (
                        <span>Keranjang Kosong</span>
                      ) : (
                        <>
                          <span className="truncate">Lanjut ke Checkout</span>
                          <ChevronRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                        </>
                      )}
                    </button>
                    <p className="text-xs text-[#6b6b6b]">Termasuk pajak jika berlaku.</p>
                  </div>
                </div>
              </div>
            </>
          )}
        </Container>
      </Section>
    </div>
  );
}
