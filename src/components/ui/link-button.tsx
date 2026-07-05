import Link from "next/link";
import { cn } from "@/lib/utils";

interface LinkButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "white";
  size?: "default" | "lg";
  className?: string;
}

const baseClasses =
  "inline-flex items-center justify-center rounded-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

const variantClasses = {
  primary:
    "bg-brand-800 text-white hover:bg-signature-800 hover:shadow-md",
  outline:
    "border-[1.5px] border-gray-400 text-black hover:border-brand-800 hover:bg-brand-50",
  white:
    "bg-white text-brand-800 hover:bg-gray-100 hover:shadow-md",
};

const sizeClasses = {
  default: "px-5 py-2.5 text-sm",
  lg: "px-8 py-3.5 text-base",
};

export default function LinkButton({
  href,
  children,
  variant = "primary",
  size = "default",
  className,
}: LinkButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {children}
    </Link>
  );
}
