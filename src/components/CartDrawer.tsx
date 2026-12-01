import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Lock,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  formatINR,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
} from '../data/products';
import { CartItem, OrderSummary } from '../types';
import { AtelierVisual } from './AtelierVisual';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  onBrowseShop: () => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';
type PaymentMethod = OrderSummary['paymentMethod'];

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onBrowseShop,
}) => {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [order, setOrder] = useState<OrderSummary | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Checkout form fields
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI / QR');
  const [upiId, setUpiId] = useState('');
  const [cardLast4, setCardLast4] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && step === 'confirmed' && items.length > 0) {
      setStep('bag');
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shippingFee = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shippingFee;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingProgress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (
      !customerName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !address.trim() ||
      !city.trim() ||
      !stateName.trim() ||
      !pinCode.trim()
    ) {
      setFormError('Please complete all delivery address and contact fields.');
      return;
    }

    if (!/^\d{6}$/.test(pinCode.trim())) {
      setFormError('Please enter a valid 6-digit Indian PIN code.');
      return;
    }

    setIsProcessing(true);
    window.setTimeout(() => {
      const confirmedOrder: OrderSummary = {
        orderNumber: `SHE-${Math.floor(1000 + Math.random() * 9000)}`,
        customerName: customerName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        address: address.trim(),
        city: city.trim(),
        state: stateName.trim(),
        pinCode: pinCode.trim(),
        paymentMethod,
        items: [...items],
        subtotal,
        shippingFee,
        total,
        placedAt: new Date().toLocaleString('en-IN', {
          dateStyle: 'medium',
          timeStyle: 'short',
        }),
      };
      setOrder(confirmedOrder);
      onClearCart();
      setIsProcessing(false);
      setStep('confirmed');
    }, 650);
  };

  const handleCloseDrawer = () => {
    if (step === 'confirmed') {
      setStep('bag');
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/45" onClick={handleCloseDrawer}>
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Bag and Checkout"
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col border-l border-[#E6DDD4] bg-[#FAF7F4] shadow-2xl"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDD4] px-5 py-4">
          <div className="flex items-center gap-2">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to shopping bag"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#6B524B] hover:bg-[#F2EAE1] hover:text-[#231F1E]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <h2 className="font-display text-2xl font-medium text-[#231F1E]">
              {step === 'bag'
                ? 'Your Bag'
                : step === 'checkout'
                ? 'Secure Checkout'
                : 'Order Confirmed'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Close bag drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#6B524B] hover:bg-[#F2EAE1] hover:text-[#231F1E]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Step 1: Bag View */}
        {step === 'bag' && (
          <>
            {items.length > 0 && (
              <div className="border-b border-[#E6DDD4] bg-[#F2EAE1]/70 px-5 py-3">
                <p className="text-xs text-[#231F1E]">
                  {remainingForFreeShipping === 0
                    ? 'You have unlocked complimentary pan-India shipping.'
                    : `Add ${formatINR(remainingForFreeShipping)} more for complimentary pan-India shipping.`}
                </p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E6DDD4]">
                  <div
                    className="h-full bg-[#8E5451] transition-all duration-300"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <ShoppingBag className="h-10 w-10 text-[#6B524B]/50" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-2xl font-medium text-[#231F1E]">
                    Your bag is empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-[#6B524B]">
                    Explore our dresses, linen co-ord sets, and tailored silhouettes to get started.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      handleCloseDrawer();
                      onBrowseShop();
                    }}
                    className="mt-6 inline-flex min-h-[44px] items-center rounded-md bg-[#231F1E] px-5 py-2.5 text-sm font-medium text-[#FAF7F4] hover:bg-[#8E5451]"
                  >
                    Browse Collection
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#E6DDD4]">
                  {items.map((item) => (
                    <li key={item.key} className="flex gap-4 py-4">
                      <div className="w-20 shrink-0 overflow-hidden rounded-md border border-[#E6DDD4]">
                        <AtelierVisual
                          image={item.image}
                          atelierPlateVariant={item.atelierPlateVariant}
                          alt={item.name}
                          accentHex={item.color.hex}
                          title={item.name}
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-sm font-semibold leading-snug text-[#231F1E]">
                              {item.name}
                            </h3>
                            <p className="mt-0.5 text-xs text-[#6B524B]">
                              {item.color.name} · Size {item.size}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#6B524B] hover:bg-[#F2EAE1] hover:text-[#8E5451]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-md border border-[#E6DDD4] bg-white">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, -1)}
                              aria-label="Decrease quantity"
                              className="inline-flex h-8 w-8 items-center justify-center text-[#231F1E] hover:bg-[#F2EAE1]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-8 text-center text-xs font-medium text-[#231F1E] tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, 1)}
                              aria-label="Increase quantity"
                              className="inline-flex h-8 w-8 items-center justify-center text-[#231F1E] hover:bg-[#F2EAE1]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="text-sm font-semibold text-[#231F1E] tabular-nums">
                            {formatINR(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#E6DDD4] bg-white p-5">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#6B524B]">
                    <span>Subtotal</span>
                    <span className="tabular-nums text-[#231F1E]">{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#6B524B]">
                    <span>Shipping</span>
                    <span className="tabular-nums text-[#231F1E]">
                      {shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#E6DDD4] pt-2 font-semibold text-[#231F1E]">
                    <span>Estimated Total</span>
                    <span className="tabular-nums">{formatINR(total)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#231F1E] px-6 py-3 text-sm font-medium text-[#FAF7F4] transition-colors hover:bg-[#8E5451]"
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Proceed to Checkout</span>
                </button>
              </div>
            )}
          </>
        )}

        {/* Step 2: Checkout & Payment Gateway */}
        {step === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit} className="flex flex-1 flex-col overflow-hidden">
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
              {formError && (
                <div
                  role="alert"
                  className="rounded-md border border-[#8E5451]/40 bg-[#EEDAD8]/45 px-3.5 py-2.5 text-xs font-medium text-[#231F1E]"
                >
                  {formError}
                </div>
              )}

              <div>
                <h3 className="text-xs font-semibold tracking-wider uppercase text-[#231F1E]">
                  1. Delivery Details
                </h3>
                <div className="mt-3 space-y-3">
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Full Name *"
                    aria-label="Full Name"
                    className="h-10 w-full rounded-md border border-[#E6DDD4] bg-white px-3 text-sm text-[#231F1E] focus:border-[#8E5451] focus:outline-none"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email *"
                      aria-label="Email"
                      className="h-10 w-full rounded-md border border-[#E6DDD4] bg-white px-3 text-sm text-[#231F1E] focus:border-[#8E5451] focus:outline-none"
                    />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Mobile (+91) *"
                      aria-label="Mobile number"
                      className="h-10 w-full rounded-md border border-[#E6DDD4] bg-white px-3 text-sm text-[#231F1E] tabular-nums focus:border-[#8E5451] focus:outline-none"
                    />
                  </div>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House / Flat No., Street, Landmark *"
                    aria-label="Street address"
                    className="h-10 w-full rounded-md border border-[#E6DDD4] bg-white px-3 text-sm text-[#231F1E] focus:border-[#8E5451] focus:outline-none"
                  />
                  <div className="grid grid-cols-3 gap-2.5">
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City *"
                      aria-label="City"
                      className="h-10 w-full rounded-md border border-[#E6DDD4] bg-white px-3 text-sm text-[#231F1E] focus:border-[#8E5451] focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      value={stateName}
                      onChange={(e) => setStateName(e.target.value)}
                      placeholder="State *"
                      aria-label="State"
                      className="h-10 w-full rounded-md border border-[#E6DDD4] bg-white px-3 text-sm text-[#231F1E] focus:border-[#8E5451] focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={pinCode}
                      onChange={(e) => setPinCode(e.target.value)}
                      placeholder="PIN *"
                      aria-label="6-digit PIN Code"
                      className="h-10 w-full rounded-md border border-[#E6DDD4] bg-white px-3 text-sm text-[#231F1E] tabular-nums focus:border-[#8E5451] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-[#E6DDD4] pt-4">
                <h3 className="text-xs font-semibold tracking-wider uppercase text-[#231F1E]">
                  2. Payment Method
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {(
                    [
                      'UPI / QR',
                      'Credit / Debit Card',
                      'NetBanking',
                      'Cash on Delivery',
                    ] as PaymentMethod[]
                  ).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`min-h-[42px] rounded-md border px-3 py-2 text-left text-xs font-medium transition-colors ${
                        paymentMethod === method
                          ? 'border-[#231F1E] bg-[#231F1E] text-[#FAF7F4]'
                          : 'border-[#E6DDD4] bg-white text-[#231F1E] hover:border-[#231F1E]/40'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>

                {paymentMethod === 'UPI / QR' && (
                  <div className="mt-3 rounded-md border border-[#E6DDD4] bg-white p-3">
                    <label htmlFor="upi-input" className="block text-xs font-medium text-[#6B524B]">
                      UPI ID (GPay / PhonePe / BHIM)
                    </label>
                    <input
                      id="upi-input"
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="yourname@okaxis"
                      className="mt-1.5 h-9 w-full rounded-md border border-[#E6DDD4] px-3 text-xs text-[#231F1E] focus:border-[#8E5451] focus:outline-none"
                    />
                  </div>
                )}

                {paymentMethod === 'Credit / Debit Card' && (
                  <div className="mt-3 space-y-2.5 rounded-md border border-[#E6DDD4] bg-white p-3">
                    <input
                      type="text"
                      maxLength={19}
                      value={cardLast4}
                      onChange={(e) => setCardLast4(e.target.value)}
                      placeholder="Card Number (Demo checkout)"
                      aria-label="Card Number"
                      className="h-9 w-full rounded-md border border-[#E6DDD4] px-3 text-xs text-[#231F1E] tabular-nums focus:border-[#8E5451] focus:outline-none"
                    />
                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        placeholder="MM / YY"
                        aria-label="Card Expiry"
                        className="h-9 w-full rounded-md border border-[#E6DDD4] px-3 text-xs text-[#231F1E] tabular-nums focus:border-[#8E5451] focus:outline-none"
                      />
                      <input
                        type="password"
                        maxLength={4}
                        placeholder="CVV"
                        aria-label="Card CVV"
                        className="h-9 w-full rounded-md border border-[#E6DDD4] px-3 text-xs text-[#231F1E] tabular-nums focus:border-[#8E5451] focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {paymentMethod === 'Cash on Delivery' && (
                  <p className="mt-3 rounded-md border border-[#E6DDD4] bg-[#F2EAE1]/70 p-3 text-xs text-[#6B524B]">
                    Pay {formatINR(total)} via cash or UPI to our delivery partner upon arrival.
                  </p>
                )}
              </div>
            </div>

            <div className="border-t border-[#E6DDD4] bg-white p-5">
              <div className="mb-3 flex items-center justify-between text-sm font-semibold text-[#231F1E]">
                <span>Total Payable</span>
                <span className="tabular-nums">{formatINR(total)}</span>
              </div>
              <button
                type="submit"
                disabled={isProcessing}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#8E5451] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#774340] disabled:opacity-60"
              >
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {isProcessing
                    ? 'Confirming Payment...'
                    : paymentMethod === 'Cash on Delivery'
                    ? 'Confirm COD Order'
                    : `Pay ${formatINR(total)}`}
                </span>
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Order Confirmed Receipt */}
        {step === 'confirmed' && order && (
          <div className="flex flex-1 flex-col justify-between overflow-y-auto px-5 py-6">
            <div>
              <div className="flex items-center gap-2.5 text-[#8E5451]">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wider uppercase">
                  Payment Verified
                </span>
              </div>
              <h3 className="mt-3 font-display text-3xl font-medium text-[#231F1E]">
                Order #{order.orderNumber} Confirmed — Preparing Shipment
              </h3>
              <p className="mt-2 text-sm text-[#6B524B]">
                Thank you, {order.customerName}. A confirmation receipt has been prepared for{' '}
                <span className="font-medium text-[#231F1E]">{order.email}</span>.
              </p>

              <div className="mt-6 space-y-2 rounded-lg border border-[#E6DDD4] bg-white p-4 text-xs">
                <div className="flex justify-between text-[#6B524B]">
                  <span>Placed On</span>
                  <span className="text-[#231F1E]">{order.placedAt}</span>
                </div>
                <div className="flex justify-between text-[#6B524B]">
                  <span>Payment Method</span>
                  <span className="text-[#231F1E]">{order.paymentMethod}</span>
                </div>
                <div className="flex justify-between text-[#6B524B]">
                  <span>Deliver To</span>
                  <span className="max-w-[60%] text-right text-[#231F1E]">
                    {order.address}, {order.city}, {order.state} - {order.pinCode}
                  </span>
                </div>
              </div>

              <div className="mt-5 rounded-lg border border-[#E6DDD4] bg-white p-4">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#231F1E]">
                  Items Ordered
                </p>
                <ul className="mt-3 divide-y divide-[#E6DDD4] text-xs">
                  {order.items.map((item) => (
                    <li key={item.key} className="flex justify-between py-2">
                      <div>
                        <p className="font-medium text-[#231F1E]">
                          {item.name} × {item.quantity}
                        </p>
                        <p className="text-[#6B524B]">
                          {item.color.name} · Size {item.size}
                        </p>
                      </div>
                      <span className="font-medium text-[#231F1E] tabular-nums">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex justify-between border-t border-[#E6DDD4] pt-3 text-sm font-semibold text-[#231F1E]">
                  <span>Total Paid</span>
                  <span className="tabular-nums">{formatINR(order.total)}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                handleCloseDrawer();
                onBrowseShop();
              }}
              className="mt-6 min-h-[48px] w-full rounded-md bg-[#231F1E] px-6 py-3 text-sm font-medium text-[#FAF7F4] hover:bg-[#8E5451]"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
