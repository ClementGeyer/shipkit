"use client";

import { useContent } from "@/context/ContentContext";
import React from "react";
import ButtonLink from "@/components/ui/ButtonLink";
import Media from "@/components/ui/Media";
import { NavbarContent } from "@/types";
import { siteConfig } from "@/config/site";

const Navbar: React.FC = () => {
  const { navbar } = useContent() as { navbar: NavbarContent };

  return (
    <section className="md:px-spacing_sm p-spacing_xs text-center flex flex-row justify-between items-center">
      <div className="w-64 h-12 relative">
        <a href={siteConfig.url}>
          <Media
            type="image"
            url="/logo.png"
            alt="logo"
          />
        </a>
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
