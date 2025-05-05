"use client";

import { useContent } from "@/context/ContentContext";
import Card from "@/components/ui/Card";
import Media from "@/components/ui/Media";
import Section from "@/components/ui/Section";
import { FeedbackImageProps, FeedbackTextProps } from "@/types";

export const FeedbackText: React.FC<FeedbackTextProps> = ({
  name,
  text,
  media_pfp,
}) => {
  return (
    <Card className="p-spacing_xs flex flex-col gap-gap_sm" size="sm">
      <div className="flex flex-row items-center justify-left gap-gap_sm">
        <div className="w-4 h-4 md:w-6 md:h-6 lg:w-8 lg:h-8 relative">
          <Media
            type={media_pfp.type}
            alt={media_pfp.alt}
            url={media_pfp.url}
            className="rounded-full"
          />
        </div>
        <p className="md:text-body text-small">{name}</p>
      </div>
      <hr className="w-[60%]" />
      <p className="md:text-small text-extraSmall opacity-60">{text}</p>
    </Card>
  );
};

export const FeedbackImage: React.FC<FeedbackImageProps> = ({
  name,
  text,
  media,
  media_pfp,
}) => {
  return (
    <Card size="sm">
      <div className="w-full lg:h-24 h-16 relative">
        <Media
          type={media.type}
          alt={media.alt}
          url={media.url}
          className="lg:rounded-t-lg rounded-t-md"
        />
      </div>
      <div className="p-spacing_xs flex flex-col gap-gap_sm">
        <div className="flex flex-row items-center justify-left gap-gap_sm">
          <div className="w-4 h-4 md:w-6 md:h-6 lg:w-8 lg:h-8 relative">
            <Media
              type={media_pfp.type}
              alt={media_pfp.alt}
              url={media_pfp.url}
              className="rounded-full"
            />
          </div>
          <p className="md:text-body text-small">{name}</p>
        </div>
        <hr className="w-[60%]" />
        <p className="md:text-small text-extraSmall opacity-70">{text}</p>
      </div>
    </Card>
  );
};

const Feedback: React.FC = () => {
  const { feedbacks } = useContent() as {
    feedbacks: {
      text: FeedbackTextProps[];
      image: FeedbackImageProps[];
    };
  };

  return (
    <Section>
      <div className="lg:gap-gap_lg md:gap-gap_md gap-gap_xs flex flex-wrap justify-center items-center">
        {feedbacks.text.map((item, idx) => (
          <FeedbackText
            key={idx}
            name={item.name}
            text={item.text}
            media_pfp={item.media_pfp}
          />
        ))}
        {feedbacks.image.map((item, idx) => (
          <FeedbackImage
            key={idx}
            name={item.name}
            text={item.text}
            media={item.media}
            media_pfp={item.media_pfp}
          />
        ))}
      </div>
    </Section>
  );
};

export default Feedback;
