export interface carouselProps {
  firstGroupCount: number;
  images: readonly string[];
  title?: string;
}

export type carouselItem =
  | {
      ready: true;
      lessonId: number;
    }
  | {
      ready?: false;
      image: string;
      status: "Not Started" | "In Progress" | "Completed";
      title: string;
      chapterCount: number;
      startCount: number;
      lessonId: number;
    };

export interface slideCarouselProps {
  items?: carouselItem[];
  title?: string;
  emptyMessage?: string;
}

export type IntroCardProps =
  | { ready: true }
  | {
      ready?: false;
      image: string;
      status: "Not Started" | "In Progress" | "Completed";
      title: string;
      chapterCount: number;
      startCount: number;
    };
