
"use client";

import { useContent } from "@/context/ContentContext";
import Card from "@/components/ui/Card";
import Media from "@/components/ui/Media";
import Section from "@/components/ui/Section";
import { TestimonialItemProps } from "@/types";

export const Testimonial: React.FC<TestimonialItemProps> = ({
  name,
  text,
  media_pfp,
}) => {
  return (
    <Card className="p-4 flex flex-col gap-element">
      <div className="flex flex-row items-center justify-left gap-element">
        <div className="w-4 h-4 md:w-6 md:h-6 lg:w-7 lg:h-7 relative">
          <Media
            type={media_pfp.type}
            alt={media_pfp.alt}
            url={media_pfp.url}
            className="rounded-full"
            aspect="square"
          />
        </div>
        <p className="text-body">{name}</p>
      </div>
      <hr className="w-[60%]" />
      <p className="text-body opacity-60">{text}</p>
    </Card>
  );
};

export const TestimonialImage: React.FC<TestimonialItemProps> = ({
  name,
  text,
  media,
  media_pfp,
}) => {
  if (!media) return null;
  return (
    <Card>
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

const TestimonialsWall: React.FC = () => {
  const { testimonials } = useContent() as {
    testimonials: {
      title: string;
      items: TestimonialItemProps[];
    };
  };

  return (
    <Section className="flex flex-col items-center">
      <h1 className="text-black text-heading text-center font-bold mb-title">
        {testimonials.title}
      </h1>
      <div className="w-2/3 gap-element flex flex-wrap justify-center items-center">
        {testimonials.items.map((item, idx) => {
          if (item.type === "image") {
            return (
              <TestimonialImage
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
            <Testimonial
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

export default TestimonialsWall;
