"use client";

import Section from "@/components/ui/Section";
import { useContent } from "@/context/ContentContext";
import ButtonLink from "@/components/ui/ButtonLink";
import Card from "@/components/ui/Card";
import { NavButton, MediaContent } from "@/types";
import Media from "@/components/ui/Media";

interface FeaturesItem {
  name: string;
  text: string;
  media: MediaContent;
  button: NavButton;
}

interface FeaturesContent {
  title: string;
  text: string;
  items: FeaturesItem[];
}

const Features2: React.FC = () => {
  const { features2 } = useContent() as { features2: FeaturesContent };

  return (
    <Section className="text-black text-center flex flex-col items-center gap-gap_md">
      <h1 className="text-heading font-bold">{features2.title}</h1>
      <p className="text-body xl:w-[60%]">{features2.text}</p>
      <div className="flex flex-row gap-gap_lg mt-8">
        {features2.items.map((item, idx) => (
          <Card key={idx} className="flex flex-col text-white" size="lg">
            <div className="w-full lg:h-36 h-24 relative rounded-t-sm md:rounded-t-lg overflow-hidden">
              <Media
                type={item.media.type}
                alt={item.media.alt}
                url={item.media.url}
              />
            </div>
            <div className="flex flex-col justify-between flex-grow p-4">
              <div className="flex flex-col gap-gap_sm">
                <h1 className="text-title">{item.name}</h1>
                <p className="opacity-60 text-small">{item.text}</p>
              </div>
              <div className="flex justify-end w-full">
                <ButtonLink
                  label={item.button.name}
                  href={item.button.link}
                  style="outline"
                  size="md"
                  invert
                />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
};

export default Features2;
