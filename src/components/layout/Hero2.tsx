"use client";

import { useContent } from "@/context/ContentContext";
import React from "react";
import Button from "@/components/ui/Button";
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

interface HeroProps {
  highlight?: boolean;
}

function splitInHalf(str: string): [string, string] {
  const middle = Math.floor(str.length / 2);
  const splitAt = str.lastIndexOf(" ", middle);
  const index = splitAt !== -1 ? splitAt : middle;
  return [str.slice(0, index).trim(), str.slice(index).trim()];
}

const Hero2: React.FC<HeroProps> = ({ highlight = false }) => {
  const { hero } = useContent() as { hero: HeroContent };

  const [firstPart, secondPart] = splitInHalf(hero.hook);

  return (
    <Section className="flex flex-col gap-element">
      <div className="flex flex-[5] text-center flex-col items-center">
        <h1 className="text-heading flex flex-col items-center font-bold text-black relative leading-tight mb-title">
          {highlight ? (
            <>
              {firstPart}
              <span className="bg-gradient-to-r from-secondarydark/20 to-secondarydark/70 ml-1">
                {secondPart}
              </span>
            </>
          ) : (
            <>{hero.hook}</>
          )}
        </h1>
        <p className="text-body text-black mb-1">{hero.description}</p>
        <div className="grid grid-flow-col gap-element">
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
      <div className="mx-80 mt-8">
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
