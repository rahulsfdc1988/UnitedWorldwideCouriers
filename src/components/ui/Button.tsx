import Link from "next/link";
import { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
};

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-2xl px-6 py-3 text-sm md:text-base font-semibold transition duration-200";

  const variants = {
    primary:
      "bg-gradient-to-r from-[#1d57d7] via-[#2563eb] to-[#f59e0b] text-white shadow-[0_14px_30px_rgba(37,99,235,0.25)] hover:scale-[1.02]",
    secondary:
      "bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] text-slate-900 shadow-[0_10px_25px_rgba(251,191,36,0.35)] hover:scale-[1.02]",
    outline:
      "border border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white/20",
  };

  const styles = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return <button className={styles}>{children}</button>;
}