"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import IntroCard from "../IntroCard";
import type { slideCarouselProps } from "./types";

export default function SlideCarousel({
  items = [],
  title,
  emptyMessage,
}: slideCarouselProps) {
  const [index, setIndex] = useState(0);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [slideSize, setSlideSize] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);

  const maxIndex = Math.max(0, items.length - visibleCount);
  const canPrev = index > 0;
  const canNext = index < maxIndex;

  const handlePrev = () => setIndex((i) => Math.max(0, i - 1));
  const handleNext = () => setIndex((i) => Math.min(maxIndex, i + 1));

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      const viewport = viewportRef.current;

      if (!track || !viewport) return;

      const children = track.children;

      if (children.length === 0) return;

      const first = children[0].getBoundingClientRect();
      let size = first.width;

      if (children.length >= 2) {
        const second = children[1].getBoundingClientRect();
        size = Math.abs(second.left - first.left);
      }

      const vpWidth = viewport.getBoundingClientRect().width;
      const vCount = Math.max(1, Math.floor(vpWidth / size));

      setSlideSize(size);
      setVisibleCount(vCount);
      setIndex((i) => Math.min(i, Math.max(0, items.length - vCount)));
    };

    measure();
    window.addEventListener("resize", measure);

    return () => window.removeEventListener("resize", measure);
  }, [items.length]);

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-[1048px]">
        <div className="flex justify-between">
          <h1 className="text-[30px] font-bold">{title}</h1>
          <div className="flex gap-4">
            <button
              aria-label="Previous"
              onClick={handlePrev}
              disabled={!canPrev}
              className={`group ${canPrev ? "border-light-blue hover:border-sky-blue cursor-pointer" : "border-light-gray3 cursor-not-allowed"} flex h-10 w-10 items-center justify-center rounded-lg border-[1.5px] bg-white focus:outline-none`}
            >
              <div className="relative h-5 w-5">
                {canPrev ? (
                  <>
                    <Image
                      src="/left-blue-arrow.png"
                      alt="arrowLeft"
                      fill
                      className="object-contain opacity-100 group-hover:opacity-0"
                    />
                    <Image
                      src="/left-sky-blue-arrow.png"
                      alt="arrowLeftHover"
                      fill
                      className="object-contain opacity-0 group-hover:opacity-100"
                    />
                  </>
                ) : (
                  <Image
                    src="/left-light-gray-arrow.png"
                    alt="arrowLeftDisabled"
                    fill
                    className="object-contain"
                  />
                )}
              </div>
            </button>
            <button
              aria-label="Next"
              onClick={handleNext}
              disabled={!canNext}
              className={`group ${canNext ? "border-light-blue hover:border-sky-blue cursor-pointer" : "border-light-gray3 cursor-not-allowed"} flex h-10 w-10 items-center justify-center rounded-lg border-[1.5px] bg-white focus:outline-none`}
            >
              <div className="relative h-5 w-5">
                {canNext ? (
                  <>
                    <Image
                      src="/right-blue-arrow.png"
                      alt="arrowRight"
                      fill
                      className="object-contain opacity-100 group-hover:opacity-0"
                    />
                    <Image
                      src="/right-sky-blue-arrow.png"
                      alt="arrowRightHover"
                      fill
                      className="object-contain opacity-0 group-hover:opacity-100"
                    />
                  </>
                ) : (
                  <Image
                    src="/right-light-gray-arrow.png"
                    alt="arrowRightDisabled"
                    fill
                    className="object-contain"
                  />
                )}
              </div>
            </button>
          </div>
        </div>
        <div className="mt-2.5 flex justify-center">
          {!items || items.length === 0 ? (
            <div className="flex w-full flex-col items-center justify-center py-6">
              <Image
                src="/message.png"
                alt="empty"
                width={120}
                height={120}
                className="object-contain"
              />
              <p className="mt-4 text-center text-[25px] font-bold">
                {emptyMessage ?? "No items available."}
              </p>
            </div>
          ) : (
            <div ref={viewportRef} className="w-full overflow-hidden">
              <div
                ref={trackRef}
                className="flex items-center gap-10"
                style={{
                  transform: slideSize
                    ? `translateX(-${index * slideSize}px)`
                    : undefined,
                  transition: slideSize ? "transform 300ms ease" : undefined,
                }}
              >
                {items.map((item) => (
                  <div key={item.lessonId} className="inline-block">
                    <div className="border-light-blue hover:border-sky-blue relative h-78 w-65 overflow-hidden rounded-2xl border-[1.5px] bg-white">
                      <IntroCard {...item} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
