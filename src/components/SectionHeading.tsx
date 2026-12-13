interface SectionHeadingProps {
  index?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
  align = 'left',
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div
      data-gsap="reveal"
      className={`mb-12 md:mb-16 ${isCentered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}
    >
      <div
        className={`mb-4 flex items-center gap-3 ${
          isCentered ? 'justify-center' : 'justify-start'
        }`}
      >
        {index && (
          <span className="font-heading text-xs font-semibold tracking-[0.2em] text-[#FF1744] tabular-nums">
            {index}
          </span>
        )}
        <span className="h-[1px] w-7 bg-[#007FFF]" aria-hidden="true" />
        <span className="font-heading text-xs font-semibold tracking-[0.22em] text-[#007FFF] uppercase">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-[#A0A6B2] sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
