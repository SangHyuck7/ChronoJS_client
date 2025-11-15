import { cva } from "class-variance-authority";

const button = cva(
  "flex cursor-pointer items-center justify-center font-bold transition",
  {
    variants: {
      variant: {
        primary:
          "bg-sky-blue border-light-blue hover:bg-light-blue disabled:bg-sky-blue-disabled disabled:border-light-blue-disabled h-[40px] w-[100px] rounded-lg border-[1.5px] text-[13px] hover:text-white disabled:cursor-not-allowed disabled:text-[#97a1a9]",
        login:
          "bg-light-black hover:bg-light-blue h-[40px] w-[150px] rounded-full text-[15px] text-white",
      },
      loading: {
        true: "pointer-events-none",
        false: "",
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
  isLoading,
}: {
  children: React.ReactNode;
  variant?: "primary" | "login";
  disabled?: boolean;
  isLoading?: boolean;
}) {
  return (
    <button
      className={button({ variant, loading: isLoading })}
      disabled={disabled}
    >
      {isLoading ? (
        <div className="border-light-blue h-5 w-5 animate-spin rounded-full border-2 border-t-transparent"></div>
      ) : (
        children
      )}
    </button>
  );
}
