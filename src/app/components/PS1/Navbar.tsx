import React from "react";
import { Prociono } from "next/font/google";
import Button from "../UI/Button";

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
      <div className="grid grid-flow-col gap-2">
        <Button label="Documentation" href="/doc" />
        <Button label="Get Started" href="/get-started" primary />
      </div>
    </section>
  );
};

export default Navbar;
