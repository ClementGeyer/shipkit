"use client";

import { useContent } from "@/context/ContentContext";
import React from "react";
import Button from "@/components/ui/Button";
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
      <h1 className="mb-title text-left text-heading font-bold text-black">
        {hero.hook}
      </h1>

      <div className="flex flex-row w-full justify-between items-center">
        <div className="flex flex-[5] flex-col items-center justify-center w-full">
          <p className="text-left text-body text-black">
            {hero.description}
          </p>
          <div className="flex gap-element">
            <Button
              label={hero.buttons.secondary.name}
              href={hero.buttons.secondary.link}
              outline
            />
            <Button
              label={hero.buttons.primary.name}
              href={hero.buttons.primary.link}
            />
          </div>
        </div>

        <div className="flex-[4] px-16 w-full">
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
