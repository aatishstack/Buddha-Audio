import * as React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "flat" | "interactive";
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className = "", variant = "default", children, ...props }, ref) => {
    const variantStyles = {
      default: "bg-parchment-subtle border border-border-subtle shadow-xs",
      flat: "bg-parchment-subtle/60 border border-transparent",
      interactive:
        "bg-parchment-subtle border border-border-subtle shadow-xs hover:shadow-md hover:border-amber-700/30 transition-all cursor-pointer active:scale-[0.99]",
    };

    return (
      <div
        ref={ref}
        className={`rounded-2xl p-4 sm:p-5 ${variantStyles[variant]} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  },
);

Card.displayName = "Card";
