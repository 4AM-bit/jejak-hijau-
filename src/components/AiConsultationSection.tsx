import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { AI_CONSULTATION_TOPICS } from '../data/campaignData';

interface AiConsultationSectionProps {
  onChatbotClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  chatbotUrl: string;
}

export function AiConsultationSection({
  onChatbotClick,
  chatbotUrl,
}: AiConsultationSectionProps) {
  return (
    <section
      id="konsultasi-ai"
      aria-labelledby="konsultasi-ai-heading"
      className="py-20 sm:py-24 bg-[#1B3429] text-[#FAF9F5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left persuasive pitch */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-sm font-medium text-[#B8D0C0] tracking-wide">
              Konsultasi 1-on-1 Zero Waste AI · Aktif 24/7
            </p>

            <h2
              id="konsultasi-ai-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.15] text-[#FAF9F5]"
            >
              Bingung Memulai dari Mana? Konsultasi Personal Bersama Zero Waste AI
            </h2>

            <p className="text-[15px] sm:text-base leading-relaxed text-[#D8E2DB] max-w-[54ch]">
              Setiap rumah tangga memiliki tantangan berbeda—mulai dari keterbatasan waktu di kota besar, dapur apartemen yang sempit, hingga sisa kemasan belanja daring. Asisten AI kami siap mendampingi perjalanan{' '}
              <strong className="font-semibold text-white">zero waste lifestyle</strong> Anda secara personal kapan pun dibutuhkan.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href={chatbotUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onChatbotClick}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm sm:text-base font-semibold text-white bg-[#B5583A] hover:bg-[#97452B] rounded-xl transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Mulai Chat dengan Zero Waste AI</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <p className="text-xs sm:text-sm text-[#B8D0C0]">
              Gratis tanpa batas · Jawaban praktis berbahasa Indonesia · Tersedia 24 jam setiap hari
            </p>
          </div>

          {/* Right structured consultation scenarios */}
          <div className="lg:col-span-6">
            <div className="bg-[#13261E] border border-[#FAF9F5]/12 rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="pb-4 border-b border-[#FAF9F5]/12">
                <p className="text-xs font-medium text-[#B8D0C0]">
                  Topik yang Paling Sering Dikonsultasikan
                </p>
                <h3 className="font-display text-xl font-semibold text-[#FAF9F5] mt-1">
                  Tanyakan Apa Saja Soal Hidup Minim Sampah
                </h3>
              </div>

              <div className="divide-y divide-[#FAF9F5]/10">
                {AI_CONSULTATION_TOPICS.map((topic) => (
                  <div
                    key={topic.number}
                    className="py-4 first:pt-0 last:pb-0 flex items-start gap-4"
                  >
                    <span className="font-display text-sm font-semibold text-[#D68B72] tabular-nums pt-0.5 shrink-0">
                      {topic.number}.
                    </span>
                    <div className="space-y-1">
                      <h4 className="text-sm sm:text-[15px] font-semibold text-[#FAF9F5]">
                        {topic.title}
                      </h4>
                      <p className="text-xs sm:text-sm leading-relaxed text-[#C7D4CB]">
                        {topic.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
