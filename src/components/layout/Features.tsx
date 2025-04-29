"use client";

import Section from "@/components/ui/Section";
import { useContent } from "@/context/ContentContext";
import Image from "next/image";

interface FeaturesContent {
  title: string;
  text: string;
  image: string;
}

const Features: React.FC = () => {
  const { features2 } = useContent() as { features2: FeaturesContent };

  return (
    <Section className="text-black flex flex-row justify-between">
      <div className="flex flex-col gap-gap_lg my-12">
        <h1 className="text-heading font-bold">{features2.title}</h1>
        <p className="text-body w-2/3">{features2.text}</p>
      </div>
      <Image
        src={features2.image}
        alt="feature_image"
        className="w-full h-auto rounded-lg"
        width={600}
        height={600}
        priority
      />
    </Section>
  );
};

export default Features;
