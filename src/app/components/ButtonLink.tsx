import Link from "next/link";
import { ReactNode } from "react";

type ButtonStyle = "primary" | "outline";

interface ButtonLinkProps {
  label: ReactNode | string;
  href: string;
  style: ButtonStyle;
  invert?: boolean;
  className?: string;
}

const ButtonLink: React.FC<ButtonLinkProps> = ({ 
  label, 
  href, 
  style, 
  invert = false,
  className = ''
}) => {
  const getButtonStyle = (): string => {
    const baseClasses = 'btn rounded-md lg:min-w-48 lg:max-w-48 md:min-w-40 md:max-w-40 min-w-26 max-w-26 md:min-h-12 md:max-h-12 min-h-8 max-h-8 text-small md:text-body';

    const styles: Record<ButtonStyle, string> = {
      primary: invert 
        ? 'bg-default text-primary hover:bg-default/90' 
        : 'bg-primary text-default hover:bg-primary/90',
      outline: invert 
        ? 'bg-transparent text-white hover:bg-white hover:text-primary' 
        : 'border-primary text-primary bg-transparent hover:border-primary hover:bg-primary/90 hover:text-white'
    };

    return `${baseClasses} ${styles[style]} ${className}`;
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
