import { Award } from 'lucide-react';
import { achievementsData } from '../data/achievements';
import { SectionHeading } from '../components/SectionHeading';

export function Achievements() {
  return (
    <section
      id="achievements"
      className="relative border-t border-white/6 bg-[#08090C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="Achievements & Recognition"
          title="MILESTONES THAT MATTER."
          subtitle="Verified academic research, live business financial leadership, and recognized credentials."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {achievementsData.map((item, idx) => (
            <article
              key={item.id}
              data-gsap="reveal"
              className={`relative rounded-2xl p-6 sm:p-7 ${
                item.isEditablePlaceholder
                  ? 'border border-dashed border-white/15 bg-[#11141B]/50'
                  : 'card-surface'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="font-heading text-xs font-bold tracking-[0.2em] text-[#FF1744] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-white/25" aria-hidden="true" />
                  <span className="text-[11px] font-semibold tracking-wider text-[#007FFF] uppercase">
                    {item.category}
                  </span>
                </div>
                <span className="text-xs text-[#A0A6B2]">{item.timeframe}</span>
              </div>

              <h3 className="mt-3 font-heading text-xl font-bold text-white">{item.title}</h3>
              <p className="mt-1 text-xs font-medium text-[#A0A6B2]">{item.context}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#A0A6B2]">{item.description}</p>

              {item.highlightMetric && (
                <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#FF1744]/30 bg-[#FF1744]/[0.07] px-3 py-1.5 text-xs font-semibold text-white">
                  <Award className="h-3.5 w-3.5 text-[#FF4D6D]" aria-hidden="true" />
                  <span>{item.highlightMetric}</span>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
