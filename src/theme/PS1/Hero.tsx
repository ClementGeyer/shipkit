"use client"
import { useContent } from "@/context/ContentContext";
import React from "react";
import Button from "@/theme/UI/Button";

const Hero = () => {
  const { hero } = useContent();

  return (
    <section className="p-20 text-center flex flex-col items-center">
      <h1 className="flex flex-col items-center text-black relative text-[2.5rem]">
        {hero.hook.split(/(?<=,)/)[0]}
        <span className="bg-gradient-to-r from-secondarydark/20 to-secondarydark/70 ml-1 w-2/3">
          {" "}
          {hero.hook.split(/(?<=,)/)[1]}
        </span>
      </h1>
      <div className="my-20 grid grid-flow-col gap-2">
        <Button label={hero.buttons.secondary.name} href={hero.buttons.secondary.link} style="outline" />
        <Button label={hero.buttons.primary.name} href={hero.buttons.primary.link} style="primary" />
      </div>
      <p className="text-black">{hero.description}</p>
      <div className="flex my-16 h-[60vh] w-[70%] bg-primary rounded-lg" />
    </section>
  );
};

export default Hero;
