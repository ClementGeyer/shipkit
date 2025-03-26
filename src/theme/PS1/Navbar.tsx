import React from "react";
import { Prociono } from "next/font/google";
import Button from "@/theme/UI/Button";

const prociono = Prociono({
  subsets: ["latin"],
  weight: "400",
});

const Navbar = () => {
  return (
    <section className="text-center flex flex-row justify-between items-center py-2 px-12">
      <div className={prociono.className}>
        <h1 className="text-black text-2xl">WebQuick</h1>
      </div>
      <div className="grid grid-flow-col gap-4">
        <a
          href="/doc"
          className="relative flex items-center text-primary before:absolute before:inset-x-0 before:bottom-0 before:h-[2px] before:bg-primary before:w-0 before:transition-all before:duration-300 hover:before:w-full"
        >
          Documentation
        </a>
        <Button label="Get Started" href="/get-started" style="primary" />
      </div>
    </section>
  );
};

export default Navbar;
