"use client";

import { useContent } from "@/context/ContentContext";
import React from "react";
import ButtonLink from "@/app/components/ButtonLink";
import { Section } from "../Section";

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

  return (
    <Section className="flex flex-col items-start">
      <h1 className="md:text-hero text-title flex justify-between text-black relative leading-tight xl:w-2/3 lg:w-[80%] pb-spacing_xs">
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
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-auto rounded-lg"
            src="/placeholder_hero.mp4"
          />
        </div>
      </div>
    </Section>
  );
};

export default Hero2;
