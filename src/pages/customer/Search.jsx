import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import { searchAPI } from '../../api/search.api.js';
import { Container, Section } from '../../components/ui/Container.jsx';
import { Card, CardContent } from '../../components/ui/Card.jsx';
import { Input } from '../../components/ui/Input.jsx';

export default function Search() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [restaurantResults, setRestaurantResults] = useState([]);
  const [menuResults, setMenuResults] = useState([]);
  const trimmedQuery = useMemo(() => query.trim(), [query]);

  useEffect(() => {
    if (!trimmedQuery) {
      setRestaurantResults([]);
      setMenuResults([]);
      setLoading(false);
      return undefined;
    }

    const timer = window.setTimeout(async () => {
      setLoading(true);
      try {
        const response = await searchAPI.search(trimmedQuery);
        setRestaurantResults(response?.data?.restaurants || []);
        setMenuResults(response?.data?.menus || []);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => window.clearTimeout(timer);
  }, [trimmedQuery]);

  const showEmpty = trimmedQuery && !loading && restaurantResults.length === 0 && menuResults.length === 0;

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#0a0a0a]">
      <Section className="border-b border-[#2a2a2a] bg-[#0f0f0f]">
        <Container>
          <div className="mb-4">
            <h1 className="text-2xl font-semibold text-white">Cari Restoran</h1>
            <p className="text-sm text-[#a1a1a1]">Temukan restoran terbaik di kotamu</p>
          </div>

          <Card>
            <CardContent className="space-y-4 p-4">
              {/* Search Input */}
              <div className="relative">
                <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6b6b6b]" />
                <Input
                  placeholder="Cari nama restoran atau menu..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardContent>
          </Card>
        </Container>
      </Section>

      <Section>
        <Container>
          {!trimmedQuery ? (
            <Card>
              <CardContent className="p-4 text-sm text-[#a1a1a1]">Masukkan kata kunci untuk mulai mencari restoran atau menu.</CardContent>
            </Card>
          ) : null}

          {loading ? (
            <div className="grid gap-3">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="h-20 animate-pulse rounded-xl bg-[#1a1a1a]" />
              ))}
            </div>
          ) : null}

          {!loading && trimmedQuery ? (
            <div className="space-y-6">
              <div>
                <h2 className="mb-3 text-lg font-semibold text-white">Restoran</h2>
                <div className="grid gap-3">
                  {restaurantResults.map((restaurant) => (
                    <Link
                      key={restaurant.id}
                      to={`/restaurant/${restaurant.id}`}
                      className="rounded-xl border border-[#2a2a2a] bg-[#111111] p-4 text-sm text-white hover:bg-[#1a1a1a]"
                    >
                      <p className="font-semibold">{restaurant.name}</p>
                      <p className="text-[#a1a1a1]">{restaurant.address}</p>
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="mb-3 text-lg font-semibold text-white">Menu</h2>
                <div className="grid gap-3">
                  {menuResults.map((menu) => (
                    <Link
                      key={`${menu.restaurantId}-${menu.id}`}
                      to={`/restaurant/${menu.restaurantId}`}
                      className="rounded-xl border border-[#2a2a2a] bg-[#111111] p-4 text-sm text-white hover:bg-[#1a1a1a]"
                    >
                      <p className="font-semibold">{menu.name}</p>
                      <p className="text-[#a1a1a1]">{menu.restaurantName}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {showEmpty ? (
            <Card>
              <CardContent className="p-4 text-sm text-[#a1a1a1]">Tidak ada hasil untuk '{trimmedQuery}'</CardContent>
            </Card>
          ) : null}
        </Container>
      </Section>
    </div>
  );
}
