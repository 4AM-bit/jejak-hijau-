import { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatRupiah, type EcoProduct } from '../data/campaignData';
import { SafeImage } from './SafeImage';

export interface CartItem {
  product: EcoProduct;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

const FREE_SHIPPING_THRESHOLD = 150000;

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'transfer' | 'qris' | 'cod'>('qris');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNumber: string;
    total: number;
    itemCount: number;
    customerName: string;
  } | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 18000;
  const grandTotal = subtotal + shippingFee;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('cart');
    }
    setErrorMsg('');
    onClose();
  };

  const handleSubmitOrder = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanedPhone = whatsapp.replace(/\s+/g, '');

    if (customerName.trim().length < 2) {
      setErrorMsg('Mohon masukkan nama lengkap penerima minimal 2 karakter.');
      return;
    }
    if (!/^[0-9+]{9,15}$/.test(cleanedPhone)) {
      setErrorMsg('Mohon masukkan nomor WhatsApp aktif (9–15 digit angka).');
      return;
    }
    if (address.trim().length < 10) {
      setErrorMsg('Mohon lengkapi alamat pengiriman beserta kota dan kode pos.');
      return;
    }

    setErrorMsg('');
    const orderNumber = `JH-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedOrder({
      orderNumber,
      total: grandTotal,
      itemCount: totalCount,
      customerName: customerName.trim(),
    });
    onClearCart();
    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Keranjang Belanja Produk Ramah Lingkungan"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#13261E]/50 backdrop-blur-[2px]"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div className="relative z-10 w-full max-w-md bg-[#FAF9F5] h-full flex flex-col border-l border-[#DCE3D8] shadow-xl">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#DCE3D8] flex items-center justify-between gap-4 bg-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#4A7059]" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold text-[#1B3429]">
              {step === 'checkout'
                ? 'Detail Pengiriman'
                : step === 'confirmed'
                  ? 'Pesanan Diterima'
                  : `Keranjang Belanja (${totalCount})`}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Tutup keranjang belanja"
            className="w-10 h-10 rounded-lg border border-[#DCE3D8] flex items-center justify-center text-[#425249] hover:text-[#1B3429] hover:bg-[#EEF2EC] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="py-8 text-center space-y-5">
              <div className="w-14 h-14 rounded-full bg-[#EEF2EC] text-[#4A7059] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#4A7059] tabular-nums">
                  Nomor Pesanan #{confirmedOrder.orderNumber}
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#1B3429]">
                  Terima Kasih, {confirmedOrder.customerName}
                </h3>
                <p className="text-sm text-[#425249] leading-relaxed">
                  Pesanan {confirmedOrder.itemCount} produk ramah lingkungan Anda sedang disiapkan dengan kemasan 100% bebas plastik. Tim Jejak Hijau akan menghubungi WhatsApp Anda untuk konfirmasi pengiriman.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-[#DCE3D8] text-sm flex items-center justify-between">
                <span className="text-[#58695F]">Total Pembayaran</span>
                <span className="font-bold text-[#1B3429] tabular-nums">
                  {formatRupiah(confirmedOrder.total)}
                </span>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-full py-3 px-5 rounded-lg bg-[#1B3429] hover:bg-[#13261E] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Kembali ke Beranda
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <p className="font-display text-xl font-semibold text-[#1B3429]">
                Keranjang Anda Masih Kosong
              </p>
              <p className="text-sm text-[#58695F] max-w-[30ch] mx-auto leading-relaxed">
                Pilih perlengkapan harian ramah lingkungan untuk mulai memangkas sampah plastik dari rumah.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#B5583A] hover:bg-[#97452B] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Lihat Katalog Produk
              </button>
            </div>
          ) : step === 'cart' ? (
            <div className="space-y-5">
              {/* Free shipping progress note */}
              <div className="p-3.5 rounded-xl bg-[#EEF2EC] text-xs sm:text-sm text-[#1B3429]">
                {remainingForFreeShipping > 0 ? (
                  <p>
                    Tambah{' '}
                    <strong className="font-semibold tabular-nums">
                      {formatRupiah(remainingForFreeShipping)}
                    </strong>{' '}
                    lagi untuk menikmati gratis ongkir bebas plastik.
                  </p>
                ) : (
                  <p className="font-medium text-[#4A7059]">
                    Selamat! Pesanan Anda memenuhi syarat gratis ongkir bebas plastik.
                  </p>
                )}
              </div>

              <ul className="divide-y divide-[#DCE3D8]">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="py-4 flex gap-4">
                    <div className="w-20 h-20 rounded-xl overflow-hidden border border-[#DCE3D8] shrink-0">
                      <SafeImage
                        src={product.image}
                        alt={product.name}
                        containerClassName="w-full h-full"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#1B3429] leading-snug">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`Hapus ${product.name}`}
                          className="text-[#58695F] hover:text-[#B5583A] p-1 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-[#4A7059] mt-0.5">{product.plasticSaved}</p>
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-[#DCE3D8] rounded-lg bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, -1)}
                            aria-label={`Kurangi jumlah ${product.name}`}
                            className="w-8 h-8 flex items-center justify-center text-[#1B3429] hover:bg-[#EEF2EC] rounded-l-lg cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, 1)}
                            aria-label={`Tambah jumlah ${product.name}`}
                            className="w-8 h-8 flex items-center justify-center text-[#1B3429] hover:bg-[#EEF2EC] rounded-r-lg cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <p className="text-sm font-bold text-[#1B3429] tabular-nums">
                          {formatRupiah(product.price * quantity)}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handleSubmitOrder} className="space-y-4">
              {errorMsg && (
                <div
                  role="alert"
                  className="p-3.5 rounded-lg bg-[#B5583A]/10 border border-[#B5583A]/30 text-xs sm:text-sm text-[#97452B] font-medium"
                >
                  {errorMsg}
                </div>
              )}

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-semibold text-[#1B3429] mb-1.5"
                >
                  Nama Lengkap Penerima
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Contoh: Nadia Pramesti"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCE3D8] rounded-lg focus:outline-none focus:border-[#4A7059]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-wa"
                  className="block text-xs font-semibold text-[#1B3429] mb-1.5"
                >
                  Nomor WhatsApp Aktif
                </label>
                <input
                  id="checkout-wa"
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="081234567890"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCE3D8] rounded-lg focus:outline-none focus:border-[#4A7059]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-xs font-semibold text-[#1B3429] mb-1.5"
                >
                  Alamat Lengkap &amp; Kode Pos
                </label>
                <textarea
                  id="checkout-address"
                  rows={3}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Jl. Ciumbuleuit No. 45, Bandung 40141"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCE3D8] rounded-lg focus:outline-none focus:border-[#4A7059]"
                />
              </div>

              <div>
                <p className="block text-xs font-semibold text-[#1B3429] mb-1.5">
                  Metode Pembayaran
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'qris', label: 'QRIS' },
                    { id: 'transfer', label: 'Transfer Bank' },
                    { id: 'cod', label: 'Bayar di Tempat' },
                  ].map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() =>
                        setPaymentMethod(option.id as 'transfer' | 'qris' | 'cod')
                      }
                      className={`py-2.5 px-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        paymentMethod === option.id
                          ? 'bg-[#1B3429] text-white border-[#1B3429]'
                          : 'bg-white text-[#425249] border-[#DCE3D8] hover:border-[#4A7059]'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Footer totals & CTA */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="p-6 border-t border-[#DCE3D8] bg-white space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#58695F]">
                <span>Subtotal Produk</span>
                <span className="tabular-nums">{formatRupiah(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#58695F]">
                <span>Ongkir Kemasan Bebas Plastik</span>
                <span className="tabular-nums">
                  {shippingFee === 0 ? 'Gratis' : formatRupiah(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between font-bold text-base text-[#1B3429] pt-2 border-t border-[#EEF2EC]">
                <span>Total</span>
                <span className="tabular-nums">{formatRupiah(grandTotal)}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3.5 px-5 rounded-lg bg-[#B5583A] hover:bg-[#97452B] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Lanjut ke Pengiriman
              </button>
            ) : (
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setStep('cart');
                    setErrorMsg('');
                  }}
                  className="px-4 py-3.5 rounded-lg border border-[#DCE3D8] text-sm font-semibold text-[#1B3429] hover:bg-[#EEF2EC] transition-colors cursor-pointer"
                >
                  Kembali
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 py-3.5 px-5 rounded-lg bg-[#B5583A] hover:bg-[#97452B] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Konfirmasi Pesanan
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
