"use client";

import { useContent } from "@/context/ContentContext";
import React from "react";
import ButtonLink from "@/components/ui/ButtonLink";
import Section from "@/components/ui/Section";
import Media from "@/components/ui/Media";
import { MediaContent, NavButton } from "@/types";

interface HeroContent {
  hook: string;
  description: string;
  buttons: {
    primary: NavButton;
    secondary: NavButton;
  };
  media: MediaContent;
}

const Hero: React.FC = () => {
  const { hero } = useContent() as { hero: HeroContent };

  return (
    <Section>
      <h1 className="2xl:w-2/3 lg:w-[80%] md:text-hero md:text-left xl:mb-spacing_sm mb-spacing_xs text-center text-title text-black">
        {hero.hook}
      </h1>

      <div className="md:flex-row md:gap-gap_lg w-full flex flex-col justify-between items-center">
        <div className="md:mb-0 mb-spacing_xs flex flex-[5] flex-col items-center justify-center w-full">
          <p className="lg:text-body md:text-small lg:text-left text-center text-extraSmall text-black mb-1">
            {hero.description}
          </p>
          <div className="flex md:gap-gap_lg gap-gap_sm mt-1">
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
        </div>

        <div className="md:px-0 md:flex-[4] px-8 w-full">
          <Media
            type={hero.media.type}
            alt={hero.media.alt}
            url={hero.media.url}
            className="rounded-md w-full h-auto"
          />
        </div>
      </div>
    </Section>
  );
};

export default Hero;
