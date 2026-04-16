import type { HTMLAttributes } from "react";

interface GlassContainerProps extends HTMLAttributes<HTMLDivElement> {
  rounded?: "md" | "lg" | "xl" | "2xl" | "3xl";
}

const roundedStyles = {
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  "2xl": "rounded-2xl",
  "3xl": "rounded-3xl",
};

export function GlassContainer({
  rounded = "3xl",
  className = "",
  children,
  ...props
}: GlassContainerProps) {
  return (
    <div
      className={`glass-surface relative ${roundedStyles[rounded]} ${className}`}
      {...props}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}
