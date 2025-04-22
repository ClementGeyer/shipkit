"use client"
import { useContent } from "@/context/ContentContext";
import { ArrowRightIcon } from "@heroicons/react/24/solid";

const Footer = () => {
  const { footer } = useContent();

  return (
    <section className="md:px-20 px-6 text-black">
      <div className="flex flex-row justify-between my-4">
        <div className="flex flex-col md:w-80 w-36 justify-center">
          <p className="text-[0.75rem] md:text-lg mb-4">
            {footer.newsletterText}
          </p>
          <div className="flex items-center justify-between">
            <input
              type="text"
              placeholder="Enter your e-mail address"
              className="bg-transparent focus:outline-none text-[0.45rem] md:text-lg"
            />
            <ArrowRightIcon className="w-3 h-3 mb-1 md:w-5 md:h-5 text-gray-600 cursor-pointer hover:text-primary transition" />
          </div>
          <hr className="border-black" />
        </div>
        <div>
          <h2 className="font-bold text-sm md:text-xl mb-2">Socials</h2>
          <div className="flex flex-col gap-2 text-[0.65rem] md:text-sm">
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
