"use client";

import Section from "@/components/ui/Section";
import Media from "@/components/ui/Media";
import { useContent } from "@/context/ContentContext";
import { MediaContent } from "@/types";

interface FeaturesContent {
  title: string;
  text: string;
  media: MediaContent;
}

const Features: React.FC = () => {
  const { features } = useContent() as { features: FeaturesContent };

  return (
    <Section className="text-black flex md:flex-row flex-col justify-between my-spacing_sm gap-gap_sm">
      <div className="md:text-left text-center flex flex-1 flex-col gap-gap_md">
        <h1 className="text-heading font-bold">{features.title}</h1>
        <p className="text-body lg:w-2/3">{features.text}</p>
      </div>
      <div className="md:w-[45%] w-full lg:h-64 md:h-48 h-32 relative overflow-hidden">
        <Media
          type={features.media.type}
          alt={features.media.alt}
          url={features.media.url}
          className="rounded-sm md:rounded-lg"
        />
      </div>
    </Section>
  );
};

export default Features;
