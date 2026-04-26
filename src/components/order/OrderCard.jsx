import React from 'react';
import { Link } from 'react-router-dom';
import { Store, ChevronRight } from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/formatters.js';
import { Card, CardContent } from '../ui/Card.jsx';
import { Badge } from '../ui/Badge.jsx';

const statusVariants = {
  pending: 'warning',
  confirmed: 'default',
  preparing: 'default',
  ready: 'default',
  pickup: 'default',
  delivery: 'default',
  completed: 'brand',
  cancelled: 'danger'
};

const statusLabels = {
  pending: 'Menunggu',
  confirmed: 'Dikonfirmasi',
  preparing: 'Diproses',
  ready: 'Siap Diambil',
  pickup: 'Dalam Penjemputan',
  delivery: 'Dalam Pengantaran',
  completed: 'Selesai',
  cancelled: 'Dibatalkan'
};

export const OrderCard = ({ order }) => (
  <Link
    to={`/orders/${order.id}`}
    className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2"
  >
    <Card className="overflow-hidden transition duration-200 hover:-translate-y-0.5">
      <CardContent className="flex items-center gap-4 p-4">
        {/* Restaurant Image */}
        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-[#1a1a1a] ring-1 ring-white/5">
          <img
            src={order.restaurant?.photo || '/images/restaurants/pizza.jpg'}
            alt={order.restaurant?.name}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Order Info */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <Store className="h-3.5 w-3.5 text-[#6b6b6b]" />
            <h4 className="truncate text-sm font-semibold text-white">
              {order.restaurant?.name || 'Restoran'}
            </h4>
          </div>
          <p className="mt-0.5 text-xs text-[#a1a1a1]">{formatDate(order.createdAt)}</p>
        </div>

        {/* Status & Price */}
        <div className="flex flex-col items-end gap-1">
          <Badge variant={statusVariants[order.status] || 'default'}>
            {statusLabels[order.status] || order.status}
          </Badge>
          <span className="text-sm font-semibold text-white tabular-nums">
            {formatCurrency(order.totalPrice)}
          </span>
        </div>

        <ChevronRight className="h-5 w-5 text-[#3a3a3a]" />
      </CardContent>
    </Card>
  </Link>
);
