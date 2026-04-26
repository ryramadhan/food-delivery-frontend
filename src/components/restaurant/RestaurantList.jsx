import React, { useEffect, useState } from 'react';
import { restaurantAPI } from '../../api/restaurant.api.js';
import { useFetch } from '../../hooks/useFetch.js';
import { RestaurantCard } from './RestaurantCard.jsx';
import { RestaurantCardSkeleton } from './RestaurantCardSkeleton.jsx';
import { Button } from '../ui/Button.jsx';
import { Card, CardContent } from '../ui/Card.jsx';

export const RestaurantList = ({ city = null, cuisine = 'Semua', search = null }) => {
  const [page, setPage] = useState(1);
  useEffect(() => {
    setPage(1);
  }, [city, cuisine, search]);

  const { data, loading } = useFetch(async () => {
    const res = await restaurantAPI.list(page, 20, city, search, cuisine === 'Semua' ? null : cuisine);
    const imagePool = [
      '/images/restaurants/pizza.jpg',
      '/images/restaurants/burger.jpg',
      ...Array.from({ length: 30 }, (_, i) => `/images/restaurants/pizza-${i + 1}.jpg`),
      ...Array.from({ length: 30 }, (_, i) => `/images/restaurants/burger-${i + 1}.jpg`)
    ];
    const withPhotos = (res?.data || []).map((r, idx) => ({
      ...r,
      photo: r.photo || imagePool[idx % imagePool.length]
    }));
    return { ...res, data: withPhotos };
  }, [page, city, cuisine, search]);

  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Loading restaurants">
        {Array.from({ length: 8 }).map((_, idx) => (
          <RestaurantCardSkeleton key={idx} />
        ))}
      </div>
    );
  }

  const restaurants = data?.data || [];

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {restaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
      
      {restaurants.length === 0 && (
        <div className="py-12 text-center">
          <p className="text-[#6b6b6b]">Tidak ada restoran yang ditemukan.</p>
        </div>
      )}
      {data?.pagination && (
        <div className="mt-6">
          <Card>
            <CardContent className="flex flex-wrap items-center justify-between gap-3 p-3">
              <div className="text-sm text-[#a1a1a1]">
                Page <span className="font-medium text-white">{data.pagination.page}</span> of{' '}
                <span className="font-medium text-white">{data.pagination.pages}</span>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>
                  Prev
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= data.pagination.pages}
                  onClick={() => setPage(page + 1)}
                >
                  Next
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};
