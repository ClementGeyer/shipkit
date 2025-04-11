import Image from "next/image";

const FeedbackText = ({ name, text, pfp_image }) => {
  return (
    <div className="md:w-48 md:h-40 w-16 h-16 bg-primary rounded-sm md:rounded-lg p-1 md:p-4 flex flex-col gap-1 md:gap-4">
      <div className="flex flex-row items-center justify-left gap-2">
        <div className="w-4 h-4 md:w-8 md:h-8 bg-default rounded-full relative">
          <Image
            src={pfp_image}
            alt="placeholder_feedback"
            layout="fill"
            objectFit="cover"
            className="rounded-full"
          />
        </div>
        <p className="text-[0.4rem] md:text-[1rem]">{name}</p>
      </div>
      <hr className="w-[60%]" />
      <p className="text-[0.3rem] md:text-[0.75rem] opacity-60">{text}</p>
    </div>
  );
};

export default FeedbackText;
