"use client";
import Image from "next/image";

const Testimonial = ({ name, text, pfp_image, description }) => {
  return (
    <div className="flex flex-col justify-around h-[30vh] md:h-[40vh] lg:h-[40vh] min-w-36 max-w-36 md:min-w-48 md:max-w-48 lg:min-w-72 lg:max-w-72 bg-primary rounded-lg p-6 gap-4">
      <div className="flex items-start gap-1 text-white">
        <Image
          src="/quotes.svg"
          alt="quote-start"
          width={16}
          height={16}
          className="rotate-180 invert"
        />
        <p className="text-[0.5rem] md:text-[0.75rem] lg:text-[1rem] text-center">
          {text}
        </p>
        <Image
          src="/quotes.svg"
          alt="quote-end"
          width={16}
          height={16}
          className="invert"
        />
      </div>
      <div className="flex flex-col items-center gap-2">
        <div className="w-8 h-8 md:w-12 md:h-12 lg:w-16 lg:h-16 bg-default rounded-full relative">
          <Image
            src={pfp_image}
            alt="placeholder_testimonial_pfp"
            fill
            style={{ objectFit: "cover" }}
            className="rounded-full"
            sizes="(max-width: 640px) 2rem, (max-width: 1024px) 3rem, 4rem"
          />
        </div>
        <div className="text-center">
          <p className="text-[0.75rem] md:text-[1rem] lg:text-[1.25rem]">
            {name}
          </p>
          <p className="text-[0.4rem] md:text-[0.6rem] lg:text-[0.8rem] opacity-60">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;
