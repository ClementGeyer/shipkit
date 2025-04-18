"use client";
import Image from "next/image";

const Testimonial = ({ name, text, pfp_image }) => {
  return (
    <div className="flex flex-col justify-around h-[30vh] md:h-[40vh] lg:h-[60vh] min-w-36 md:min-w-48 lg:min-w-72 bg-primary rounded-lg p-6 gap-4">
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
      <p className="text-[0.5rem] md:text-[0.75rem] md:leading-normal lg:text-[1rem] opacity-70">
        {text}
      </p>
      <p className="text-[0.75rem] md:text-[1rem] lg:text-[1.25rem]">{name}</p>
    </div>
  );
};

export default Testimonial;
