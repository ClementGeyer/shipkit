"use client";

import { useContent } from "@/context/ContentContext";
import Card from "@/components/ui/Card";
import Media from "@/components/ui/Media";
import Section from "@/components/ui/Section";
import { FeedbackItemProps } from "@/types";

export const FeedbackText: React.FC<FeedbackItemProps> = ({
  name,
  text,
  media_pfp,
}) => {
  return (
    <Card className="p-spacing_xs flex flex-col gap-gap_sm" size="sm">
      <div className="flex flex-row items-center justify-left gap-gap_sm">
        <div className="w-4 h-4 md:w-6 md:h-6 lg:w-7 lg:h-7 relative">
          <Media
            type={media_pfp.type}
            alt={media_pfp.alt}
            url={media_pfp.url}
            className="rounded-full"
            aspect="square"
          />
        </div>
        <p className="md:text-body text-small">{name}</p>
      </div>
      <hr className="w-[60%]" />
      <p className="md:text-small text-extraSmall opacity-60">{text}</p>
    </Card>
  );
};

export const FeedbackImage: React.FC<FeedbackItemProps> = ({
  name,
  text,
  media,
  media_pfp,
}) => {
  if (!media) return null;
  return (
    <Card size="sm">
      <Media
        type={media.type}
        alt={media.alt}
        url={media.url}
        className="lg:rounded-t-lg rounded-t-md"
      />
      <div className="p-spacing_xs flex flex-col gap-gap_sm">
        <div className="flex flex-row items-center justify-left gap-gap_sm">
          <div className="w-4 h-4 md:w-6 md:h-6 lg:w-7 lg:h-7 relative">
            <Media
              type={media_pfp.type}
              alt={media_pfp.alt}
              url={media_pfp.url}
              className="rounded-full"
              aspect="square"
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
  const { feedback } = useContent() as {
    feedback: {
      title: string;
      items: FeedbackItemProps[];
    };
  };

  return (
    <Section>
      <h1 className="text-black text-heading text-center font-bold text-default mb-spacing_sm">
        {feedback.title}
      </h1>
      <div className="lg:gap-gap_lg md:gap-gap_md gap-gap_xs flex flex-wrap justify-center items-center">
        {feedback.items.map((item, idx) => {
          if (item.type === "image") {
            return (
              <FeedbackImage
                key={idx}
                name={item.name}
                type={item.type}
                text={item.text}
                media={item.media}
                media_pfp={item.media_pfp}
              />
            );
          }
          return (
            <FeedbackText
              key={idx}
              name={item.name}
              type={item.type}
              text={item.text}
              media_pfp={item.media_pfp}
            />
          );
        })}
      </div>
    </Section>
  );
};

export default Feedback;
