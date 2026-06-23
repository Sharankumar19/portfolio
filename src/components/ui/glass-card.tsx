"use client";

import { forwardRef, ReactNode } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  glow?: "cyan" | "purple" | "green" | "none";
  hover?: boolean;
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, children, glow = "cyan", hover = true, ...props }, ref) => {
    const glowStyles = {
      cyan: "hover:shadow-[0_0_40px_rgba(0,245,255,0.15)]",
      purple: "hover:shadow-[0_0_40px_rgba(123,97,255,0.15)]",
      green: "hover:shadow-[0_0_40px_rgba(110,231,183,0.15)]",
      none: "",
    };

    return (
      <motion.div
        ref={ref}
        whileHover={hover ? { y: -5, scale: 1.02 } : undefined}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className={cn(
          "relative rounded-2xl",
          "bg-white/5 backdrop-blur-xl border border-white/10",
          "shadow-[0_8px_32px_rgba(0,0,0,0.3)]",
          "overflow-hidden",
          "transition-shadow duration-500",
          glow !== "none" && glowStyles[glow],
          className
        )}
        {...props}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] to-transparent pointer-events-none" />
        <div className="relative z-10">{children}</div>
      </motion.div>
    );
  }
);

GlassCard.displayName = "GlassCard";
