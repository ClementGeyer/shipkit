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
      <div className="lg:gap-gap_lg md:gap-gap_md gap-gap_xs flex flex-row mt-spacing_sm">
        {features2.items.map((item, idx) => (
          <Card key={idx} className="flex flex-col text-white" size="lg">
            <div className="w-full lg:h-36 md:h-24 h-16 relative overflow-hidden">
              <Media
                type={item.media.type}
                alt={item.media.alt}
                url={item.media.url}
                className="lg:rounded-t-lg rounded-t-md"
              />
            </div>
            <div className="flex flex-col justify-between flex-grow md:p-spacing_xs p-2 gap-gap_md">
              <div className="flex flex-col md:gap-gap_sm gap-gap_xs">
                <h1 className="lg:text-title text-body">{item.name}</h1>
                <p className="opacity-60 md:text-small text-extraSmall">{item.text}</p>
              </div>
              <div className="lg:mt-spacing_xs flex md:justify-end justify-center w-full">
                <ButtonLink
                  label={item.button.name}
                  href={item.button.link}
                  style="outline"
                  invert
                  size="sm"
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
