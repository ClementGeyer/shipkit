import React from "react";
import Button from "../UI/Button";
import ProducthuntEmbed from "../UI/ProducthuntEmbed";

{
  /* TODO: Hero styling */
}
const Hero = () => {
  return (
    <section className="p-20 text-center flex flex-col items-center">
      <h1 className="flex flex-col items-center text-black relative text-[2.5rem]">
        Launch a professional website quickly,
        <span className="bg-gradient-to-r from-secondarydark/20 to-secondarydark/70 ml-1 w-2/3">
          {" "}
          with zero technical skills.
        </span>
      </h1>
      <div className="my-20 grid grid-flow-col gap-2">
        <Button label="Try It For Free" href="/get-started" />
        <Button label="Playground" href="/playground" primary />
      </div>
      <p className="text-black">Join <span className="font-bold">20.000+</span> users who've built their dream website.</p>
    </section>
  );
};

export default Hero;
