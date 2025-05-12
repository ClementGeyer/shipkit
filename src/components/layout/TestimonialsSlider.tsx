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
    <Card className="flex flex-col justify-around p-spacing_xs gap-gap_md" size="lg">
      <div className="flex gap-gap_xs text-white">
        <div className="relative w-12 h-12">
          <Image
            src="/quotes.svg"
            alt="Opening quote"
            fill
            className="object-contain rotate-180 invert"
          />
        </div>
        <p className="md:text-body text-small text-center">{text}</p>
        <div className="relative w-12 h-12">
          <Image
            src="/quotes.svg"
            alt="Closing quote"
            fill
            className="object-contain invert"
          />
        </div>
      </div>
      <div className="lg:mt-spacing_sm flex flex-col items-center gap-gap_sm">
        <div className="w-8 h-8 md:w-12 md:h-12 lg:w-16 lg:h-16 relative">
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
            <p className="text-small opacity-60">{description}</p>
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
    <Section>
      <h1 className="text-black text-heading text-center font-bold text-default mb-spacing_xs">
        {testimonials.title}
      </h1>
      <div className="relative w-full overflow-hidden group">
        <div className="pointer-events-none absolute left-0 top-0 z-20 h-full w-6 bg-[linear-gradient(90deg,theme(colors.background),hsla(0,0%,100%,0))]" />
        <div className="pointer-events-none absolute right-0 top-0 z-20 h-full w-6 bg-[linear-gradient(90deg,hsla(0,0%,100%,0),theme(colors.background))]" />

        <div className="flex w-max gap-gap_md animate-marquee group-hover:[animation-play-state:paused]">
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
