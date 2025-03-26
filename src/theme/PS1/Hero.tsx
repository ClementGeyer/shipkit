import React from "react";
import Button from "@/theme/UI/Button";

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
        <Button label="Try It For Free" href="/get-started" style="outline" />
        <Button label="Playground" href="/playground" style="primary" />
      </div>
      <p className="text-black">Join <span className="font-bold">20.000+</span> users who`&apos;`ve built their dream website.</p>
      <div className="flex my-16 h-[60vh] w-[70%] bg-primary rounded-lg" />
    </section>
  );
};

export default Hero;
