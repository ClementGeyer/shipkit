"use client";

import { useContent } from "@/context/ContentContext";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { FooterContent } from "@/types";

interface FooterProps {
  footer: FooterContent;
}

const Footer: React.FC<FooterProps> = ({ footer }) => {
  return (
    <footer className="px-16 pt-7 text-black">
      <div className="flex flex-row justify-between items-center">
        <a href={siteConfig.url}>
          <div className="flex flex-col">
            <div className="justify-center flex h-fit items-center gap-element">
              <Image src={"/favicon.ico"} alt={"Logo"} width={30} height={30} />
              <p className="text-heading">{siteConfig.title}</p>
            </div>
            <p className="text-body">{siteConfig.description}</p>
          </div>
        </a>
        <div>
          <h2 className="text-heading text-center">
            Socials
          </h2>
          <div className="text-body flex flex-col text-center">
            {footer.socialLinks.map((social, idx) => (
              <a
                key={idx}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary hover:font-bold opacity-70"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </div>
      <p className="text-body text-center">{footer.copyright}</p>
    </footer>
  );
};

const FooterContainer: React.FC = () => {
  const { footer } = useContent() as { footer: FooterContent };

  return <Footer footer={footer} />;
};

export default FooterContainer;
