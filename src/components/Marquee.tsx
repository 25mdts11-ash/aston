interface MarqueeProps {
  items: string[];
  separator?: string;
}

export default function Marquee({ items, separator = '·' }: MarqueeProps) {
  // Duplicate so the animation can loop seamlessly
  const loop = [...items, ...items];

  return (
    <div className="relative w-full overflow-hidden border-y border-bg-line py-8">
      <div className="flex w-max animate-marquee whitespace-nowrap gap-12">
        {loop.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-12 font-display text-5xl md:text-7xl font-light tracking-tightest text-ink"
          >
            {item}
            <span className="text-accent text-3xl md:text-5xl translate-y-[-4px]">
              {separator}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
