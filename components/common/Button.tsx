import { cva } from "class-variance-authority";

const button = cva(
  "flex items-center justify-center font-bold transition cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "w-[100px] h-[40px] text-[13px] bg-sky-blue border-light-blue border-[1.5px] rounded-lg hover:bg-light-blue hover:text-white disabled:bg-sky-blue-disabled disabled:border-light-blue-disabled disabled:text-[#97a1a9] disabled:cursor-not-allowed",
        login:
          "w-[150px] h-[40px] bg-light-black rounded-full text-[15px] text-white hover:bg-light-blue",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

export function Button({
  children,
  variant,
  disabled,
}: {
  children: React.ReactNode;
  variant?: "primary" | "login";
  disabled?: boolean;
}) {
  return (
    <button className={button({ variant })} disabled={disabled}>
      {children}
    </button>
  );
}
