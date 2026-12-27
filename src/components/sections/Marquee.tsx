/** Decorative scrolling strip of words. Hidden from assistive tech. */
export function Marquee({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  const row = (
    <ul className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="font-display-tight px-6 text-3xl sm:px-10 sm:text-5xl">{item}</span>
          <span className="size-2.5 rotate-45 bg-accent-fg" />
        </li>
      ))}
    </ul>
  );
  return (
    <div aria-hidden="true" className="overflow-hidden bg-accent py-5 text-accent-fg sm:py-6">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row}
        {row}
      </div>
    </div>
  );
}
