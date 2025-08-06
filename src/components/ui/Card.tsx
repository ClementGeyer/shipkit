import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  outline?: boolean;
}

const Card: React.FC<CardProps> = ({
  children,
  className = "",
  outline = false,
}) => {
  return (
    <div
      className={`${outline ? 'border border-black text-black' : 'bg-primary text-white'} rounded-custom h-auto min-w-72 max-w-72 shadow-xl ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
