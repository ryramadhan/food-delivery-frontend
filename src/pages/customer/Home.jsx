import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { RestaurantList } from '../../components/restaurant/RestaurantList.jsx';
import { Container, Section } from '../../components/ui/Container.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Search, ShoppingBag, ArrowRight, CheckCircle, Utensils, Flame, Star, MapPin, Shield, Clock } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth.js';

const CATEGORIES = [
  { name: 'Semua', icon: Utensils },
  { name: 'Indonesian', icon: Flame },
  { name: 'Japanese', icon: Star },
  { name: 'Italian', icon: Utensils },
  { name: 'Korean', icon: Flame },
  { name: 'Western', icon: Utensils },
  { name: 'Chinese', icon: Star }
];

export const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('cuisine') || 'Semua';
  const { isAuthenticated } = useAuth();

  const setFilterParams = (nextCategory) => {
    const params = new URLSearchParams(searchParams);
    if (!nextCategory || nextCategory === 'Semua') params.delete('cuisine');
    else params.set('cuisine', nextCategory);
    setSearchParams(params);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#0a0a0a]">
      {/* Hero Section */}
      <Section className="border-b border-[#2a2a2a] bg-[#0a0a0a]">
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#2a2a2a] bg-[#1a1a1a]/70 px-3 py-1 text-xs font-medium text-[#a1a1a1] shadow-sm backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-[#a1a1a1]" aria-hidden="true" />
                Delivery cepat • UI lebih nyaman
              </div>

              <h1 className="mt-3 sm:mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Pesan makanan favoritmu, <span className="text-[#d1d5db]">cepat dan mudah</span>
              </h1>
              <p className="mt-3 sm:mt-4 max-w-xl text-base text-[#a1a1a1] sm:text-lg">
                Jelajahi restoran terbaik di sekitar kamu, pilih menu, lalu checkout. Semua dibuat sederhana dan nyaman.
              </p>

              <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-center gap-3">
                {isAuthenticated ? (
                  <Link to="/orders" className="w-full sm:w-auto">
                    <Button
                      variant="primary"
                      size="sm"
                      leftIcon={<ShoppingBag className="h-4 w-4" />}
                      fullWidth
                      className="sm:w-auto"
                    >
                      Lihat Pesanan
                    </Button>
                  </Link>
                ) : (
                  <Link to="/search" className="w-full sm:w-auto">
                    <Button
                      variant="primary"
                      size="sm"
                      leftIcon={<Search className="h-4 w-4" />}
                      fullWidth
                      className="sm:w-auto"
                    >
                      Mulai Pesan
                    </Button>
                  </Link>
                )}
                <Link to="/search" className="w-full sm:w-auto">
                  <Button
                    variant="secondary"
                    size="sm"
                    leftIcon={<Search className="h-4 w-4" />}
                    fullWidth
                    className="sm:w-auto"
                  >
                    Cari Restoran
                  </Button>
                </Link>
              </div>

              <div className="mt-5 sm:mt-6 grid grid-cols-2 gap-3">
                <div className="group rounded-xl border border-[#2a2a2a] bg-[#111111] p-4 flex items-center gap-3 hover:border-[#3a3a3a] hover:bg-[#151515] transition-all duration-200">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] group-hover:border-[#3a3a3a] transition-colors">
                    <MapPin className="h-5 w-5 text-[#a1a1a1]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white truncate">Populer & Dekat</p>
                    <p className="text-[11px] text-[#6b6b6b] truncate">Pilihan restoran</p>
                  </div>
                </div>
                <div className="group rounded-xl border border-[#2a2a2a] bg-[#111111] p-4 flex items-center gap-3 hover:border-[#3a3a3a] hover:bg-[#151515] transition-all duration-200">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] group-hover:border-[#3a3a3a] transition-colors">
                    <Shield className="h-5 w-5 text-[#a1a1a1]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white truncate">Cepat & Aman</p>
                    <p className="text-[11px] text-[#6b6b6b] truncate">Checkout mudah</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 px-2 sm:px-0">
              <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-[#2a2a2a] bg-[#111111] shadow-xl ring-1 ring-white/5">
                <div className="relative aspect-[16/10] sm:aspect-[16/11] bg-[#1a1a1a]">
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/25 via-black/0 to-black/0" />
                  <img
                    src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=500&fit=crop"
                    alt="Delicious food spread"
                    className="h-full w-full object-cover"
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = '/images/restaurants/pizza.jpg';
                    }}
                  />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-[#111111]/85 px-3 py-1 text-xs font-semibold text-white shadow-sm backdrop-blur">
                    <CheckCircle className="h-4 w-4 text-white" />
                    Tips cepat
                  </div>
                </div>
                <div className="p-3 sm:p-5">
                  <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-[#a1a1a1]">
                    <li className="flex items-start gap-2">
                      <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6b6b6b]" />
                      Gunakan fitur Search untuk menemukan restoran.
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6b6b6b]" />
                      Tambah menu ke Cart dari halaman restoran.
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6b6b6b]" />
                      Checkout dan pantau status di Orders.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Restaurant Section */}
      <Section>
        <Container>
          {/* Category Filter */}
          <div className="mb-6">
            <div className="mb-4">
              <h2 className="text-base font-medium text-white">Kategori</h2>
              <p className="mt-0.5 text-xs text-[#6b6b6b]">Pilih untuk mempersempit rekomendasi</p>
            </div>

            <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const isActive = activeCategory === cat.name;
                return (
                  <button
                    key={cat.name}
                    onClick={() => setFilterParams(cat.name)}
                    type="button"
                    className={[
                      'inline-flex items-center gap-1.5 shrink-0 rounded-full px-3 py-1.5 text-sm font-medium transition-all duration-150',
                      'h-8',
                      isActive
                        ? 'bg-[#1a1a1a] text-white border border-[#3a3a3a] shadow-sm'
                        : 'border border-[#2a2a2a] bg-transparent text-[#a1a1a1] hover:border-[#4a4a4a] hover:text-white'
                    ].join(' ')}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{cat.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Restaurant Section Header */}
          <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-white">Restoran Populer</h2>
              <p className="text-sm text-[#a1a1a1]">{activeCategory === 'Semua' ? '12 restoran tersedia di area kamu' : `Restoran ${activeCategory} terbaik`}</p>
            </div>
            <Link
              to="/search"
              className="inline-flex min-h-11 items-center rounded-xl px-3 text-sm font-semibold text-[#a1a1a1] hover:bg-[#1a1a1a] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              Lihat semua →
            </Link>
          </div>

          <RestaurantList cuisine={activeCategory} />
        </Container>
      </Section>
    </div>
  );
};
