import React, { useMemo, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CreditCard, ArrowLeft, Shield, Store } from 'lucide-react';
import { useCartStore } from '../../store/cartStore.js';
import { orderAPI } from '../../api/order.api.js';
import { cartAPI } from '../../api/cart.api.js';
import { CheckoutForm } from '../../components/order/CheckoutForm.jsx';
import { Container, Section } from '../../components/ui/Container.jsx';
import { Card, CardContent } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';

export default function Checkout() {
  const nav = useNavigate();
  const { items, clearCart, getTotalPrice, getGroupedItems } = useCartStore();
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const total = getTotalPrice();

  const groupedRestaurants = useMemo(() => getGroupedItems(), [items, getGroupedItems]);

  const submit = async () => {
    if (!items.length || submitting) return;

    setSubmitting(true);
    setErrorMessage('');
    try {
      // Create one order containing all items from all restaurants
      await orderAPI.create(
        null,
        items.map((i) => ({ menuId: i.menuId, qty: i.quantity, price: i.price })),
        null,
        ''
      );
      await cartAPI.clear();
      clearCart();
      nav('/orders?checkout=success');
    } catch (error) {
      setErrorMessage(error.message || 'Checkout gagal. Coba lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-[#0a0a0a]">
        <Section>
          <Container>
            <Card className="py-16 text-center">
              <CardContent>
                <h3 className="text-lg font-medium text-white">Keranjang kosong</h3>
                <p className="mt-1 text-sm text-[#a1a1a1]">Tidak ada item untuk dicheckout.</p>
                <Link to="/cart" className="mt-4 inline-block">
                  <Button variant="outline" className="gap-2">
                    <ArrowLeft className="h-4 w-4" />
                    Kembali ke Keranjang
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </Container>
        </Section>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#0a0a0a]">
      <Section>
        <Container>
          {/* Back Link */}
          <Link to="/cart" className="mb-4 inline-flex items-center gap-2 text-sm text-[#a1a1a1] hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            Kembali ke keranjang
          </Link>

          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1a1a1a]">
              <CreditCard className="h-5 w-5 text-[#a1a1a1]" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Checkout</h1>
              <p className="text-sm text-[#6b6b6b]">Selesaikan pesanan Anda</p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Checkout Form */}
            <div className="lg:col-span-2">
              <CheckoutForm onSubmit={submit} loading={submitting} canSubmit={items.length > 0} />
              {errorMessage ? (
                <p className="mt-3 rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-3 text-sm text-[#a1a1a1]">{errorMessage}</p>
              ) : null}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-4">
                <Card>
                  <CardContent className="p-5">
                    <h3 className="font-semibold text-white">Ringkasan Pesanan</h3>
                    <div className="mt-4 space-y-4 text-sm">
                      {groupedRestaurants.map((restaurant) => (
                        <div key={restaurant.restaurantId} className="space-y-2">
                          {/* Restaurant Header */}
                          <div className="flex items-center gap-2 border-b border-[#2a2a2a] pb-2">
                            <Store className="h-3.5 w-3.5 text-[#6b6b6b]" />
                            <span className="text-xs font-medium text-[#6b6b6b]">
                              {restaurant.restaurantName}
                            </span>
                          </div>
                          {/* Items */}
                          <div className="space-y-1 pl-5">
                            {restaurant.items.map((item) => (
                              <div key={item.menuId} className="flex justify-between">
                                <span className="text-[#a1a1a1]">
                                  {item.name} x{item.quantity}
                                </span>
                                <span className="font-medium text-white">
                                  Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                                </span>
                              </div>
                            ))}
                          </div>
                          {/* Subtotal per restaurant */}
                          <div className="flex justify-between border-t border-[#1a1a1a] pt-1 pl-5 text-xs text-[#6b6b6b]">
                            <span>Subtotal</span>
                            <span>Rp {restaurant.subtotal.toLocaleString('id-ID')}</span>
                          </div>
                        </div>
                      ))}
                      <div className="border-t border-[#2a2a2a] pt-3">
                        <div className="flex justify-between text-base font-bold text-white">
                          <span>Total</span>
                          <span className="text-white">Rp {total.toLocaleString('id-ID')}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Security Note */}
                <div className="flex items-center gap-2 rounded-lg bg-[#1a1a1a] p-3 text-xs text-[#a1a1a1]">
                  <Shield className="h-4 w-4 shrink-0" />
                  <span>Pembayaran aman & terenkripsi</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
