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
    <Section className="flex flex-col items-start">
      <h1 className="md:text-hero text-title flex text-black xl:w-2/3 lg:w-[80%] mb-spacing_md">
        {hero.hook}
      </h1>

      <div className="w-full flex justify-between items-center">
        <div className="flex flex-col 2xl:mt-spacing_md 2xl:ml-spacing_lg">
          <p className="md:text-body text-extraSmall text-black">
            {hero.description}
          </p>
          <div className="flex md:gap-gap_lg gap-gap_sm mt-1">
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
        </div>

        <div className="xl:w-[50%] lg:w-[40%] w-[35%]">
          <Media
            type={hero.media.type}
            alt={hero.media.alt}
            url={hero.media.url}
            className="rounded-md"
          />
        </div>
      </div>
    </Section>
  );
};

export default Hero;
