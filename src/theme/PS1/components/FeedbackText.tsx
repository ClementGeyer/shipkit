import Image from "next/image";

const FeedbackText = ({ name, text, pfp_image }) => {
  return (
    <div className="md:w-48 md:h-40 w-24 h-20 bg-primary rounded-lg p-4 flex flex-col gap-4">
      <div className="flex flex-row items-center justify-left gap-2">
        <div className="w-8 h-8 bg-default rounded-full relative">
          <Image
            src={pfp_image}
            alt="placeholder_feedback"
            layout="fill"
            objectFit="cover"
            className="rounded-full"
          />
        </div>
        <p>{name}</p>
      </div>
      <hr className="w-[60%] ml-2" />
      <p className="text-xs opacity-60">{text}</p>
    </div>
  );
};

export default FeedbackText;
