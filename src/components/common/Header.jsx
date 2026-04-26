import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import { Container } from '../ui/Container.jsx';
import { useCartStore } from '../../store/cartStore.js';
import { cartAPI } from '../../api/cart.api.js';
import { Menu, X, ShoppingCart, House, Search, ClipboardList, UserCircle } from 'lucide-react';

const HeaderComponent = () => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const items = useCartStore((s) => s.items);
  const setItems = useCartStore((s) => s.setItems);

  const cartCount = useMemo(
    () => items.reduce((sum, item) => sum + (item.quantity || 0), 0),
    [items]
  );

  const isActive = useCallback((to) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname === to || location.pathname.startsWith(`${to}/`);
  }, [location.pathname]);

  // Load cart on auth change - wrapped in useCallback
  const loadCart = useCallback(async () => {
    if (!isAuthenticated) {
      setItems([]);
      return;
    }
    try {
      const response = await cartAPI.get();
      setItems(response?.data || []);
    } catch {
      setItems([]);
    }
  }, [isAuthenticated, setItems]);

  useEffect(() => {
    loadCart();
  }, [loadCart]);

  // Lock body scroll when drawer open - optimized with RAF
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Memoized handlers to prevent re-renders
  const handleOpenDrawer = useCallback(() => setIsOpen(true), []);
  const handleCloseDrawer = useCallback(() => setIsOpen(false), []);

  // Escape key to close drawer
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', onKeyDown, { passive: true });
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  // Close drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Passive scroll listener with RAF throttling
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setHasScrolled(window.scrollY > 0);
          ticking = false;
        });
        ticking = true;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);


  // Memoized nav classes
  const navClasses = useMemo(() => ({
    base: 'inline-flex min-h-11 items-center px-3 py-2 text-sm transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2',
    inactive: 'text-[#a1a1a1] font-medium hover:text-white',
    active: 'text-white font-semibold border-b-2 border-white'
  }), []);

  return (
    <header
      className={[
        'sticky top-0 z-50 border-b border-[#2a2a2a] bg-[#0a0a0a] transition-shadow duration-200',
        hasScrolled ? 'shadow-[0_1px_0_#2a2a2a]' : ''
      ].join(' ')}
    >
      <Container className="h-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-2">
          <Link to="/" className="flex min-w-0 items-center gap-2 font-semibold tracking-tight text-white">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white text-sm font-bold text-[#0a0a0a] shadow-sm">
              FD
            </span>
            <span className="truncate text-base sm:text-lg">FoodDel</span>
          </Link>

          {/* Desktop / tablet nav */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            <Link
              className={[
                navClasses.base,
                isActive('/') ? navClasses.active : navClasses.inactive
              ].join(' ')}
              to="/"
            >
              Home
            </Link>
            <Link
              className={[
                navClasses.base,
                isActive('/search') ? navClasses.active : navClasses.inactive
              ].join(' ')}
              to="/search"
            >
              Search
            </Link>

            <div className="mx-2 h-6 w-px bg-gray-300" />

            {isAuthenticated ? (
              <>
                <Link
                  to="/cart"
                  className={[
                    'relative inline-flex min-h-11 items-center gap-2',
                    navClasses.base,
                    isActive('/cart') ? navClasses.active : navClasses.inactive
                  ].join(' ')}
                >
                  <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                  <span>Keranjang</span>
                  {cartCount > 0 ? (
                    <span className="absolute -top-1 -right-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gray-900 text-[10px] font-bold text-white">
                      {cartCount}
                    </span>
                  ) : null}
                </Link>
                <Link
                  className={[
                    navClasses.base,
                    isActive('/orders') ? navClasses.active : navClasses.inactive
                  ].join(' ')}
                  to="/orders"
                >
                  Pesanan
                </Link>
                <Link
                  to="/profile"
                  className="ml-1 w-8 h-8 text-[#a1a1a1] hover:text-white cursor-pointer transition-colors duration-150"
                  aria-label="Profil"
                >
                  <UserCircle className="w-8 h-8" />
                </Link>
              </>
            ) : (
              <>
                <Link
                  className={[
                    'inline-flex min-h-[40px] items-center justify-center rounded-lg border-2 border-[#3a3a3a] bg-transparent px-4 py-2 text-sm font-medium text-white transition-all duration-150 hover:bg-[#1a1a1a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2',
                    isActive('/login') ? 'bg-[#1a1a1a]' : ''
                  ].join(' ')}
                  to="/login"
                >
                  Masuk
                </Link>
                <Link
                  to="/register"
                  className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-white px-4 py-2 text-sm font-semibold text-[#0a0a0a] shadow-sm transition-all duration-150 hover:bg-[#e5e5e5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
                >
                  Daftar
                </Link>
              </>
            )}
          </nav>

          {/* Mobile actions */}
          <div className="flex shrink-0 items-center gap-2 md:hidden">
            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg p-2 text-[#a1a1a1] transition-all duration-150 hover:bg-[#1a1a1a] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
              aria-label="Buka menu"
              aria-expanded={isOpen}
              aria-controls="mobile-drawer"
              onClick={handleOpenDrawer}
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile drawer */}
      <div
        className={[
          'fixed inset-0 z-40 md:hidden',
          isOpen ? 'pointer-events-auto' : 'pointer-events-none'
        ].join(' ')}
        aria-hidden={!isOpen}
      >
        <button
          type="button"
          className={[
            'fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-200',
            isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          ].join(' ')}
          onClick={handleCloseDrawer}
          aria-label="Tutup menu"
          tabIndex={isOpen ? 0 : -1}
        />

        <aside
          id="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={[
            'fixed right-0 top-0 z-50 h-full w-72 border-l border-[#2a2a2a] bg-[#111111] p-6 shadow-2xl transition-transform duration-200 ease-out',
            isOpen ? 'translate-x-0' : 'translate-x-full'
          ].join(' ')}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#1a1a1a] text-sm font-bold text-white shadow-sm ring-1 ring-white/10">
                FD
              </span>
              <span className="text-sm font-semibold text-white">FoodDel</span>
            </div>
            <button
              type="button"
              className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full text-[#a1a1a1] transition-all duration-150 hover:bg-[#1a1a1a] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
              onClick={handleCloseDrawer}
              aria-label="Tutup menu"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 pb-2">
            <div className="grid gap-1">
              <Link
                className={[
                  'block w-full px-4 py-3 text-left text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2',
                  isActive('/') ? 'text-white font-semibold border-l-2 border-white' : 'text-[#a1a1a1] hover:text-white'
                ].join(' ')}
                to="/"
                onClick={() => setIsOpen(false)}
              >
                <span className="inline-flex items-center gap-2"><House className="h-4 w-4" />Home</span>
              </Link>
              <Link
                className={[
                  'block w-full px-4 py-3 text-left text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2',
                  isActive('/search') ? 'text-white font-semibold border-l-2 border-white' : 'text-[#a1a1a1] hover:text-white'
                ].join(' ')}
                to="/search"
                onClick={() => setIsOpen(false)}
              >
                <span className="inline-flex items-center gap-2"><Search className="h-4 w-4" />Search</span>
              </Link>

              {isAuthenticated ? (
                <>
                  <div className="my-2 border-t border-[#2a2a2a]" />
                  <Link
                    className={[
                      'block w-full px-4 py-3 text-left text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2',
                      isActive('/cart') ? 'text-white font-semibold border-l-2 border-white' : 'text-[#a1a1a1] hover:text-white'
                    ].join(' ')}
                    to="/cart"
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="inline-flex items-center gap-2">
                      <ShoppingCart className="h-4 w-4" />
                      Keranjang
                      {cartCount > 0 ? <span className="ml-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#1a1a1a] px-1 text-[10px] font-bold text-white ring-1 ring-white/20">{cartCount}</span> : null}
                    </span>
                  </Link>
                  <Link
                    className={[
                      'block w-full px-4 py-3 text-left text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2',
                      isActive('/orders') ? 'text-white font-semibold border-l-2 border-white' : 'text-[#a1a1a1] hover:text-white'
                    ].join(' ')}
                    to="/orders"
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="inline-flex items-center gap-2"><ClipboardList className="h-4 w-4" />Pesanan</span>
                  </Link>
                  <Link
                    className={[
                      'block w-full px-4 py-3 text-left text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2',
                      isActive('/profile') ? 'text-white font-semibold border-l-2 border-white' : 'text-[#a1a1a1] hover:text-white'
                    ].join(' ')}
                    to="/profile"
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="inline-flex items-center gap-2"><UserCircle className="h-4 w-4" />Profil</span>
                  </Link>
                </>
              ) : (
                <div className="mt-3 grid gap-2 border-t border-[#2a2a2a] pt-3">
                  <Link
                    className={[
                      'inline-flex min-h-[40px] items-center rounded-lg border-2 border-[#3a3a3a] bg-transparent px-4 py-2 text-sm font-medium text-[#a1a1a1] transition-all duration-150 hover:bg-[#1a1a1a] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2',
                      isActive('/login') ? 'bg-[#1a1a1a] text-white' : ''
                    ].join(' ')}
                    to="/login"
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="inline-flex items-center gap-2"><UserCircle className="h-4 w-4" />Masuk</span>
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-white px-4 py-2 text-sm font-semibold text-[#0a0a0a] shadow-sm transition-all duration-150 hover:bg-[#e5e5e5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
                  >
                    <span className="inline-flex items-center gap-2"><UserCircle className="h-4 w-4" />Daftar</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </header>
  );
};

export const Header = React.memo(HeaderComponent);
