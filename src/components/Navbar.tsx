import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onChatbotClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  chatbotUrl: string;
}

const NAV_ITEMS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Edukasi', href: '#edukasi' },
  { label: 'Produk', href: '#produk' },
  { label: 'Konsultasi AI', href: '#konsultasi-ai' },
  { label: 'Komunitas', href: '#komunitas' },
];

export function Navbar({ onChatbotClick, chatbotUrl }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F5]/95 backdrop-blur-md border-b border-[#DCE3D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#beranda"
          className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#1B3429] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5583A] rounded-sm"
        >
          Jejak Hijau
        </a>

        {/* Zone 2: 5 clean single-line text navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#425249]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#1B3429] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#4A7059] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5583A] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA on desktop, menu button on mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={chatbotUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onChatbotClick}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#B5583A] hover:bg-[#97452B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3429]"
          >
            Konsultasi AI Gratis
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DCE3D8] text-[#1B3429] hover:bg-[#EEF2EC] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5583A]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#DCE3D8] bg-[#FAF9F5] px-4 py-5 space-y-4">
          <nav aria-label="Navigasi seluler" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-3 text-base font-medium text-[#1C2620] hover:bg-[#EEF2EC] rounded-lg transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-[#DCE3D8]">
            <a
              href={chatbotUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                setMobileMenuOpen(false);
                onChatbotClick(e);
              }}
              className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-[#B5583A] hover:bg-[#97452B] rounded-lg transition-colors whitespace-nowrap"
            >
              Konsultasi AI Gratis
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
