import { motion } from 'motion/react';
import { financeInterestsData } from '../data/visionAndInterests';
import { SectionHeading } from '../components/SectionHeading';

function SparklineGraphic({ points }: { points: number[] }) {
  const width = 120;
  const height = 34;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;

  const coords = points
    .map((val, idx) => {
      const x = (idx / (points.length - 1)) * (width - 8) + 4;
      const y = height - 6 - ((val - min) / range) * (height - 12);
      return `${x},${y}`;
    })
    .join(' ');

  const lastParts = coords.split(' ').pop()?.split(',') ?? ['116', '8'];

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      aria-hidden="true"
      className="opacity-75 transition-opacity group-hover:opacity-100"
    >
      <polyline
        fill="none"
        stroke="#007FFF"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={coords}
      />
      <circle cx={lastParts[0]} cy={lastParts[1]} r="2.5" fill="#FF1744" />
    </svg>
  );
}

export function FinanceInterests() {
  return (
    <section
      id="interests"
      className="relative border-t border-white/6 bg-[#08090C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="08"
          eyebrow="Finance & Banking Interests"
          title="EXPLORING THE WORLD OF FINANCE."
          subtitle="Core areas of financial inquiry and ongoing academic exploration across banking, markets, valuation, and strategy."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {financeInterestsData.map((interest) => (
            <motion.div
              key={interest.id}
              data-gsap="reveal"
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              className="card-surface group flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold tracking-[0.18em] text-[#007FFF] uppercase">
                    {interest.tag}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF1744]/80" aria-hidden="true" />
                </div>

                <h3 className="mt-3 font-heading text-base font-bold leading-snug text-white">
                  {interest.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A0A6B2]">
                  {interest.description}
                </p>
              </div>

              <div className="mt-5 border-t border-white/6 pt-3">
                <SparklineGraphic points={interest.sparkline} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
