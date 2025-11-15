import Carousel from "@/components/common/Carousel";
import SlideCarousel from "@/components/common/SlideCarousel";
import Header from "@/components/home/header";

import type { carouselItem } from "@/components/common/SlideCarousel/types";

export default function Home() {
  const slideCarouselData: carouselItem[] = [
    {
      ready: false,
      image: "asynchronous-bg.png",
      title: "asynchronous",
      status: "Completed",
      chapterCount: 3,
      startCount: 212,
      lessonId: 1,
    },
    {
      ready: true,
      lessonId: 2,
    },
    {
      ready: true,
      lessonId: 3,
    },
    {
      ready: true,
      lessonId: 4,
    },
    {
      ready: true,
      lessonId: 5,
    },
    {
      ready: true,
      lessonId: 6,
    },
    {
      ready: true,
      lessonId: 7,
    },
    {
      ready: true,
      lessonId: 8,
    },
    {
      ready: true,
      lessonId: 9,
    },
  ];
  return (
    <>
      <Header />
      <main className="bg-gray min-h-[calc(100vh-80px)]">
        <div className="w-full px-[10%] pt-5">
          <Carousel
            title="How to Use"
            firstGroupCount={3}
            images={[
              "arrow-left.png",
              "arrow-right.png",
              "direction-arrow.png",
              "logo.png",
            ]}
          />
        </div>
        <div className="w-full px-[10%] pt-20">
          <SlideCarousel items={slideCarouselData} title="ChronoJS List" />
        </div>
        <div className="w-full px-[10%] pt-20">
          <SlideCarousel
            title="In Progress List"
            emptyMessage="Nothing in progress"
          />
        </div>
        <div className="w-full px-[10%] pt-20">
          <SlideCarousel
            title="Complete List"
            emptyMessage="Nothing completed yet"
          />
        </div>
      </main>
    </>
  );
}
