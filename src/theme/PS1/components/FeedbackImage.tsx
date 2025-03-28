import Image from "next/image";

const FeedbackImage = ({ name, text, image_url, pfp_image }) => {
  return (
    <div className="w-48 h-64 bg-primary rounded-lg">
      <div className="w-full h-24 relative">
        <Image
          src={image_url}
          alt="placeholder_feedback"
          layout="fill"
          objectFit="cover"
          className="rounded-t-lg"
        />
      </div>
      <div className="p-4 flex flex-col gap-4">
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
        <hr className="w-[60%]" />
        <p className="text-xs opacity-70">{text}</p>
      </div>
    </div>
  );
};

export default FeedbackImage;
