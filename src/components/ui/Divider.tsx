import * as React from "react";

export interface DividerProps {
  className?: string;
  orientation?: "horizontal" | "vertical";
}

export const Divider: React.FC<DividerProps> = ({
  className = "",
  orientation = "horizontal",
}) => {
  if (orientation === "vertical") {
    return (
      <div className={`w-[1px] bg-border-subtle self-stretch ${className}`} />
    );
  }

  return (
    <hr
      className={`border-0 border-b border-border-subtle w-full my-4 ${className}`}
    />
  );
};
