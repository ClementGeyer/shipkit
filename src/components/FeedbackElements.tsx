import Image from "next/image";

export const FeedbackText = ({ name, text, pfp_image }) => {
  return (
    <div className="lg:w-48 lg:h-40 md:w-36 md:h-32 w-16 h-20 bg-primary rounded-sm md:rounded-lg p-1 md:p-4 flex flex-col gap-1 md:gap-2 lg:gap-4">
      <div className="flex flex-row items-center justify-left gap-2">
        <div className="w-4 h-4 md:w-6 md:h-6 lg:w-8 lg:h-8 bg-default rounded-full relative">
          <Image
            src={pfp_image}
            alt="placeholder_feedbacktext_pfp"
            fill
            style={{ objectFit: "cover" }}
            className="rounded-full"
            sizes="(max-width: 640px) 1rem, (max-width: 1024px) 1.5rem, 2rem"
          />
        </div>
        <p className="text-[0.4rem] md:text-[0.75rem] lg:text-[1rem]">{name}</p>
      </div>
      <hr className="w-[60%]" />
      <p className="text-[0.3rem] md:text-[0.5rem] md:leading-normal lg:text-[0.75rem] opacity-60">
        {text}
      </p>
    </div>
  );
};

export const FeedbackImage = ({ name, text, image_url, pfp_image }) => {
  return (
    <div className="lg:w-48 lg:h-64 md:w-36 md:h-48 w-16 h-28 bg-primary rounded-sm md:rounded-lg">
      <div className="w-full lg:h-24 md:h-20 h-10 relative">
        <Image
          src={image_url}
          alt="placeholder_feedbackimg"
          fill
          style={{ objectFit: "cover" }}
          className="rounded-t-sm md:rounded-t-lg"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority
        />
      </div>
      <div className="p-1 md:p-4 flex flex-col gap-1 md:gap-2 lg:gap-4">
        <div className="flex flex-row items-center justify-left gap-2">
          <div className="w-4 h-4 md:w-6 md:h-6 lg:w-8 lg:h-8 bg-default rounded-full relative">
            <Image
              src={pfp_image}
              alt="placeholder_feedbackimg_pfp"
              fill
              style={{ objectFit: "cover" }}
              className="rounded-full"
              sizes="(max-width: 640px) 1rem, (max-width: 1024px) 1.5rem, 2rem"
            />
          </div>
          <p className="text-[0.4rem] md:text-[0.75rem] lg:text-[1rem]">
            {name}
          </p>
        </div>
        <hr className="w-[60%]" />
        <p className="text-[0.3rem] md:text-[0.5rem] md:leading-normal lg:text-[0.75rem] opacity-70">
          {text}
        </p>
      </div>
    </div>
  );
};

export const Testimonial = ({ name, text, pfp_image, description }) => {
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
