import Image from "next/image";

const FeedbackText = ({ name, text, pfp_image }) => {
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

export default FeedbackText;
