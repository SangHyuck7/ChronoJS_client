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
