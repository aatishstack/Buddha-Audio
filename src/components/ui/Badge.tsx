import * as React from "react";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "saffron" | "neutral" | "outline";
  size?: "sm" | "md";
}

export const Badge: React.FC<BadgeProps> = ({
  className = "",
  variant = "saffron",
  size = "md",
  children,
  ...props
}) => {
  const variantStyles = {
    saffron:
      "bg-saffron-light text-saffron-dark font-medium border border-amber-200/50",
    neutral:
      "bg-stone-200/60 text-charcoal-muted font-medium border border-border-subtle",
    outline:
      "bg-transparent text-charcoal-muted border border-border-subtle font-normal",
  };

  const sizeStyles = {
    sm: "px-2 py-0.5 text-[11px] rounded-md",
    md: "px-2.5 py-1 text-xs rounded-lg",
  };

  return (
    <span
      className={`inline-flex items-center justify-center tracking-wide leading-none select-none ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};
