import Link from "next/link";
import { ButtonLinkProps, ButtonSize, ButtonStyle } from "@/types";

const ButtonLink: React.FC<ButtonLinkProps> = ({
  label,
  href,
  onClick,
  style,
  size = "lg",
  invert = false,
  className = "",
}) => {
  const getButtonStyle = (): string => {
    const sizeClasses: Record<ButtonSize, string> = {
      lg: "lg:min-w-48 lg:max-w-48 md:min-w-28 md:max-w-28 min-w-22 max-w-22 lg:min-h-12 lg:max-h-12 md:min-h-10 md:max-h-10 min-h-7 max-h-7 lg:rounded-md rounded-sm lg:text-body md:text-small sm:text-extraSmall",
      sm: "rounded-sm lg:min-w-28 lg:max-w-28 min-w-22 max-w-22 lg:min-h-10 lg:max-h-10 min-h-7 max-h-7 text-extraSmall md:text-small",
    };

    const styleClasses: Record<ButtonStyle, string> = {
      primary: invert
        ? "bg-default text-primary hover:bg-default/90"
        : "bg-primary text-white hover:bg-primary/90",
      outline: invert
        ? "bg-transparent text-white hover:bg-white hover:text-primary"
        : "border-primary text-primary bg-transparent hover:border-primary hover:bg-primary/90 hover:text-white",
    };

    return `btn ${sizeClasses[size]} ${styleClasses[style]} ${className}`;
  };

  if (href) {
    return (
      <Link href={href} className={getButtonStyle()}>
        {label}
      </Link>
    );
  }

  return (
    <button type = "button" onClick={onClick} className={getButtonStyle()}>
      {label}
    </button>
  );
};

export default ButtonLink;
