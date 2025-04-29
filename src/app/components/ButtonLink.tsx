import Link from "next/link";
import { ReactNode } from "react";

type ButtonStyle = "primary" | "outline";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonLinkProps {
  label: ReactNode | string;
  href: string;
  style: ButtonStyle;
  size?: ButtonSize;
  invert?: boolean;
  className?: string;
}

const ButtonLink: React.FC<ButtonLinkProps> = ({ 
  label, 
  href, 
  style, 
  size = "md",
  invert = false,
  className = ''
}) => {
  const getButtonStyle = (): string => {
    const sizeClasses: Record<ButtonSize, string> = {
      lg: 'rounded-md lg:min-w-48 lg:max-w-48 md:min-w-40 md:max-w-40 min-w-26 max-w-26 md:min-h-12 md:max-h-12 min-h-8 max-h-8 text-small md:text-body',
      md: 'rounded-sm lg:min-w-28 lg:max-w-24 md:min-w-24 md:max-w-28 min-w-18 max-w-18 md:min-h-10 md:max-h-10 min-h-7 max-h-7 text-small',
      sm: 'rounded-sm min-w-22 max-w-22 min-h-7 max-h-7 text-extraSmall md:text-small'
    };

    const styleClasses: Record<ButtonStyle, string> = {
      primary: invert 
        ? 'bg-default text-primary hover:bg-default/90' 
        : 'bg-primary text-default hover:bg-primary/90',
      outline: invert 
        ? 'bg-transparent text-white hover:bg-white hover:text-primary' 
        : 'border-primary text-primary bg-transparent hover:border-primary hover:bg-primary/90 hover:text-white'
    };

    return `btn ${sizeClasses[size]} ${styleClasses[style]} ${className}`;
  };

  return (
    <Link
      href={href}
      className={getButtonStyle()}
      passHref
      legacyBehavior={false}
    >
      {label}
    </Link>
  );
};

export default ButtonLink;
