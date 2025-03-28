"use client"
import { useContent } from "@/context/ContentContext";
import React from "react";
import { Prociono } from "next/font/google";
import ButtonLink from "@/theme/UI/ButtonLink";

const prociono = Prociono({
  subsets: ["latin"],
  weight: "400",
});

const Navbar = () => {
  const { navbar } = useContent();

  return (
    <section className="text-center flex flex-row justify-between items-center py-2 px-12">
      <div className={prociono.className}>
        <h1 className="text-black text-2xl">{navbar.companyName}</h1>
      </div>
      <div className="grid grid-flow-col gap-4">
        <a
          href={navbar.buttons.secondary.link}
          className="relative flex items-center text-primary before:absolute before:inset-x-0 before:bottom-0 before:h-[2px] before:bg-primary before:w-0 before:transition-all before:duration-300 hover:before:w-full"
        >
          {navbar.buttons.secondary.name}
        </a>
        <ButtonLink label={navbar.buttons.primary.name} href={navbar.buttons.primary.link} style="primary" />
      </div>
    </section>
  );
};

export default Navbar;
