import React from "react";
import Button from "../UI/Button";
import ProducthuntEmbed from "../UI/ProducthuntEmbed";

{
  /* TODO: Hero styling */
}
const Hero = () => {
  return (
    <section className="p-20 text-center flex flex-col items-center">
      <h1 className="flex text-black relative">
        Launch a professional website quickly,
        <span className="bg-gradient-to-r from-secondarydark/20 to-secondarydark/70 ml-1">
          {" "}
          with zero technical skills.
        </span>
        <div className="flex flex-col absolute right-[-32px] top-[-16px]">
          <div className="w-8 h-4 bg-secondary"></div>
          <div className="w-0.5 h-6 bg-secondary"></div>
        </div>
      </h1>
      <ProducthuntEmbed />
      <div className="flex justify-center gap-4">
        <Button label="Purchase" href="/buy" />
        <Button label="Try demo" href="/demo" />
      </div>
      <div>{/* TODO: Add an image or embed a video */}</div>
    </section>
  );
};

export default Hero;
