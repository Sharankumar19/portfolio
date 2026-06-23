"use client";

import { forwardRef, ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps {
  variant?: "primary" | "secondary" | "ghost" | "outline" | "glow";
  size?: "sm" | "md" | "lg";
  magnetic?: boolean;
  children?: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const baseStyles =
      "relative inline-flex items-center justify-center font-medium transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none overflow-hidden";

    const variants = {
      primary: "bg-gradient-to-r from-[#00F5FF] to-[#7B61FF] text-black hover:shadow-[0_0_30px_rgba(0,245,255,0.5)]",
      secondary: "bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20",
      ghost: "text-white hover:bg-white/10",
      outline: "border border-[#00F5FF] text-[#00F5FF] hover:bg-[#00F5FF]/10",
      glow: "bg-transparent text-white hover:text-[#00F5FF] shadow-[0_0_0_1px_#00F5FF] hover:shadow-[0_0_20px_#00F5FF]",
    };

    const sizes = {
      sm: "h-9 px-4 text-sm rounded-lg",
      md: "h-11 px-6 text-base rounded-xl",
      lg: "h-14 px-8 text-lg rounded-2xl",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-[#00F5FF] to-[#7B61FF] opacity-0"
          whileHover={{ opacity: 0.1 }}
          transition={{ duration: 0.3 }}
        />
      </motion.button>
    );
  }
);

Button.displayName = "Button";
