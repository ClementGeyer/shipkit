"use client";

import { useContent } from "@/context/ContentContext";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { FooterContent } from "@/types";

interface FooterComponentProps {
  footer: FooterContent;
}

const Footer: React.FC<FooterComponentProps> = ({ footer }) => {
  return (
    <footer className="lg:px-spacing_md md:px-spacing_sm px-spacing_xs text-black">
      <div className="flex md:flex-row flex-col justify-between items-center my-spacing_xs gap-gap_md">
        <a href={siteConfig.url}>
          <div className="flex flex-col">
            <div className="justify-center flex h-fit items-center gap-gap_sm">
              <Image src={"/favicon.ico"} alt={"Logo"} width={30} height={30} />
              <p className="text-title">{siteConfig.title}</p>
            </div>
            <p className="text-body">{siteConfig.description}</p>
          </div>
        </a>
        <div>
          <h2 className="md:text-title text-body font-bold text-center">
            Socials
          </h2>
          <div className="md:text-body text-small flex flex-row gap-gap_md">
            {footer.socialLinks.map((social, idx) => (
              <a
                key={idx}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary hover:font-bold"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </div>
      <p className="md:text-body text-small text-center">{footer.copyright}</p>
    </footer>
  );
};

const FooterContainer: React.FC = () => {
  const { footer } = useContent() as { footer: FooterContent };

  return <Footer footer={footer} />;
};

export default FooterContainer;
