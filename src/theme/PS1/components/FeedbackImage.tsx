import Image from "next/image";

const FeedbackImage = ({ name, text, image_url, pfp_image }) => {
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

export default FeedbackImage;
