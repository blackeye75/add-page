import React, { useRef, useEffect } from "react";

/**
 * Carousel
 * - children: one or many Card components
 * - visibleCount: how many cards roughly visible on large screens (used for scrolling amount)
 */
const Carousel = ({ children, visibleCount = 3, autoplay = false, autoplayDelay = 4000 }) => {
  const scrollerRef = useRef(null);
  const autoplayRef = useRef(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    // Keyboard support
    const onKey = (e) => {
      if (e.key === "ArrowRight") scrollNext();
      if (e.key === "ArrowLeft") scrollPrev();
    };
    window.addEventListener("keydown", onKey);

    // Optional autoplay
    if (autoplay) {
      autoplayRef.current = setInterval(() => {
        const reachedEnd = scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth - 10;
        if (reachedEnd) {
          // go to start
          scroller.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          scrollNext();
        }
      }, autoplayDelay);
    }

    return () => {
      window.removeEventListener("keydown", onKey);
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoplay, autoplayDelay, visibleCount]);

  const getScrollAmount = () => {
    const scroller = scrollerRef.current;
    if (!scroller) return 300;
    // scroll by roughly visibleCount cards width
    const cardWidth = scroller.querySelector("[data-carousel-card]")?.clientWidth ?? scroller.clientWidth / visibleCount;
    return cardWidth + parseFloat(getComputedStyle(scroller).gap || 16);
  };

  const scrollNext = () => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    scroller.scrollBy({ left: getScrollAmount(), behavior: "smooth" });
  };

  const scrollPrev = () => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    scroller.scrollBy({ left: -getScrollAmount(), behavior: "smooth" });
  };

  return (
    <div className="relative w-full">
      {/* Prev button */}
      <button
        aria-label="Previous"
        onClick={scrollPrev}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/90 shadow-md hover:bg-white focus:outline-none"
        style={{ marginLeft: 8 }}
      >
        ◀
      </button>

      {/* Scroller */}
      <div
        ref={scrollerRef}
        className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory px-6 py-6 no-scrollbar"
        // hide default scrollbar via CSS; add utility .no-scrollbar in your global css if needed
      >
        {React.Children.map(children, (child, i) =>
          React.cloneElement(child, { "data-carousel-card": true })
        )}
      </div>

      {/* Next button */}
      <button
        aria-label="Next"
        onClick={scrollNext}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/90 shadow-md hover:bg-white focus:outline-none"
        style={{ marginRight: 8 }}
      >
        ▶
      </button>
    </div>
  );
};

export default Carousel;
