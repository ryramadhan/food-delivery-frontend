import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';
import { orderAPI } from '../../api/order.api.js';
import { useOrderStore } from '../../store/orderStore.js';
import { OrderTracking } from '../../components/order/OrderTracking.jsx';
import { Container, Section } from '../../components/ui/Container.jsx';
import { Card, CardContent } from '../../components/ui/Card.jsx';
import { formatCurrency } from '../../utils/formatters.js';

export default function OrderDetail() {
  const { id } = useParams();
  const { orders, getOrderById, setOrders } = useOrderStore();
  
  // Cek cache dulu: order sudah ada di store?
  const cachedOrder = getOrderById(id);
  const [loading, setLoading] = useState(!cachedOrder);
  const [order, setOrder] = useState(cachedOrder);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrderDetail = async () => {
      // Cache hit: order sudah ada
      if (cachedOrder) {
        setOrder(cachedOrder);
        setLoading(false);
        return;
      }
      
      // Cache miss: fetch dari API
      try {
        setLoading(true);
        const response = await orderAPI.getDetail(id);
        const orderData = response?.data;
        setOrder(orderData);
        
        // Update store dengan detail order ini
        if (orderData) {
          const otherOrders = orders.filter(o => o.id !== id);
          setOrders([...otherOrders, orderData]);
        }
        setError(null);
      } catch (err) {
        setError(err.message || 'Gagal memuat detail pesanan');
      } finally {
        setLoading(false);
      }
    };

    fetchOrderDetail();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#0a0a0a]">
      <Section>
        <Container>
          {/* Back Link */}
          <Link to="/orders" className="mb-4 inline-flex items-center gap-2 text-sm text-[#a1a1a1] hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            Kembali ke riwayat
          </Link>

          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1a1a1a]">
              <FileText className="h-5 w-5 text-[#a1a1a1]" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Detail Pesanan</h1>
              <p className="text-sm text-[#6b6b6b]">Order #{id?.slice(0, 8)}</p>
            </div>
          </div>

          {loading ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#2a2a2a] border-t-white" />
              <p className="mt-4 text-sm text-[#6b6b6b]">Memuat detail pesanan...</p>
            </div>
          ) : error ? (
            <Card className="py-12 text-center">
              <CardContent>
                <p className="text-[#a1a1a1]">{error}</p>
              </CardContent>
            </Card>
          ) : order ? (
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2 space-y-4">
                <OrderTracking status={order.status} />
                
                {/* Order Items */}
                <Card>
                  <CardContent className="p-5">
                    <h3 className="font-semibold text-white">Item Pesanan</h3>
                    <div className="mt-4 space-y-3">
                      {order.orderItems?.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span className="text-[#a1a1a1]">
                            {item.menu?.name || 'Item'} x{item.quantity}
                          </span>
                          <span className="font-medium">
                            {formatCurrency(item.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <Card>
                  <CardContent className="p-5">
                    <h3 className="font-semibold text-white">Ringkasan</h3>
                    <div className="mt-4 space-y-2 text-sm">
                      <div className="flex justify-between text-[#a1a1a1]">
                        <span>Subtotal</span>
                        <span className="text-white">{formatCurrency(order.subtotal)}</span>
                      </div>
                      <div className="flex justify-between text-[#a1a1a1]">
                        <span>Ongkir</span>
                        <span className="text-[#e5e5e5]">
                          {order.deliveryFee ? formatCurrency(order.deliveryFee) : 'Gratis'}
                        </span>
                      </div>
                      <div className="border-t border-[#2a2a2a] pt-3">
                        <div className="flex justify-between text-base font-bold">
                          <span className="text-white">Total</span>
                          <span className="text-white">{formatCurrency(order.totalPrice)}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          ) : (
            <Card className="py-12 text-center">
              <CardContent>
                <p className="text-[#a1a1a1]">Pesanan tidak ditemukan.</p>
              </CardContent>
            </Card>
          )}
        </Container>
      </Section>
    </div>
  );
}
