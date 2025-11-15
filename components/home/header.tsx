"use client";

import { useRouter } from "next/navigation";

import Image from "next/image";

import { Button } from "@/components/common/Button";
export default function Header() {
  const router = useRouter();

  const handleLoginClick = () => {
    router.push("/login");
  };

  return (
    <header className="border-light-gray flex h-20 items-center justify-between border-b-2 px-[25px]">
      <div className="flex items-center">
        <Image
          src="/logo.png"
          alt="logo"
          width={63}
          height={40}
          className="mr-2.5"
        />
        <h1 className="text-light-blue text-[30px] font-bold">ChronoJS</h1>
      </div>
      <Button variant="login" onClick={handleLoginClick}>
        Log in
      </Button>
    </header>
  );
}
