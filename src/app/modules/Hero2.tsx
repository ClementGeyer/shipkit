"use client";
import { useContent } from "@/context/ContentContext";
import React from "react";
import ButtonLink from "@/app/components/ButtonLink";
import { Section } from "../Section";

const Hero2 = () => {
  const { hero } = useContent();

  return (
    <Section className="flex flex-col items-start">
      <h1 className="flex justify-between w-[55%] text-black relative text-[1.15rem] md:text-[1.5rem] lg:text-[2rem] xl:text-[2.5rem] leading-tight">
        {hero.hook}
      </h1>

      <div className="w-full flex justify-between items-center">
        <div className="flex flex-col mt-20 ml-28">
          <p className="text-black">{hero.description}</p>
          <div className="flex gap-8">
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

        <div className="w-[50%]">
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
