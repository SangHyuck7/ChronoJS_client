import Image from "next/image";

export default function Login() {
  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('login-bg.png')" }}
    >
      <div className="flex">
        <Image
          src="/logo.png"
          alt="empty"
          width={70}
          height={45}
          className="mr-2"
        />
        <h1 className="text-light-blue text-[30px] font-bold">ChronoJS</h1>
      </div>
      <div className="border-light-blue mt-6 flex w-100 flex-col items-center rounded-2xl border-2 bg-white p-8">
        <h1 className="text-center text-[28px] leading-tight font-bold">
          Please complete the simple login process.
        </h1>
        <div className="border-light-blue mb-10 h-10 w-full border-b-2" />
        <button className="group border-light-blue hover:border-sky-blue mb-5 flex h-9 w-full items-center justify-center rounded-lg border-2 bg-white">
          <div className="relative mr-6 h-4.5 w-4.5">
            <Image
              src="/google-logo.png"
              alt="google-logo"
              fill
              className="object-contain"
            />
          </div>
          <span className="group-hover:text-light-blue text-[15px] font-bold">
            Continue with Google
          </span>
        </button>
      </div>
    </div>
  );
}
