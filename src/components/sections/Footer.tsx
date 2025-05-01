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
    <section className="lg:px-spacing_md md:px-spacing_sm px-spacing_xs text-black">
      <div className="flex flex-row justify-between items-center my-spacing_xs">
        <a href={siteConfig.url}>
          <div className="flex flex-col">
            <div className="flex h-fit items-center gap-gap_sm">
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
            <a
              href={footer.socialLinks.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary hover:font-bold"
            >
              Twitter
            </a>
            <a
              href={footer.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary hover:font-bold"
            >
              LinkedIn
            </a>
            <a
              href={footer.socialLinks.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary hover:font-bold"
            >
              Youtube
            </a>
            <a
              href={footer.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary hover:font-bold"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
      <p className="md:text-body text-small text-center">{footer.copyright}</p>
    </section>
  );
};

const FooterContainer: React.FC = () => {
  const { footer } = useContent() as { footer: FooterContent };

  return <Footer footer={footer} />;
};

export default FooterContainer;
