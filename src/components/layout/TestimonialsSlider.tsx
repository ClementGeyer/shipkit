"use client";

import { useContent } from "@/context/ContentContext";
import Card from "@/components/ui/Card";
import Media from "@/components/ui/Media";
import Section from "@/components/ui/Section";
import { TestimonialItemProps } from "@/types";
import Image from "next/image";

export const Testimonial: React.FC<TestimonialItemProps> = ({
  name,
  text,
  media_pfp,
  description,
}) => {
  return (
    <Card className="flex flex-col justify-around p-4 gap-element">
      <div className="flex text-white">
        <div className="relative w-12 h-12">
          <Image
            src="/quotes.svg"
            alt="Opening quote"
            fill
            className="object-contain rotate-180 invert"
          />
        </div>
        <p className="text-body text-center">{text}</p>
        <div className="relative w-12 h-12">
          <Image
            src="/quotes.svg"
            alt="Closing quote"
            fill
            className="object-contain invert"
          />
        </div>
      </div>
      <div className="flex flex-col items-center gap-element">
        <div className="w-16 h-16 relative">
          <Media
            type={media_pfp.type}
            alt={media_pfp.alt}
            url={media_pfp.url}
            className="rounded-full"
            aspect="square"
          />
        </div>
        <div className="text-center">
          <p className="text-body">{name}</p>
          {description && (
            <p className="text-body opacity-60">{description}</p>
          )}
        </div>
      </div>
    </Card>
  );
};

const TestimonialsSlider: React.FC = () => {
  const { testimonials } = useContent() as {
    testimonials: {
      title: string,
      items: TestimonialItemProps[];
    };
  };

  const testimonialsArray = [...testimonials.items, ...testimonials.items];

  return (
    <Section className="flex flex-col items-center">
      <h1 className="text-black text-heading text-center font-bold mb-title">
        {testimonials.title}
      </h1>
      <div className="relative w-2/3 overflow-hidden group">
        <div className="pointer-events-none absolute left-0 top-0 z-20 h-full w-6 bg-[linear-gradient(90deg,theme(colors.background),hsla(0,0%,100%,0))]" />
        <div className="pointer-events-none absolute right-0 top-0 z-20 h-full w-6 bg-[linear-gradient(90deg,hsla(0,0%,100%,0),theme(colors.background))]" />

        <div className="flex w-max gap-element animate-marquee group-hover:[animation-play-state:paused]">
          {testimonialsArray.map((item, idx) => (
            <Testimonial
              key={idx}
              name={item.name}
              type={item.type}
              text={item.text}
              media_pfp={item.media_pfp}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </Section>
  );
};

export default TestimonialsSlider;
