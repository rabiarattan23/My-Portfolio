import { motion } from 'motion/react';
import { BarChart2, Briefcase, Landmark, Sparkles } from 'lucide-react';
import { skillCategories } from '../data/skills';
import { SectionHeading } from '../components/SectionHeading';

const categoryIcons: Record<string, typeof Landmark> = {
  'finance-banking': Landmark,
  'analytical-technical': BarChart2,
  management: Briefcase,
  professional: Sparkles,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="relative border-t border-white/6 bg-[#08090C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Skills & Expertise"
          title="SKILLS THAT DRIVE VALUE."
          subtitle="A balanced foundation across corporate finance, banking fundamentals, statistical modeling, and operational business execution."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((category, idx) => {
            const Icon = categoryIcons[category.id] ?? Sparkles;
            const isRed = category.accent === 'red';

            return (
              <motion.div
                key={category.id}
                data-gsap="reveal"
                whileHover={{ y: -3 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                className="card-surface flex flex-col justify-between rounded-2xl p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 border-b border-white/8 pb-5">
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                          isRed
                            ? 'border-[#FF1744]/35 bg-[#FF1744]/10 text-[#FF4D6D]'
                            : 'border-[#007FFF]/35 bg-[#007FFF]/12 text-[#38A3FF]'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="font-heading text-[10px] font-bold tracking-[0.22em] text-[#A0A6B2] tabular-nums">
                          CATEGORY 0{idx + 1}
                        </span>
                        <h3 className="font-heading text-lg font-bold tracking-tight text-white sm:text-xl">
                          {category.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-[#A0A6B2] sm:text-sm">
                    {category.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/10 bg-[#08090C]/90 px-3 py-1.5 text-xs font-medium text-white/90 transition-colors hover:border-[#007FFF]/50 hover:text-white"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
