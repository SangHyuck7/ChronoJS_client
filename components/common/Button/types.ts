export interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "login";
  disabled?: boolean;
  isLoading?: boolean;
  onClick?: () => void;
}
