import { GraduationCap, MapPin } from 'lucide-react';
import { educationEntries } from '../data/education';
import { SectionHeading } from '../components/SectionHeading';

export function Education() {
  return (
    <section
      id="education"
      className="relative border-t border-white/6 bg-[#08090C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Education · Academic Journey"
          title="THE FOUNDATION OF MY FUTURE."
          subtitle="Structured academic progression in commerce, taxation, corporate finance, and banking."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Timeline Base Track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-[2px] bg-white/10 sm:left-3.5"
          />
          {/* Animated Cerulean Beam */}
          <div
            aria-hidden="true"
            data-gsap="timeline-beam"
            className="absolute top-2 bottom-2 left-2 w-[2px] bg-gradient-to-b from-[#007FFF] via-[#38A3FF] to-[#FF1744] sm:left-3.5"
          />

          <div className="space-y-8">
            {educationEntries.map((entry) => (
              <article
                key={entry.id}
                data-gsap="reveal"
                className="card-surface relative rounded-2xl p-6 sm:p-8"
              >
                {/* Timeline Node Dot */}
                <span
                  aria-hidden="true"
                  className={`absolute top-8 -left-[22px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 sm:-left-[34px] ${
                    entry.isCurrent
                      ? 'border-[#007FFF] bg-[#08090C] shadow-[0_0_14px_rgba(0,127,255,0.9)]'
                      : 'border-white/40 bg-[#08090C]'
                  }`}
                >
                  {entry.isCurrent && <span className="h-1.5 w-1.5 rounded-full bg-[#FF1744]" />}
                </span>

                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/8 pb-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-[11px] font-semibold tracking-wider uppercase ${
                          entry.status === 'Currently Pursuing'
                            ? 'border-[#007FFF]/50 bg-[#007FFF]/15 text-[#66B2FF]'
                            : 'border-white/12 bg-white/5 text-[#A0A6B2]'
                        }`}
                      >
                        <GraduationCap className="h-3 w-3" aria-hidden="true" />
                        {entry.status}
                      </span>
                      <span className="font-heading text-xs font-semibold text-white/80 tabular-nums">
                        {entry.period}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-heading text-xl font-bold text-white sm:text-2xl">
                      {entry.degree}
                    </h3>
                    <p className="mt-1 font-manrope text-sm font-semibold text-[#007FFF]">
                      {entry.institution}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-2 sm:items-end">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#A0A6B2]">
                      <MapPin className="h-3.5 w-3.5 text-[#007FFF]" aria-hidden="true" />
                      {entry.location}
                    </span>
                    {entry.scoreOrGrade && (
                      <span className="rounded-lg border border-white/10 bg-[#08090C] px-3 py-1 font-heading text-xs font-semibold text-white tabular-nums">
                        {entry.scoreOrGrade}
                      </span>
                    )}
                  </div>
                </div>

                {(entry.specialization ||
                  entry.coursework.length > 0 ||
                  entry.achievements.length > 0 ||
                  entry.additionalQualificationNote) && (
                  <div className="mt-5 grid gap-5 md:grid-cols-2">
                    {/* Specialization & Coursework */}
                    {(entry.specialization || entry.coursework.length > 0) && (
                      <div className="space-y-3">
                        {entry.specialization && (
                          <p className="text-xs text-[#A0A6B2]">
                            <span className="font-semibold text-white">Specialization:</span>{' '}
                            {entry.specialization}
                          </p>
                        )}

                        {entry.coursework.length > 0 && (
                          <div>
                            <p className="mb-2 font-heading text-[11px] font-semibold tracking-[0.16em] text-[#A0A6B2] uppercase">
                              Relevant Coursework
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {entry.coursework.map((course) => (
                                <span
                                  key={course}
                                  className="rounded-md border border-white/8 bg-[#08090C]/80 px-2.5 py-1 text-[11px] text-[#A0A6B2]"
                                >
                                  {course}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Academic Highlights */}
                    {(entry.achievements.length > 0 || entry.additionalQualificationNote) && (
                      <div className="space-y-2.5">
                        <p className="font-heading text-[11px] font-semibold tracking-[0.16em] text-[#A0A6B2] uppercase">
                          Academic Highlights &amp; Additional Qualifications
                        </p>
                        {entry.achievements.length > 0 && (
                          <ul className="space-y-1.5 text-xs leading-relaxed text-[#A0A6B2]">
                            {entry.achievements.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#007FFF]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        {entry.additionalQualificationNote && (
                          <p className="text-xs text-white/85">
                            {entry.additionalQualificationNote}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
