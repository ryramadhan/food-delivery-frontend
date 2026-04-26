import React from 'react';
import { Card, CardContent } from '../ui/Card.jsx';

export function RestaurantCardSkeleton() {
  return (
    <Card className="h-full overflow-hidden border-[#2a2a2a] bg-[#111111]">
      <div className="relative aspect-[3/2] bg-[#1a1a1a]">
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#1a1a1a] via-[#222222]/60 to-[#1a1a1a]" />
        <div className="absolute right-3 top-3 h-6 w-14 animate-pulse rounded-full bg-[#111111]/60 backdrop-blur" />
      </div>
      <CardContent className="p-4">
        <div className="h-4 w-3/4 animate-pulse rounded bg-[#2a2a2a]" />
        <div className="mt-2 h-3 w-full animate-pulse rounded bg-[#2a2a2a]/80" />
        <div className="mt-1 h-3 w-5/6 animate-pulse rounded bg-[#2a2a2a]/70" />
        <div className="mt-4 flex flex-wrap gap-2">
          <div className="h-6 w-20 animate-pulse rounded-full bg-[#2a2a2a]/80" />
          <div className="h-6 w-24 animate-pulse rounded-full bg-[#2a2a2a]/80" />
        </div>
      </CardContent>
    </Card>
  );
}

