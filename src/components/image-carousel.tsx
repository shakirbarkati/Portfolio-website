"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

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
    const viewportCente¶»§q«^