import { useRef, MouseEvent } from 'react';

type ButtonStyle = "primary" | "outline";

interface ButtonProps {
  label: string;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  style: ButtonStyle;
  invert?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  label, 
  onClick, 
  style, 
  invert = false 
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const buttonStyle = (): string => {
    const baseClasses = 'rounded-md lg:min-w-48 lg:max-w-48 md:min-w-40 md:max-w-40 min-w-26 max-w-26 md:min-h-12 md:max-h-12 min-h-8 max-h-8 text-small md:text-body overflow-hidden text-ellipsis';

    const styles = {
      primary: invert 
        ? 'bg-default text-primary hover:bg-default/90' 
        : 'bg-primary hover:bg-primary/90',
      outline: invert 
        ? 'bg-primary text-white hover:bg-white hover:text-primary' 
        : 'border-primary text-primary hover:border-primary hover:bg-primary/90 hover:text-white'
    };

    return `${baseClasses} ${styles[style]}`;
  };

  return (
    <button
      ref={buttonRef}
      onClick={onClick}
      className={buttonStyle()}
      type="button"
    >
      {label}
    </button>
  );
};

export default Button;
