interface ButtonProps {
    label: string;
    onClick?: () => void;
    style: string;
    invert?: boolean;
}

import { useState, useEffect, useRef } from 'react';

const Button = ({ label, onClick, style, invert = false }: ButtonProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [fontSize, setFontSize] = useState('1rem');

  const buttonStyle = () => {
    const primary = invert ? 'bg-default text-primary hover:bg-default/90' : 'bg-primary text-default hover:bg-primary/90';
    const outline = invert ? 'bg-primary text-white hover:bg-white hover:text-primary' : 'border-primary text-primary hover:border-primary hover:bg-primary/90 hover:text-white';

    if (style === "primary") return primary;
    if (style === "outline") return outline;
    return '';
  };

  useEffect(() => {
    const adjustFontSize = () => {
      if (buttonRef.current) {
        const buttonWidth = buttonRef.current.offsetWidth;
        const textWidth = buttonRef.current.scrollWidth;

        if (textWidth > buttonWidth) {
          setFontSize('0.8rem');
        } else {
          setFontSize('1rem');
        }
      }
    };

    adjustFontSize();
    window.addEventListener('resize', adjustFontSize);

    return () => {
      window.removeEventListener('resize', adjustFontSize);
    };
  }, [label]);

  return (
    <button
      ref={buttonRef}
      onClick={onClick}
      className={`btn rounded-md md:min-w-48 md:max-w-48 md:min-h-12 md:max-h-12 min-w-24 max-w-24 min-h-8 max-h-8 
                  ${buttonStyle()} 
                  overflow-hidden text-ellipsis`}
      style={{ fontSize }}
    >
      {label}
    </button>
  );
};

export default Button;
