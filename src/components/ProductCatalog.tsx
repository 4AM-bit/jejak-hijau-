import { useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import {
  ECO_PRODUCTS,
  PRODUCT_CATEGORIES,
  formatRupiah,
  type EcoProduct,
  type ProductCategory,
} from '../data/campaignData';
import { SafeImage } from './SafeImage';

interface ProductCatalogProps {
  onAddToCart: (product: EcoProduct) => void;
  cartItemCount: number;
  cartSubtotal: number;
  onOpenCart: () => void;
}

export function ProductCatalog({
  onAddToCart,
  cartItemCount,
  cartSubtotal,
  onOpenCart,
}: ProductCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('Semua');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredProducts =
    selectedCategory === 'Semua'
      ? ECO_PRODUCTS
      : ECO_PRODUCTS.filter((product) => product.category === selectedCategory);

  const handleOrderClick = (product: EcoProduct) => {
    onAddToCart(product);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((current) => (current === product.id ? null : current));
    }, 1400);
  };

  return (
    <section
      id="produk"
      aria-labelledby="produk-heading"
      className="py-20 sm:py-24 bg-[#FAF9F5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Cart Summary Trigger */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#4A7059] mb-2">
              Katalog Produk Ramah Lingkungan · Bebas Plastik Sekali Pakai
            </p>
            <h2
              id="produk-heading"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1B3429]"
            >
              Perlengkapan Harian untuk Mendukung Hidup Minim Sampah
            </h2>
            <p className="mt-3 text-[15px] sm:text-base text-[#425249] leading-relaxed">
              Setiap produk ramah lingkungan pilihan kami diproduksi oleh pengrajin lokal dengan material alami, tahan lama, dan dikirim tanpa bubble wrap plastik.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center justify-between sm:justify-center gap-3 px-5 py-3 rounded-xl bg-white border border-[#DCE3D8] hover:border-[#1B3429] text-sm font-semibold text-[#1B3429] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5583A]"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-[#4A7059]" aria-hidden="true" />
              <span>Keranjang ({cartItemCount})</span>
            </span>
            {cartItemCount > 0 && (
              <span className="text-[#B5583A] tabular-nums border-l border-[#DCE3D8] pl-3">
                {formatRupiah(cartSubtotal)}
              </span>
            )}
          </button>
        </div>

        {/* Category Filter Controls */}
        <div
          role="group"
          aria-label="Filter kategori produk ramah lingkungan"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EEF2EC] rounded-xl w-fit mb-10"
        >
          {PRODUCT_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={isSelected}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5583A] ${
                  isSelected
                    ? 'bg-white text-[#1B3429] shadow-xs'
                    : 'text-[#425249] hover:text-[#1B3429]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {filteredProducts.map((product) => {
            const isJustAdded = justAddedId === product.id;
            return (
              <article
                key={product.id}
                className="group flex flex-col bg-white border border-[#DCE3D8] rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4A7059]/50"
              >
                <div className="aspect-[4/3] w-full bg-[#EEF2EC] overflow-hidden">
                  <SafeImage
                    src={product.image}
                    alt={`${product.name} — produk ramah lingkungan Jejak Hijau`}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-col flex-1 p-5 sm:p-6">
                  {/* Unboxed quiet metadata */}
                  <div className="flex items-center gap-1.5 text-xs text-[#58695F] mb-2">
                    <span>{product.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#4A7059] font-medium">{product.stockLabel}</span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-[#1B3429] leading-snug">
                    {product.name}
                  </h3>

                  <p className="mt-2.5 text-sm text-[#425249] leading-relaxed flex-1">
                    {product.shortBenefit}
                  </p>

                  <p className="mt-3 text-xs font-medium text-[#4A7059] pt-3 border-t border-[#EEF2EC]">
                    {product.plasticSaved}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[#DCE3D8] flex items-center justify-between gap-3">
                    <div>
                      <span className="sr-only">Harga</span>
                      <p className="text-base sm:text-lg font-bold text-[#1B3429] tabular-nums">
                        {formatRupiah(product.price)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOrderClick(product)}
                      className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3429] ${
                        isJustAdded
                          ? 'bg-[#4A7059] text-white'
                          : 'bg-[#B5583A] hover:bg-[#97452B] text-white'
                      }`}
                    >
                      {isJustAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Ditambahkan</span>
                        </>
                      ) : (
                        <span>Pesan Sekarang</span>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Shipping & Zero-Plastic Packaging Trust Note */}
        <div className="mt-10 pt-6 border-t border-[#DCE3D8] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs sm:text-sm text-[#58695F]">
          <p>
            Pengiriman 100% bebas plastik dengan kardus daur ulang dan kertas sarang lebah (honeycomb wrap).
          </p>
          <p className="font-medium text-[#1B3429] tabular-nums">
            Gratis ongkir seluruh Jawa untuk pesanan minimal Rp 150.000
          </p>
        </div>
      </div>
    </section>
  );
}
