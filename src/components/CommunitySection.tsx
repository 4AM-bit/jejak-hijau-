import { ArrowUpRight, Instagram } from 'lucide-react';
import { INSTAGRAM_HIGHLIGHTS, TESTIMONIALS } from '../data/campaignData';

interface CommunitySectionProps {
  onInstagramClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  instagramUrl: string;
}

export function CommunitySection({
  onInstagramClick,
  instagramUrl,
}: CommunitySectionProps) {
  return (
    <section
      id="komunitas"
      aria-labelledby="komunitas-heading"
      className="py-20 sm:py-24 bg-[#FAF9F5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Testimonials */}
        <div>
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#4A7059] mb-2">
              Cerita Nyata Komunitas · Bukti Perubahan
            </p>
            <h2
              id="komunitas-heading"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1B3429]"
            >
              Mereka Memulai dari Langkah Sederhana dan Merasakan Dampaknya
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between bg-white border border-[#DCE3D8] rounded-2xl p-6 sm:p-7"
              >
                <div className="space-y-4">
                  <p className="text-xs font-semibold text-[#4A7059]">
                    {item.outcomeMetric}
                  </p>
                  <blockquote className="text-[15px] leading-relaxed text-[#1C2620]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-6 pt-4 border-t border-[#EEF2EC]">
                  <p className="text-sm font-semibold text-[#1B3429]">{item.name}</p>
                  <p className="text-xs text-[#58695F] mt-0.5">
                    {item.role} · {item.city}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Instagram Daily Education Invite */}
        <div className="bg-[#EEF2EC] border border-[#DCE3D8] rounded-2xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm font-medium text-[#4A7059]">
                Edukasi Sustainability Harian · Instagram @jejakhijau.id
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1B3429] leading-snug">
                Ikuti Tips Minim Sampah &amp; Tutorial DIY Terbaru Setiap Hari
              </h3>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#425249]">
                Dapatkan pengingat ramah lingkungan, tantangan mingguan hidup minim sampah, serta ide pemanfaatan barang bekas berdurasi 60 detik langsung di beranda Instagram Anda.
              </p>
              <div className="pt-2">
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onInstagramClick}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#1B3429] hover:bg-[#13261E] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5583A]"
                >
                  <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Ikuti @jejakhijau.id di Instagram</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {INSTAGRAM_HIGHLIGHTS.map((post, idx) => (
                <a
                  key={post.title}
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onInstagramClick}
                  className="group flex flex-col justify-between bg-[#FAF9F5] border border-[#DCE3D8] hover:border-[#4A7059] rounded-xl p-5 transition-all duration-150 hover:-translate-y-0.5"
                >
                  <div className="space-y-2.5">
                    <p className="text-xs font-medium text-[#58695F]">
                      <span className="tabular-nums text-[#4A7059] font-semibold">
                        0{idx + 1}.
                      </span>{' '}
                      {post.series}
                    </p>
                    <p className="font-display text-base font-semibold text-[#1B3429] leading-snug group-hover:text-[#B5583A] transition-colors">
                      {post.title}
                    </p>
                  </div>
                  <p className="mt-5 pt-3 border-t border-[#EEF2EC] text-xs font-medium text-[#58695F] flex items-center justify-between">
                    <span>{post.schedule}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#4A7059]" aria-hidden="true" />
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
