import { type ReactNode } from "react";

interface ScrollPanelProps {
  children: ReactNode;
  className?: string;
  maxHeight?: number;
}

export default function ScrollPanel({ children, className = "", maxHeight = 400 }: ScrollPanelProps) {
  return (
    <div
      className={`scroll-neon overflow-y-auto pr-2 ${className}`}
      style={{ maxHeight }}
    >
      {children}
    </div>
  );
}
