"use client";

import { useContent } from "@/context/ContentContext";
import React from "react";
import { Prociono } from "next/font/google";
import ButtonLink from "@/app/components/ButtonLink";

interface NavButton {
  name: string;
  link: string;
}

interface NavbarContent {
  companyName: string;
  buttons: {
    primary: NavButton;
    secondary: NavButton;
  };
}

const prociono = Prociono({
  subsets: ["latin"],
  weight: "400",
});

const Navbar: React.FC = () => {
  const { navbar } = useContent() as { navbar: NavbarContent };

  return (
    <section className="md:px-spacing_sm p-spacing_xs text-center flex flex-row justify-between items-center">
      <div className={prociono.className}>
        <h1 className="text-heading text-black">{navbar.companyName}</h1>
      </div>
      <div className="grid grid-flow-col gap-spacing_xs">
        <a
          href={navbar.buttons.secondary.link}
          className="md:text-body text-small relative flex items-center text-primary before:absolute before:inset-x-0 before:bottom-0 before:h-[2px] before:bg-primary before:w-0 before:transition-all before:duration-300 hover:before:w-full"
        >
          {navbar.buttons.secondary.name}
        </a>
        <ButtonLink 
          label={navbar.buttons.primary.name} 
          href={navbar.buttons.primary.link} 
          style="primary" 
          size="lg"
        />
      </div>
    </section>
  );
};

export default Navbar;
