import React from "react";
import Link from "next/link";
import Authentication from "../UI/Authentication";
import Button from "../UI/Button";

{/* TODO: Header styling */}
const Header = async () => {
  return (
    <header className="bg-primary-content p-4 flex justify-between items-center shadow-lg shadow-neutral">
      <div className="flex logo w-1/4">
        {/* TODO: Ajouter logo */}
        <Link href="/">
          <img src="/logo.png" alt="Logo" />
        </Link>
      </div>
      <div className="flex-1 flex justify-center">
        <nav className="flex items-center gap-4">
          <Button label="Home" href="/home" />
          <Button label="Pricing" href="/pricing" />
          <Button label="Blog" href="/blog" />
          <Button label="Contact" href="/contact" />
        </nav>
      </div>
      <div className="flex items-center justify-end gap-4 w-1/4">
        {/* TODO: Dark/Light switch */}
        <button className="toggle-theme">🌙</button>
        <Authentication />
      </div>
    </header>
  );
};

export default Header;
