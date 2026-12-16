import { HiOutlineChevronLeft, HiOutlineChevronRight } from "react-icons/hi2";

type Props = {
  onPrevious: () => void;
  onNext: () => void;
  controls: string;
};

const buttonClass =
  "flex size-12 items-center justify-center rounded-full border border-forest/25 text-forest transition-colors hover:bg-forest hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf motion-reduce:transition-none";

export default function CarouselControls({ onPrevious, onNext, controls }: Props) {
  return (
    <div className="flex items-center gap-2">
      <button type="button" onClick={onPrevious} aria-label="Previous slide" aria-controls={controls} className={buttonClass}>
        <HiOutlineChevronLeft aria-hidden className="size-5" />
      </button>
      <button type="button" onClick={onNext} aria-label="Next slide" aria-controls={controls} className={buttonClass}>
        <HiOutlineChevronRight aria-hidden className="size-5" />
      </button>
    </div>
  );
}
