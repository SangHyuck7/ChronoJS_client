import Image from "next/image";

import type { IntroCardProps } from "./types";
import { STATUS_CLASSES } from "./constants";
export default function IntroCard(props: IntroCardProps) {
  if (props.ready) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center">
        <div className="relative mb-5 h-32 w-32">
          <Image
            src="/preparation.png"
            alt="preparation"
            fill
            className="object-contain"
          />
        </div>
        <p className="text-[15px] font-bold">This feature is coming soon</p>
      </div>
    );
  }

  const { image, status, title, chapterCount, startCount } = props;

  return (
    <div className="flex h-full flex-col justify-between p-2.5">
      <div>
        <div className="flex justify-center">
          <Image
            src={`/${image}`}
            alt="preparation"
            width={235}
            height={130}
            className="rounded-lg"
          />
        </div>
        <div
          className={`${STATUS_CLASSES[status]} mt-3 flex h-5 w-24 justify-center rounded-full`}
        >
          <p className="text-[12px] font-bold text-white">{status}</p>
        </div>
        <div className="mt-3">
          <h2 className="text-[18px] font-bold wrap-break-word whitespace-normal">
            {title}
          </h2>
        </div>
      </div>
      <div className="mt-8 flex justify-between">
        <div className="flex items-center">
          <Image
            src="/steps.png"
            width={25}
            height={25}
            alt="steps"
            className="mr-1"
          />
          <p className="text-light-blue text-[12px] font-bold">{`${chapterCount} Chapter`}</p>
        </div>
        <div className="flex items-center">
          <Image
            src="/sport.png"
            width={25}
            height={25}
            alt="Started"
            className="mr-1"
          />
          <p className="text-light-blue text-[12px] font-bold">{`${startCount} Started`}</p>
        </div>
      </div>
    </div>
  );
}
