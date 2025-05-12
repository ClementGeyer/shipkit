"use client";

import { useContent } from "@/context/ContentContext";
import React from "react";
import ButtonLink from "@/components/ui/ButtonLink";
import { NavbarContent } from "@/types";
import { siteConfig } from "@/config/site";
import Media from "../ui/Media";

const Navbar: React.FC = () => {
  const { navbar } = useContent() as { navbar: NavbarContent };

  return (
    <header className="md:px-spacing_sm p-spacing_xs text-center flex flex-row justify-between items-center">
      <a href={siteConfig.url} className="lg:w-64 lg:h-12 md:w-32 md:h-10 w-20 h-4 flex">
        <Media
          type={navbar.logo.type}
          alt={navbar.logo.alt}
          url={navbar.logo.url}
          aspect="logo"
          className="w-full h-auto"
        />
      </a>
      <div className="grid grid-flow-col md:gap-gap_lg gap-gap_sm">
        <a
          href={navbar.buttons.secondary.link}
          className="md:text-body text-extraSmall relative flex items-center text-primary before:absolute before:inset-x-0 before:bottom-0 before:h-[2px] before:bg-primary before:w-0 before:transition-all before:duration-300 hover:before:w-full"
        >
          {navbar.buttons.secondary.name}
        </a>
        <ButtonLink
          label={navbar.buttons.primary.name}
          href={navbar.buttons.primary.link}
          style="primary"
        />
      </div>
    </header>
  );
};

export default Navbar;
