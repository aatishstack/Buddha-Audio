import * as React from "react";

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  action,
  className = "",
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center text-center p-8 sm:p-12 bg-parchment-subtle/50 rounded-2xl border border-dashed border-border-subtle ${className}`}
    >
      {icon && (
        <div className="w-12 h-12 rounded-full bg-saffron-light text-saffron flex items-center justify-center mb-4">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-serif font-medium text-charcoal mb-1">
        {title}
      </h3>
      {description && (
        <p className="text-sm text-charcoal-muted max-w-sm mb-6 leading-relaxed">
          {description}
        </p>
      )}
      {action && <div>{action}</div>}
    </div>
  );
};
