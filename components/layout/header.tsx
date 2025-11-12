import Image from "next/image";
export default function Header() {
  return (
    <header className="flex justify-between items-center h-[80px] border-b-2 border-light-gray px-[25px]">
      <Image src="/logo.png" alt="logo" width={63} height={40} />
    </header>
  );
}
