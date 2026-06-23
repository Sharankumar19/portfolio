"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "gradient" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Badge({ children, variant = "default", size = "md", className }: BadgeProps) {
  const variants = {
    default: "bg-white/10 text-white border-white/20",
    gradient: "bg-gradient-to-r from-[#00F5FF]/20 to-[#7B61FF]/20 text-[#00F5FF] border-[#00F5FF]/30",
    outline: "bg-transparent border-[#00F5FF] text-[#00F5FF]",
  };

  const sizes = {
    sm: "px-2 py-1 text-xs rounded-md",
    md: "px-3 py-1.5 text-sm rounded-lg",
    lg: "px-4 py-2 text-base rounded-xl",
  };

  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      className={cn(
        "inline-flex items-center gap-1 font-medium border",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </motion.span>
  );
}
