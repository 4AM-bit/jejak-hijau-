import { useState } from 'react';
import { ArrowUpRight, Instagram, MessageCircle, X } from 'lucide-react';

export type ExternalLinkTarget = 'chatbot' | 'instagram' | null;

interface ExternalLinkModalProps {
  target: ExternalLinkTarget;
  currentUrl: string;
  onClose: () => void;
  onSaveCustomUrl: (target: 'chatbot' | 'instagram', url: string) => void;
}

export function ExternalLinkModal({
  target,
  currentUrl,
  onClose,
  onSaveCustomUrl,
}: ExternalLinkModalProps) {
  const [inputUrl, setInputUrl] = useState('');
  const [error, setError] = useState('');

  if (!target) return null;

  const isChatbot = target === 'chatbot';
  const title = isChatbot
    ? 'Tautan Konsultasi Zero Waste AI'
    : 'Tautan Instagram Jejak Hijau';
  const placeholderText = isChatbot
    ? 'https://contoh-chatbot-anda.com'
    : 'https://instagram.com/jejakhijau.id';

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = inputUrl.trim();
    if (!/^https?:\/\/.+/i.test(trimmed)) {
      setError('Masukkan URL lengkap yang diawali dengan https:// atau http://');
      return;
    }
    setError('');
    onSaveCustomUrl(target, trimmed);
    setInputUrl('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="external-link-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#13261E]/55 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-md bg-[#FAF9F5] border border-[#DCE3D8] rounded-2xl p-6 sm:p-7 shadow-xl space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-xl bg-[#EEF2EC] text-[#1B3429] flex items-center justify-center shrink-0">
              {isChatbot ? (
                <MessageCircle className="w-5 h-5 text-[#B5583A]" />
              ) : (
                <Instagram className="w-5 h-5 text-[#4A7059]" />
              )}
            </span>
            <h2
              id="external-link-modal-title"
              className="font-display text-lg font-semibold text-[#1B3429]"
            >
              {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela tautan"
            className="w-9 h-9 rounded-lg border border-[#DCE3D8] flex items-center justify-center text-[#58695F] hover:text-[#1B3429] hover:bg-[#EEF2EC] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-[#425249] leading-relaxed">
          Tombol ini saat ini diarahkan ke placeholder{' '}
          <code className="px-1.5 py-0.5 rounded bg-[#EEF2EC] text-[#1B3429] text-xs font-medium break-all">
            {currentUrl}
          </code>
          . Anda dapat menggantinya langsung di{' '}
          <code className="px-1.5 py-0.5 rounded bg-[#EEF2EC] text-[#1B3429] text-xs">
            src/data/campaignData.ts
          </code>{' '}
          atau uji coba sementara dengan memasukkan URL aktif di bawah ini.
        </p>

        <form onSubmit={handleSave} className="space-y-3.5">
          <div>
            <label
              htmlFor="custom-external-url"
              className="block text-xs font-semibold text-[#1B3429] mb-1.5"
            >
              Uji Tautan Tujuan (Opsional)
            </label>
            <input
              id="custom-external-url"
              type="url"
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              placeholder={placeholderText}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCE3D8] rounded-lg focus:outline-none focus:border-[#4A7059]"
            />
            {error && <p className="mt-1.5 text-xs text-[#97452B]">{error}</p>}
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-[#425249] hover:text-[#1B3429] rounded-lg hover:bg-[#EEF2EC] transition-colors cursor-pointer"
            >
              Tutup
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-[#B5583A] hover:bg-[#97452B] rounded-lg transition-colors cursor-pointer"
            >
              <span>Aktifkan Tautan</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
