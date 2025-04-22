interface ButtonProps {
    label: string;
    onClick?: () => void;
    style: string;
    invert?: boolean;
}

import { useRef } from 'react';

const Button = ({ label, onClick, style, invert = false }: ButtonProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const buttonStyle = () => {
    const primary = invert ? 'bg-default text-primary hover:bg-default/90' : 'bg-primary hover:bg-primary/90';
    const outline = invert ? 'bg-primary text-white hover:bg-white hover:text-primary' : 'border-primary text-primary hover:border-primary hover:bg-primary/90 hover:text-white';

    if (style === "primary") return primary;
    if (style === "outline") return outline;
    return '';
  };

  return (
    <button
      ref={buttonRef}
      onClick={onClick}
      className={`btn rounded-md lg:min-w-48 lg:max-w-48 md:min-w-40 md:max-w-40 min-w-26 max-w-26 md:min-h-12 md:max-h-12 min-h-8 max-h-8 text-small md:text-body 
                  ${buttonStyle()} 
                  overflow-hidden text-ellipsis`}
    >
      {label}
    </button>
  );
};

export default Button;
