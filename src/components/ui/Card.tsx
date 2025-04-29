"use client";

import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
}

const Card: React.FC<CardProps> = ({ children, className = "", size = "md" }) => {
  const heightClasses = {
    sm: "h-36 md:h-40 lg:w-48 md:w-36 w-28",
    md: "h-48 md:h-64 lg:w-48 md:w-36 w-28",
    lg: "h-72 md:h-96 lg:min-w-72 lg:max-w-72 md:min-w-48 md:max-w-48 min-w-36 max-w-36",
  };

  return (
    <div
      className={`bg-primary rounded-md md:rounded-lg ${heightClasses[size]} ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
