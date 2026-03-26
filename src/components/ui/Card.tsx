import { ReactNode } from "react";

export default function Card({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-[28px] border border-white/70 bg-white/85 p-6 shadow-[0_18px_45px_rgba(29,87,215,0.10)] backdrop-blur transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(29,87,215,0.14)]">
      {children}
    </div>
  );
}