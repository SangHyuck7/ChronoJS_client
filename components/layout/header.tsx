import Image from "next/image";

import { Button } from "@/components/common/Button";
export default function Header() {
  return (
    <header className="flex justify-between items-center h-[80px] border-b-2 border-light-gray px-[25px]">
      <div className="flex items-center">
        <Image
          src="/logo.png"
          alt="logo"
          width={63}
          height={40}
          className="mr-[10px]"
        />
        <h1 className="text-[30px] font-bold text-light-blue">ChronoJS</h1>
      </div>
      <Button disabled>Log in</Button>
    </header>
  );
}
