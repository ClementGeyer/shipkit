"use client";

import { useContent } from "@/context/ContentContext";
import React from "react";
import ButtonLink from "@/components/ui/ButtonLink";
import { Section } from "../ui/Section";

interface HeroButton {
  name: string;
  link: string;
}

interface HeroContent {
  hook: string;
  description: string;
  buttons: {
    primary: HeroButton;
    secondary: HeroButton;
  };
}

const Hero2: React.FC = () => {
  const { hero } = useContent() as { hero: HeroContent };

  const [firstPart, secondPart] = hero.hook.split(/(?<=,)/);

  return (
    <Section className="text-center flex flex-col items-center">
      <h1 className="md:text-hero text-title flex flex-col items-center text-black relative leading-tight">
        {firstPart}
        <span className="bg-gradient-to-r from-secondarydark/20 to-secondarydark/70 ml-1 w-2/3">
          {secondPart}
        </span>
      </h1>
      <div className="xl:my-spacing_md md:my-spacing_sm my-spacing_xs grid grid-flow-col gap-gap_md">
        <ButtonLink
          label={hero.buttons.secondary.name}
          href={hero.buttons.secondary.link}
          style="outline"
          size="lg"
        />
        <ButtonLink
          label={hero.buttons.primary.name}
          href={hero.buttons.primary.link}
          style="primary"
          size="lg"
        />
      </div>
      <p className="md:text-body text-small text-black">{hero.description}</p>
      <div className="w-[80%]">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-auto rounded-lg" 
          src="/placeholder_hero.mp4" 
        />
      </div>
    </Section>
  );
};

export default Hero2;
