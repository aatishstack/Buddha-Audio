import * as React from "react";

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  "aria-label": string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      className = "",
      variant = "ghost",
      size = "md",
      isLoading = false,
      children,
      disabled,
      "aria-label": ariaLabel,
      type = "button",
      ...props
    },
    ref,
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none select-none cursor-pointer active:scale-95";

    const variantStyles = {
      primary: "bg-saffron text-white hover:bg-amber-700 shadow-sm",
      secondary:
        "bg-parchment-subtle text-charcoal hover:bg-stone-200/60 border border-border-subtle",
      outline:
        "border border-border-subtle bg-transparent text-charcoal hover:bg-parchment-subtle",
      ghost:
        "bg-transparent text-charcoal-muted hover:text-charcoal hover:bg-stone-200/40",
    };

    const sizeStyles = {
      sm: "w-9 h-9 text-sm min-w-[36px] min-h-[36px]",
      md: "w-11 h-11 text-base min-w-[44px] min-h-[44px]",
      lg: "w-13 h-13 text-lg min-w-[52px] min-h-[52px]",
    };

    return (
      <button
        ref={ref}
        type={type}
        aria-label={ariaLabel}
        disabled={disabled || isLoading}
        className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
        {...props}
      >
        {isLoading ? (
          <span className="animate-spin rounded-full h-4 w-4 border-2 border-current border-t-transparent" />
        ) : (
          children
        )}
      </button>
    );
  },
);

IconButton.displayName = "IconButton";
