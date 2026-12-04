import { Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';

interface FooterProps {
  chatbotUrl: string;
  instagramUrl: string;
  onChatbotClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  onInstagramClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function Footer({
  chatbotUrl,
  instagramUrl,
  onChatbotClick,
  onInstagramClick,
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#13261E] text-[#D8E2DB] border-t border-[#FAF9F5]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Mission */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#beranda"
              className="font-display text-2xl font-semibold text-[#FAF9F5] inline-block"
            >
              Jejak Hijau
            </a>
            <p className="text-sm leading-relaxed text-[#C7D4CB] max-w-[44ch]">
              Gerakan edukasi sustainability dan kampanye hidup minim sampah di Indonesia. Kami membantu keluarga dan individu memulai zero waste lifestyle lewat prinsip 5R, pemanfaatan barang bekas, produk ramah lingkungan, serta konsultasi AI 24/7.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3.5">
            <h2 className="font-display text-base font-semibold text-[#FAF9F5]">
              Tautan Cepat
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#beranda" className="hover:text-white transition-colors">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#edukasi" className="hover:text-white transition-colors">
                  Edukasi 5R &amp; DIY Upcycling
                </a>
              </li>
              <li>
                <a href="#produk" className="hover:text-white transition-colors">
                  Produk Ramah Lingkungan
                </a>
              </li>
              <li>
                <a href="#konsultasi-ai" className="hover:text-white transition-colors">
                  Konsultasi Zero Waste AI
                </a>
              </li>
              <li>
                <a href="#komunitas" className="hover:text-white transition-colors">
                  Komunitas &amp; Testimoni
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Channels */}
          <div className="md:col-span-4 space-y-3.5">
            <h2 className="font-display text-base font-semibold text-[#FAF9F5]">
              Kontak &amp; Kanal Resmi
            </h2>
            <ul className="space-y-3 text-sm text-[#C7D4CB]">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#B8D0C0] mt-0.5 shrink-0" aria-hidden="true" />
                <a
                  href="mailto:halo@jejakhijau.id"
                  className="hover:text-white transition-colors"
                >
                  halo@jejakhijau.id
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B8D0C0] mt-0.5 shrink-0" aria-hidden="true" />
                <span>Ruang Komunitas Jejak Hijau, Jl. Dipatiukur No. 72, Bandung</span>
              </li>
              <li className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={chatbotUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onChatbotClick}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1B3429] border border-[#FAF9F5]/15 hover:border-[#FAF9F5]/35 text-xs font-semibold text-[#FAF9F5] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Zero Waste AI</span>
                </a>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onInstagramClick}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1B3429] border border-[#FAF9F5]/15 hover:border-[#FAF9F5]/35 text-xs font-semibold text-[#FAF9F5] transition-colors whitespace-nowrap"
                >
                  <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>@jejakhijau.id</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#FAF9F5]/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#9BB0A3]">
          <p>&copy; {currentYear} Jejak Hijau. Seluruh hak cipta dilindungi.</p>
          <p>Dirancang dengan semangat hidup minim sampah untuk bumi yang lestari.</p>
        </div>
      </div>
    </footer>
  );
}
