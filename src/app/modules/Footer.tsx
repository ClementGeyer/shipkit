"use client";
import { useContent } from "@/context/ContentContext";
import { ArrowRightIcon } from "@heroicons/react/24/solid";

const Footer = () => {
  const { footer } = useContent();

  return (
    <section className="md:px-spacing_md px-spacing_xs text-black">
      <div className="flex flex-row justify-between my-spacing_xs">
        <div className="flex flex-col w-1/3 justify-center">
          <p className="text-heading mb-spacing_xs">{footer.newsletterText}</p>
          <div className="w-1/2">
            <div className="flex items-center justify-between">
              <input
                type="text"
                placeholder="Enter your e-mail address"
                className="bg-transparent focus:outline-none text-small md:text-body"
              />
              <ArrowRightIcon className="w-3 h-3 mb-1 md:w-5 md:h-5 text-gray-600 cursor-pointer hover:text-primary transition" />
            </div>
            <hr className="border-black" />
          </div>
        </div>
        <div>
          <h2 className="text-title font-bold mb-spacing_xs">Socials</h2>
          <div className="text-body flex flex-col gap-gap_sm">
            <a href={footer.socialLinks.twitter}>Twitter</a>
            <a href={footer.socialLinks.linkedin}>LinkedIn</a>
            <a href={footer.socialLinks.youtube}>Youtube</a>
            <a href={footer.socialLinks.instagram}>Instagram</a>
          </div>
        </div>
      </div>
      <p className="text-center">{footer.copyright}</p>
    </section>
  );
};

export default Footer;
