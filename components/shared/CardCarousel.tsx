"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CardCarouselProps {
  children: React.ReactNode;
  className?: string;
}

const SWIPE_THRESHOLD = 40; // minimum px for a horizontal swipe
const DIRECTION_LOCK_RATIO = 1.3; // horizontal must exceed vertical by this ratio

const CardCarousel: React.FC<CardCarouselProps> = ({
  children,
  className = "",
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Touch tracking refs (refs avoid stale closure issues)
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const directionLocked = useRef<"horizontal" | "vertical" | null>(null);

  const childrenArray = React.Children.toArray(children);
  const totalCards = childrenArray.length;

  const scrollToCard = useCallback(
    (index: number) => {
      if (scrollContainerRef.current && !isTransitioning) {
        setIsTransitioning(true);
        const container = scrollContainerRef.current;
        const cardWidth = container.offsetWidth;

        const isMedium = window.innerWidth >= 640;
        const scrollPosition = isMedium
          ? index * (cardWidth * 0.65)
          : index * cardWidth;

        container.scrollTo({
          left: scrollPosition,
          behavior: "smooth",
        });

        setCurrentIndex(index);

        setTimeout(() => {
          setIsTransitioning(false);
        }, 300);
      }
    },
    [isTransitioning],
  );

  const handlePrevious = () => {
    const newIndex = currentIndex > 0 ? currentIndex - 1 : totalCards - 1;
    scrollToCard(newIndex);
  };

  const handleNext = () => {
    const newIndex = currentIndex < totalCards - 1 ? currentIndex + 1 : 0;
    scrollToCard(newIndex);
  };

  // --- Touch handlers: detect intent before locking direction ---
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
    directionLocked.current = null; // reset on new touch
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!directionLocked.current) {
      const touch = e.touches[0];
      const dx = Math.abs(touch.clientX - touchStartX.current);
      const dy = Math.abs(touch.clientY - touchStartY.current);

      // Wait until there's enough movement to determine direction
      if (dx < 8 && dy < 8) return;

      if (dx > dy * DIRECTION_LOCK_RATIO) {
        // Predominantly horizontal → carousel swipe
        directionLocked.current = "horizontal";
      } else {
        // Predominantly vertical → page scroll (do nothing)
        directionLocked.current = "vertical";
      }
    }

    // Only if we locked horizontal do we prevent page scroll
    // (vertical is left entirely to the browser)
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (directionLocked.current !== "horizontal" || isTransitioning) return;

      const touch = e.changedTouches[0];
      const deltaX = touch.clientX - touchStartX.current;

      if (Math.abs(deltaX) >= SWIPE_THRESHOLD) {
        if (deltaX < 0) {
          // Swipe left → next
          const newIndex = currentIndex < totalCards - 1 ? currentIndex + 1 : 0;
          scrollToCard(newIndex);
        } else {
          // Swipe right → previous
          const newIndex = currentIndex > 0 ? currentIndex - 1 : totalCards - 1;
          scrollToCard(newIndex);
        }
      }

      directionLocked.current = null;
    },
    [currentIndex, totalCards, isTransitioning, scrollToCard],
  );

  // Reset scroll position on mount
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft = 0;
    }
  }, []);

  return (
    <div className={`relative w-full ${className}`}>
      {/* Navigation Buttons */}
      <div className="flex justify-center gap-2 mb-4">
        <button
          onClick={handlePrevious}
          disabled={isTransitioning}
          className="bg-lp-bg-card hover:bg-lp-bg-card-alt disabled:opacity-50 disabled:cursor-not-allowed border border-lp-border rounded-md p-2 transition-colors"
          aria-label="Previous card"
        >
          <ChevronLeft className="size-5 text-lp-text-heading" />
        </button>
        <button
          onClick={handleNext}
          disabled={isTransitioning}
          className="bg-lp-bg-card hover:bg-lp-bg-card-alt disabled:opacity-50 disabled:cursor-not-allowed border border-lp-border rounded-md p-2 transition-colors"
          aria-label="Next card"
        >
          <ChevronRight className="size-5 text-lp-text-heading" />
        </button>
      </div>

      {/* Carousel Container */}
      <div
        ref={scrollContainerRef}
        className="flex overflow-x-hidden scroll-smooth gap-4 sm:gap-5"
        style={{ scrollSnapType: "x mandatory" }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {childrenArray.map((child, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-full sm:w-[calc(100%-100px)]"
            style={{ scrollSnapAlign: "start" }}
          >
            {child}
          </div>
        ))}
      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center gap-2 mt-6">
        {childrenArray.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollToCard(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentIndex
                ? "bg-brand-gold-main w-8 h-2"
                : "bg-[rgba(255,255,255,0.3)] w-2 h-2 hover:bg-[rgba(255,255,255,0.5)]"
            }`}
            aria-label={`Go to card ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default CardCarousel;
