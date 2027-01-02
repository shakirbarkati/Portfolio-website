"use client";

import Image from "next/image";\nimport { useCallback, useEffect, useRef, useState } from "react";

type ImageCarouselProps = {
  images: string[];
  alt: string;
  className?: string;
  autoPlay?: boolean;
  intervalMs?: number;
};

export function ImageCarousel(props: ImageCarouselProps) {
  return <ImageCarouselContent key={JSON.stringify(props.images)} {...props} />;
}

function ImageCarouselContent({
  images,
  alt,
  className = "",
  autoPlay = true,
  intervalMs = 4000,
}: ImageCarouselProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);
  const imageCount = images.length;
  const hasMultipleImages = imageCount > 1;

  const goTo = useCallback((index: number) => {
    if (!hasMultipleImages) return;
    const nextIndex = (index + imageCount) % imageCount;
    const viewport = viewportRef.current;
    const slide = viewport?.children[nextIndex] as HTMLElement | undefined;
    setCurrentIndex(nextIndex);
    if (viewport && slide) viewport.scrollTo({ left: slide.offsetLeft, behavior: "smooth" });
  }, [hasMultipleImages, imageCount]);

  const syncCurrentIndex = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport || !hasMultipleImages) return;
    const slides = Array.from(viewport.children) as HTMLElement[];
    const viewportCenter = viewport.scrollLeft + viewport.clientWidth / 2;
    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;
    slides.forEach((slide, index) => {
      const distance = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - viewportCenter);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });
    setCurrentIndex(nearestIndex);
  }, [hasMultipleImages]);

  useEffect(() => {
    if (!autoPlay || !hasMultipleImages || isInteracting) return;
    intervalRef.current = setInterval(() => {
      setCurrentIndex((index) => {
        const nextIndex = (index + 1) % imageCount;
        const viewport = viewportRef.current;
        const slide = viewport?.children[nextIndex] as HTMLElement | undefined;
        if (viewport && slide) viewport.scrollTo({ left: slide.offsetLeft, behavior: "smooth" });
        return nextIndex;
      });
    }, intervalMs);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
  }, [autoPlay, hasMultipleImages, imageCount, intervalMs, isInteracting, currentIndex]);

  if (imageCount === 0) return null;

  return (
    <div
      className={"image-carousel " + (hasMultipleImages ? "image-carousel-multiple " : "image-carousel-single ") + className}
      onPointerDown={() => setIsInteracting(true)}
      onPointerUp={() => setIsInteracting(false)}
      onPointerCancel={() => setIsInteracting(false)}
      onMouseLeave={() => setIsInteracting(false)}
      onKeyDown={() => setIsInteracting(true)}
      onKeyUp={() => setIsInteracting(false)}
    >
      <div className="image-carousel-viewport" ref={viewportRef} onScroll={syncCurrentIndex} aria-live="off">
        {images.map((image, index) => (
          <div className="image-carousel-slide" key={image + index}>
            <Image
              className={index === currentIndex ? "image-carousel-image is-active" : "image-carousel-image"}
              src={image}
              alt={alt + " — image " + (index + 1)}
              width={1200}
              height={800}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        ))}
      </div>
      {hasMultipleImages && (
        <>
          <button className="image-carousel-control image-carousel-previous" type="button" onClick={() => goTo(currentIndex - 1)} aria-label="Previous image">‹</button>
          <button className="image-carousel-control image-carousel-next" type="button" onClick={() => goTo(currentIndex + 1)} aria-label="Next image">›</button>
          <span className="image-carousel-counter" aria-live="polite">{currentIndex + 1} / {imageCount}</span>
        </>
      )}
    </div>
  );
}
