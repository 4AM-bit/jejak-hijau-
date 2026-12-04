import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { IMAGES, IMPACT_METRICS } from '../data/campaignData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onChatbotClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  chatbotUrl: string;
}

export function HeroSection({ onChatbotClick, chatbotUrl }: HeroSectionProps) {
  return (
    <section
      id="beranda"
      aria-labelledby="hero-heading"
      className="pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two-column editorial split with equal stretched height */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-1 sm:py-2">
            <div>
              <p className="text-sm font-medium text-[#4A7059] mb-4">
                Kampanye Hidup Minim Sampah · Edukasi Sustainability Indonesia
              </p>

              <h1
                id="hero-heading"
                className="font-display font-semibold tracking-tight text-[#1B3429] leading-[1.12] text-[clamp(2.25rem,4.2vw,3.55rem)] max-w-[18ch]"
              >
                Mulai Hidup Minim Sampah dari Satu Langkah Kecil di Rumah
              </h1>

              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#425249] max-w-[54ch]">
                Setiap kantong plastik yang Anda tolak dan setiap sisa dapur yang diolah kembali membawa dampak nyata bagi kebersihan sungai dan udara kita. Temukan panduan{' '}
                <strong className="font-semibold text-[#1B3429]">zero waste lifestyle</strong> yang realistis, ide kreatif pemanfaatan barang bekas, hingga kurasi produk ramah lingkungan untuk keseharian Anda.
              </p>
            </div>

            <div className="mt-9">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3.5">
                <a
                  href="#edukasi"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-white bg-[#B5583A] hover:bg-[#97452B] rounded-lg transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3429]"
                >
                  <span>Pelajari Panduan Zero Waste</span>
                  <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={chatbotUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onChatbotClick}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-[#1B3429] bg-transparent border border-[#1B3429]/25 hover:border-[#1B3429] hover:bg-[#EEF2EC] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5583A]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0 text-[#4A7059]" aria-hidden="true" />
                  <span>Tanya AI Chatbot 1-on-1</span>
                </a>
              </div>

              <p className="mt-4 text-xs sm:text-sm text-[#58695F]">
                Gratis diakses siapa saja · Materi terkurasi praktisi lingkungan · Didukung Zero Waste AI 24/7
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-[#DCE3D8]">
              <SafeImage
                src={IMAGES.hero}
                alt="Meja dapur rumah bergaya hidup minim sampah dengan toples kaca bahan makanan, tas jaring kain organik, peralatan bambu, dan tanaman hijau segar di dekat jendela bercahaya pagi"
                loading="eager"
                containerClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#13261E]/85 via-[#13261E]/40 to-transparent p-6 sm:p-7">
                <p className="text-sm sm:text-[15px] font-medium text-[#FAF9F5] leading-snug max-w-[42ch]">
                  Rata-rata satu rumah tangga di Indonesia dapat menekan hingga 18 kg sampah per bulan hanya dengan mengganti 4 kebiasaan harian.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column quantified impact strip below hero split */}
        <div
          aria-label="Dampak nyata komunitas Jejak Hijau"
          className="mt-12 lg:mt-16 pt-8 border-t border-[#DCE3D8] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {IMPACT_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1.5">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#1B3429] tabular-nums">
                {metric.value}
              </p>
              <p className="text-sm font-semibold text-[#1C2620]">{metric.label}</p>
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#58695F]">
                {metric.context}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
