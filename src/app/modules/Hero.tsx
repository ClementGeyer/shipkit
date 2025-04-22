"use client";
import { useContent } from "@/context/ContentContext";
import React from "react";
import ButtonLink from "@/app/components/ButtonLink";
import { Section } from "../Section";

const Hero = () => {
  const { hero } = useContent();

  return (
    <Section className="text-center flex flex-col items-center">
      <h1 className="text-hero flex flex-col items-center text-black relative leading-tight">
        {hero.hook.split(/(?<=,)/)[0]}
        <span className="bg-gradient-to-r from-secondarydark/20 to-secondarydark/70 ml-1 w-2/3">
          {" "}
          {hero.hook.split(/(?<=,)/)[1]}
        </span>
      </h1>
      <div className="md:my-spacing_md my-spacing_xs grid grid-flow-col gap-gap_md">
        <ButtonLink
          label={hero.buttons.secondary.name}
          href={hero.buttons.secondary.link}
          style="outline"
        />
        <ButtonLink
          label={hero.buttons.primary.name}
          href={hero.buttons.primary.link}
          style="primary"
        />
      </div>
      <p className="text-body text-black">{hero.description}</p>
      <div className="w-[80%]">
        <video autoPlay loop muted playsInline className="w-full h-auto rounded-lg" src="/placeholder_hero.mp4" />
      </div>
    </Section>
  );
};

export default Hero;
