type Props = {
  titles: string[];
  current: number;
  onSelect: (index: number) => void;
};

export default function SlideIndicators({ titles, current, onSelect }: Props) {
  return (
    <div role="group" aria-label="Choose a slide" className="flex items-center">
      {titles.map((title, i) => {
        const active = i === current;
        return (
          <button
            key={title}
            type="button"
            onClick={() => onSelect(i)}
            aria-label={`Go to slide ${i + 1}: ${title}`}
            aria-current={active ? "true" : undefined}
            className="group flex h-11 items-center rounded-full px-1 focus-visible:outline-2 focus-visible:outline-leaf"
          >
            {/* The active slide is shown by a longer, darker bar, not by colour alone */}
            <span
              aria-hidden
              className={`block h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                active ? "w-9 bg-forest" : "w-4 bg-forest/25 group-hover:bg-forest/50"
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}
