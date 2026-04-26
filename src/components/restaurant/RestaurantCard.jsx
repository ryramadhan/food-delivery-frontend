import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Utensils } from 'lucide-react';
import { Card, CardContent } from '../ui/Card.jsx';
import { Badge } from '../ui/Badge.jsx';

export const RestaurantCard = React.memo(({ restaurant }) => (
  <Link
    to={`/restaurant/${restaurant.id}`}
    className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2"
  >
    <Card className="h-full overflow-hidden border-[#2a2a2a] bg-[#111111]">
      <div className="relative aspect-[3/2] overflow-hidden bg-[#1a1a1a]">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <img
          src={restaurant.photo || '/images/placeholder-restaurant.svg'}
          alt={restaurant.name}
          className="h-full w-full object-cover"
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = '/images/placeholder-restaurant.svg';
          }}
        />
        {/* Rating Badge */}
        <div className="absolute right-3 top-3">
          <Badge
            variant="rating"
            className="gap-1 shadow-sm backdrop-blur"
          >
            <Star className="h-3 w-3 fill-white" />
            <span className="tabular-nums">{(restaurant.rating ?? 0).toFixed?.(1) ?? 0}</span>
          </Badge>
        </div>
      </div>
      <CardContent className="p-4">
        <h3 className="truncate text-base font-semibold text-white">
          {restaurant.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-[#a1a1a1]">{restaurant.address}</p>

        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#a1a1a1]">
          {restaurant.city && (
            <div className="inline-flex items-center gap-1 rounded-full border border-[#2a2a2a] bg-[#1a1a1a] px-2.5 py-1">
              <MapPin className="h-3 w-3" />
              <span className="truncate">{restaurant.city}</span>
            </div>
          )}
          {restaurant?._count?.menus != null && (
            <div className="inline-flex items-center gap-1 rounded-full border border-[#2a2a2a] bg-[#1a1a1a] px-2.5 py-1">
              <Utensils className="h-3 w-3" />
              <span>{restaurant._count.menus} menu</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  </Link>
));
