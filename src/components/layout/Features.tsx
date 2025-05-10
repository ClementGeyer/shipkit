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
    <Section className="text-black flex md:flex-row flex-col items-center justify-between my-spacing_sm gap-gap_sm">
      <div className="md:text-left text-center flex flex-col gap-gap_sm md:w-2/3">
        <h1 className="text-heading font-bold">{features.title}</h1>
        <p className="text-body xl:w-2/3">{features.text}</p>
      </div>

      <div className="md:mx-0 mx-8">
        <Media
          type={features.media.type}
          alt={features.media.alt}
          url={features.media.url}
          className="rounded-md"
        />
      </div>
    </Section>
  );
};

export default Features;
