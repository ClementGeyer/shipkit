import { ReactNode, MouseEventHandler } from "react";

export type ButtonStyle = "primary" | "outline";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonLinkProps {
  label: ReactNode | string;
  href?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  style: ButtonStyle;
  size?: ButtonSize;
  invert?: boolean;
  className?: string;
}


export interface NavButton {
  name: string;
  link: string;
}
