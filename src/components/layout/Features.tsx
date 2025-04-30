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
    <Section className="text-black flex flex-row justify-between">
      <div className="flex flex-col gap-gap_lg my-12">
        <h1 className="text-heading font-bold">{features.title}</h1>
        <p className="text-body w-2/3">{features.text}</p>
      </div>
      <div className="w-full lg:h-36 h-24 relative rounded-t-sm md:rounded-t-lg overflow-hidden">
        <Media
          type={features.media.type}
          alt={features.media.alt}
          url={features.media.url}
        />
      </div>
    </Section>
  );
};

export default Features;
