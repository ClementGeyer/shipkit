import { ArrowRightIcon } from "@heroicons/react/24/solid";

const Footer = () => {
  return (
    <section className="px-48 text-black mt-12">
      <div className="flex flex-row justify-between my-4">
        <div className="flex flex-col w-64 justify-center">
          <p className="text-lg mb-4">
            Stay Ahead with the Latest Updates — Subscribe Now!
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
          <a href="/">Twitter</a>
          <a href="/">LinkedIn</a>
          <a href="/">Youtube</a>
          <a href="/">Instagram</a>
        </div>
      </div>
      <p className="text-center">Copright © 2022-2025 WebQuick Inc.</p>
    </section>
  );
};

export default Footer;
