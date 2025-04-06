"use client"
import { useContent } from "@/context/ContentContext";
import { ArrowRightIcon } from "@heroicons/react/24/solid";

const Footer = () => {
  const { footer } = useContent();

  return (
    <section className="xl:px-72 lg:px-42 md:px-20 px-6 text-black">
      <div className="flex flex-row justify-between my-4">
        <div className="flex flex-col w-64 justify-center">
          <p className="text-lg mb-4">
            {footer.newsletterText}
          </p>
          <div className="flex items-center justify-between">
            <input
              type="text"
              placeholder="Enter your e-mail address"
              className="bg-transparent focus:outline-none"
            />
            <ArrowRightIcon className="w-5 h-5 text-gray-600 cursor-pointer hover:text-primary transition" />
          </div>
          <hr className="border-black" />
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="font-bold">Socials</h2>
          <a href={footer.socialLinks.twitter}>Twitter</a>
          <a href={footer.socialLinks.linkedin}>LinkedIn</a>
          <a href={footer.socialLinks.youtube}>Youtube</a>
          <a href={footer.socialLinks.instagram}>Instagram</a>
        </div>
      </div>
      <p className="text-center">{footer.copyright}</p>
    </section>
  );
};

export default Footer;
