import Image from "next/image";

import { Button } from "@/components/common/Button";
export default function Header() {
  return (
    <header className="border-light-gray flex h-[80px] items-center justify-between border-b-2 px-[25px]">
      <div className="flex items-center">
        <Image
          src="/logo.png"
          alt="logo"
          width={63}
          height={40}
          className="mr-[10px]"
        />
        <h1 className="text-light-blue text-[30px] font-bold">ChronoJS</h1>
      </div>
      <Button isLoading={true}>Log in</Button>
    </header>
  );
}
