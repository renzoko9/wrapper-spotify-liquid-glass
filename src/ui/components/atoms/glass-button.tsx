import type { ButtonHTMLAttributes } from "react";

type GlassButtonVariant = "primary" | "ghost" | "icon";
type GlassButtonSize = "sm" | "md" | "lg";

interface GlassButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: GlassButtonVariant;
  size?: GlassButtonSize;
  active?: boolean;
}

const variantStyles: Record<GlassButtonVariant, string> = {
  primary:
    "bg-glass-highlight border border-glass-border hover:bg-glass-hover active:bg-glass-active",
  ghost:
    "bg-transparent hover:bg-glass-hover active:bg-glass-active border-none",
  icon: "bg-transparent hover:bg-glass-hover active:bg-glass-active border-none rounded-full",
};

const sizeStyles: Record<GlassButtonSize, string> = {
  sm: "p-1.5",
  md: "p-2.5",
  lg: "p-3.5",
};

export function GlassButton({
  variant = "ghost",
  size = "md",
  active = false,
  className = "",
  children,
  ...props
}: GlassButtonProps) {
  return (
    <button
      className={`
        flex items-center justify-center rounded-xl
        text-glass-text transition-all duration-200 ease-out
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${active ? "text-glass-accent" : ""}
        disabled:opacity-30 disabled:cursor-not-allowed
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}
