import React from "react";
import Link from "next/link";
import Authentication from "../Authentication";
import Button from "../Button";

{/* TODO: Header styling */}
const Header = async () => {
  return (
    <header className="bg-neutral p-4 flex justify-between items-center shadow-lg shadow-secondary">
      <div className="logo">
        {/* TODO: Logo */}
        <Link href="/">
          <img src="/logo.png" alt="Logo" />
        </Link>
      </div>
      <nav className="flex items-center gap-4">
        <Button label="Home" href="/home" />
        <Button label="Pricing" href="/pricing" />
        <Button label="Blog" href="/blog" />
        <Button label="Contact" href="/contact" />
      </nav>
      <div className="flex items-center gap-4">
        {/* TODO: Dark/Light switch */}
        <button className="toggle-theme">🌙</button>
        <Authentication />
      </div>
    </header>
  );
};

export default Header;
