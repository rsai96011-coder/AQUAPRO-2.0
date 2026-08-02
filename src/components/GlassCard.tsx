import { type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  glow?: "cyan" | "purple" | "none";
  className?: string;
  hover?: boolean;
}

const glowMap = {
  cyan: "hover:shadow-neon",
  purple: "hover:shadow-neon-purple",
  none: "",
};

export default function GlassCard({
  children,
  glow = "cyan",
  className = "",
  hover = true,
  ...rest
}: GlassCardProps) {
  return (
    <motion.div
      className={`glass rounded-2xl ${hover ? `transition-shadow duration-500 ${glowMap[glow]}` : ""} ${className}`}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
