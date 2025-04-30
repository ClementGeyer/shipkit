"use client";

import { useContent } from "@/context/ContentContext";
import React from "react";
import ButtonLink from "@/components/ui/ButtonLink";
import Section from "@/components/ui/Section";
import Media from "@/components/ui/Media";
import { NavButton, MediaContent } from "@/types";

interface HeroContent {
  hook: string;
  description: string;
  buttons: {
    primary: NavButton;
    secondary: NavButton;
  };
  media: MediaContent;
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
        <Media
          type={hero.media.type}
          alt={hero.media.alt}
          url={hero.media.url}
          className="rounded-md"
        />
      </div>
    </Section>
  );
};

export default Hero2;
