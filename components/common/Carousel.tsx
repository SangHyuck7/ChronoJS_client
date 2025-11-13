"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

import type { CarouselProps } from "./types";

export default function Carousel({
  firstGroupCount,
  images,
  title,
}: CarouselProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");

  const totalDots = Math.max(1, images.length - firstGroupCount + 1);

  const handleNext = () => {
    if (currentPage < totalDots - 1) {
      setDirection("next");
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 0) {
      setDirection("prev");
      setCurrentPage((prev) => prev - 1);
    }
  };

  const getVisibleImages = () => {
    const maxStart = Math.max(0, images.length - firstGroupCount);
    const start = Math.min(Math.max(0, currentPage), maxStart);
    return images.slice(start, start + firstGroupCount);
  };

  const visibleImages = useMemo(
    () => getVisibleImages(),
    [currentPage, images, firstGroupCount],
  );

  return (
    <div className="w-full">
      <div className="mx-auto w-max">
        <h1 className="text-[30px] font-bold">{title}</h1>
        <div className="mt-2.5 flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ x: direction === "next" ? 300 : -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: direction === "next" ? -300 : 300, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="flex items-center"
            >
              {visibleImages.map((src, idx) => (
                <div key={src} className="flex items-center">
                  <div className="border-light-blue relative h-80 w-70 overflow-hidden rounded-lg border-[1.5px] bg-white">
                    <Image
                      src={`/${src}`}
                      alt={`carousel-${idx}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  {idx !== visibleImages.length - 1 && (
                    <div className="relative mx-5 h-16 w-16">
                      <Image
                        src="/direction-arrow.png"
                        alt="arrow"
                        fill
                        className="object-contain"
                      />
                    </div>
                  )}
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-6 flex items-center justify-center">
          <div className="border-light-blue flex h-12.5 items-center justify-center rounded-full border-[1.5px] bg-white">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous"
              disabled={currentPage === 0}
              className={`relative mr-10 ml-1.5 h-10 w-10 focus:outline-none ${
                currentPage === 0
                  ? "cursor-not-allowed opacity-40"
                  : "cursor-pointer hover:shadow"
              }`}
            >
              <Image
                src="/arrow-left.png"
                alt="arrowLeft"
                fill
                className="object-contain"
              />
            </button>
            <div className="flex items-center justify-center gap-4">
              {Array.from({ length: totalDots }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrentPage(i)}
                  className={`transition-colors duration-150 ${
                    i === 0
                      ? "h-3.5 w-10 rounded-full"
                      : "h-3.5 w-3.5 rounded-full"
                  } ${currentPage === i ? "bg-light-blue" : "bg-light-gray2"}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next"
              disabled={currentPage === totalDots - 1}
              className={`relative mr-1.5 ml-10 h-10 w-10 focus:outline-none ${
                currentPage === totalDots - 1
                  ? "cursor-not-allowed opacity-40"
                  : "cursor-pointer hover:shadow"
              }`}
            >
              <Image
                src="/arrow-right.png"
                alt="arrowRight"
                fill
                className="object-contain"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
