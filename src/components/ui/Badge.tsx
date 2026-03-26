import { ReactNode } from "react";

export default function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex rounded-full border border-blue-100 bg-gradient-to-r from-blue-50 to-orange-50 px-4 py-2 text-xs md:text-sm font-semibold text-[#1d57d7]">
      {children}
    </span>
  );
}