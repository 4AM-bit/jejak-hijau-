import { useState } from 'react';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import {
  FIVE_R_PRINCIPLES,
  IMAGES,
  UPCYCLING_PROJECTS,
  type Principle5R,
} from '../data/campaignData';
import { SafeImage } from './SafeImage';

export function EducationSection() {
  const [activeTabId, setActiveTabId] = useState<Principle5R['id']>('refuse');
  const [checkedHabits, setCheckedHabits] = useState<Record<string, boolean>>({});
  const [expandedProjectId, setExpandedProjectId] = useState<string>(UPCYCLING_PROJECTS[0].id);

  const activePrinciple =
    FIVE_R_PRINCIPLES.find((item) => item.id === activeTabId) ?? FIVE_R_PRINCIPLES[0];

  const totalHabits = FIVE_R_PRINCIPLES.reduce((sum, p) => sum + p.actions.length, 0);
  const completedCount = Object.values(checkedHabits).filter(Boolean).length;

  const toggleHabit = (key: string) => {
    setCheckedHabits((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      id="edukasi"
      aria-labelledby="edukasi-heading"
      className="py-20 sm:py-24 bg-[#EEF2EC]/70 border-y border-[#DCE3D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Intro */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#4A7059] mb-2">
              Edukasi Sustainability · Prinsip 5R Zero Waste
            </p>
            <h2
              id="edukasi-heading"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1B3429]"
            >
              Pahami 5 Langkah Inti Zero Waste Lifestyle Tanpa Beban
            </h2>
          </div>

          <div className="text-sm text-[#425249] lg:text-right">
            <p className="font-semibold text-[#1B3429] tabular-nums">
              Progres Kebiasaan Anda: {completedCount} dari {totalHabits} aksi
            </p>
            <p className="text-xs text-[#58695F] mt-0.5">
              Centang kebiasaan yang sudah atau siap Anda terapkan minggu ini.
            </p>
          </div>
        </div>

        {/* Interactive 5R Tabs */}
        <div
          role="tablist"
          aria-label="Panduan prinsip 5R hidup minim sampah"
          className="flex flex-wrap items-center gap-2 p-1.5 bg-[#FAF9F5] border border-[#DCE3D8] rounded-xl mb-8"
        >
          {FIVE_R_PRINCIPLES.map((principle) => {
            const isActive = principle.id === activeTabId;
            return (
              <button
                key={principle.id}
                type="button"
                role="tab"
                id={`tab-${principle.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${principle.id}`}
                onClick={() => setActiveTabId(principle.id)}
                className={`flex-1 min-w-[118px] px-4 py-3 text-sm font-semibold rounded-lg transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5583A] ${
                  isActive
                    ? 'bg-[#1B3429] text-[#FAF9F5]'
                    : 'text-[#425249] hover:text-[#1B3429] hover:bg-[#EEF2EC]'
                }`}
              >
                <span className="tabular-nums opacity-75 mr-1.5">{principle.order}.</span>
                {principle.title}
              </button>
            );
          })}
        </div>

        {/* Active 5R Detail Panel */}
        <div
          role="tabpanel"
          id={`panel-${activePrinciple.id}`}
          aria-labelledby={`tab-${activePrinciple.id}`}
          className="bg-[#FAF9F5] border border-[#DCE3D8] rounded-2xl p-6 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-2 text-xs font-medium text-[#58695F]">
                <span className="tabular-nums">Tahap {activePrinciple.order} dari 05</span>
                <span aria-hidden="true">·</span>
                <span>{activePrinciple.indonesianName}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1B3429]">
                {activePrinciple.title} — {activePrinciple.indonesianName}
              </h3>

              <p className="text-[15px] sm:text-base leading-relaxed text-[#425249]">
                {activePrinciple.summary}
              </p>

              <div className="pt-4 border-t border-[#DCE3D8] space-y-2">
                <p className="text-xs font-semibold text-[#4A7059]">Dampak Terukur</p>
                <p className="text-sm font-medium text-[#1B3429] leading-relaxed">
                  {activePrinciple.impactNote}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-semibold text-[#1B3429]">
                  Daftar Praktik Harian {activePrinciple.title}
                </p>
                <span className="text-xs text-[#58695F]">Klik untuk menandai</span>
              </div>

              <ul className="space-y-3">
                {activePrinciple.actions.map((action, index) => {
                  const habitKey = `${activePrinciple.id}-${index}`;
                  const isChecked = Boolean(checkedHabits[habitKey]);
                  return (
                    <li key={habitKey}>
                      <button
                        type="button"
                        onClick={() => toggleHabit(habitKey)}
                        aria-pressed={isChecked}
                        className={`w-full text-left flex items-start gap-3.5 p-4 rounded-xl border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5583A] ${
                          isChecked
                            ? 'bg-[#EEF2EC] border-[#4A7059]/40'
                            : 'bg-white border-[#DCE3D8] hover:border-[#4A7059]/40'
                        }`}
                      >
                        <span
                          className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
                            isChecked
                              ? 'bg-[#4A7059] border-[#4A7059] text-white'
                              : 'border-[#58695F]/40 bg-white'
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                        </span>
                        <span
                          className={`text-sm sm:text-[15px] leading-relaxed ${
                            isChecked ? 'text-[#1B3429] font-medium' : 'text-[#425249]'
                          }`}
                        >
                          {action}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="p-4 sm:p-5 rounded-xl bg-[#EEF2EC] text-sm text-[#1B3429] leading-relaxed">
                <strong className="font-semibold">Aksi Minggu Ini: </strong>
                {activePrinciple.weeklyChallenge.replace('Tantangan Minggu Ini: ', '')}
              </div>
            </div>
          </div>
        </div>

        {/* Sub-section: Ide Pemanfaatan Barang Bekas (DIY Upcycling) */}
        <div className="mt-20 pt-16 border-t border-[#DCE3D8]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left column: Sticky editorial header + photo */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
              <div>
                <p className="text-sm font-medium text-[#4A7059] mb-2">
                  Pemanfaatan Barang Bekas · Panduan Praktis Rumah Tangga
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#1B3429]">
                  Ide Pemanfaatan Barang Bekas (DIY Upcycling)
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-[#425249]">
                  Sebelum barang bekas berakhir di tempat pembuangan, ubah menjadi perlengkapan rumah yang estetik dan bermanfaat. Pilih proyek di samping untuk melihat bahan serta langkah pembuatannya.
                </p>
              </div>

              <div className="rounded-2xl overflow-hidden border border-[#DCE3D8] aspect-[4/3]">
                <SafeImage
                  src={IMAGES.upcycling}
                  alt="Hasil proyek DIY upcycling rumah tangga: pot tanaman herba dari botol kaca bekas, tas belanja patchwork dari kain perca, dan cairan eco-enzyme kulit jeruk"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right column: 3 interactive expandable DIY project guides */}
            <div className="lg:col-span-7 space-y-4">
              {UPCYCLING_PROJECTS.map((project) => {
                const isExpanded = expandedProjectId === project.id;
                return (
                  <article
                    key={project.id}
                    className="bg-[#FAF9F5] border border-[#DCE3D8] rounded-2xl overflow-hidden transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedProjectId(isExpanded ? '' : project.id)
                      }
                      aria-expanded={isExpanded}
                      className="w-full text-left p-6 sm:p-7 flex items-start justify-between gap-4 hover:bg-white/70 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#B5583A]"
                    >
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#58695F]">
                          <span className="tabular-nums text-[#4A7059] font-semibold">
                            Proyek {project.number}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.sourceMaterial}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.duration}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.difficulty}</span>
                        </div>
                        <h4 className="font-display text-xl font-semibold text-[#1B3429] leading-snug">
                          {project.title}
                        </h4>
                        <p className="text-sm text-[#425249] leading-relaxed">
                          {project.summary}
                        </p>
                      </div>

                      <span
                        className="mt-1 w-9 h-9 rounded-lg border border-[#DCE3D8] bg-white flex items-center justify-center shrink-0 text-[#1B3429]"
                        aria-hidden="true"
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-2 border-t border-[#DCE3D8] bg-white space-y-6">
                        <p className="text-sm text-[#1B3429] bg-[#EEF2EC] px-4 py-3 rounded-lg">
                          <strong className="font-semibold">Manfaat Lingkungan: </strong>
                          {project.environmentalBenefit}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
                          <div className="sm:col-span-5">
                            <p className="text-xs font-semibold text-[#4A7059] mb-2.5">
                              Bahan yang Dibutuhkan
                            </p>
                            <ul className="space-y-2 text-sm text-[#425249]">
                              {project.materials.map((material) => (
                                <li key={material} className="flex items-start gap-2">
                                  <span
                                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#4A7059] shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>{material}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="sm:col-span-7">
                            <p className="text-xs font-semibold text-[#4A7059] mb-2.5">
                              Langkah Pembuatan
                            </p>
                            <ol className="space-y-2.5 text-sm text-[#425249]">
                              {project.steps.map((step, idx) => (
                                <li key={step} className="flex items-start gap-2.5">
                                  <span className="font-semibold text-[#1B3429] tabular-nums shrink-0">
                                    {idx + 1}.
                                  </span>
                                  <span className="leading-relaxed">{step}</span>
                                </li>
                              ))}
                            </ol>
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
