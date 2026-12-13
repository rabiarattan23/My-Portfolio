import { motion } from 'motion/react';
import { visionPillarsData } from '../data/visionAndInterests';
import { SectionHeading } from '../components/SectionHeading';

export function Vision() {
  return (
    <section
      id="vision"
      className="relative border-t border-white/6 bg-[#08090C] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        data-gsap="parallax"
        data-speed="35"
        className="pointer-events-none absolute right-[-8%] bottom-10 h-72 w-72 rounded-full bg-[#007FFF]/[0.08] blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="09"
          eyebrow="Professional Vision"
          title="THE FUTURE I'M BUILDING."
          subtitle="A disciplined roadmap centered on analytical precision, strategic judgment, and long-term organizational impact."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {visionPillarsData.map((pillar) => {
            const isRed = pillar.accent === 'red';
            return (
              <motion.article
                key={pillar.number}
                data-gsap="reveal"
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                className="card-surface relative overflow-hidden rounded-2xl p-7 sm:p-8"
              >
                <div
                  aria-hidden="true"
                  className={`absolute top-0 right-0 left-0 h-[2px] ${
                    isRed
                      ? 'bg-gradient-to-r from-transparent via-[#FF1744] to-transparent'
                      : 'bg-gradient-to-r from-transparent via-[#007FFF] to-transparent'
                  }`}
                />

                <span
                  className={`font-display text-4xl font-extrabold tracking-tight tabular-nums ${
                    isRed ? 'text-[#FF4D6D]' : 'text-[#007FFF]'
                  }`}
                >
                  {pillar.number}
                </span>

                <h3 className="mt-5 font-heading text-xl font-bold tracking-tight text-white">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A0A6B2]">
                  {pillar.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
