"use client";

import Section from "@/components/ui/Section";
import { useContent } from "@/context/ContentContext";
import ButtonLink from "@/components/ui/ButtonLink";
import Card from "@/components/ui/Card";
import { NavButton, MediaContent } from "@/types";
import Media from "@/components/ui/Media";

interface FeatureItem {
  name: string;
  text: string;
  media: MediaContent;
  button: NavButton;
}

interface FeaturesContent {
  title: string;
  text: string;
  items: FeatureItem[];
}

const FeaturesMultiple: React.FC = () => {
  const { featuresmultiple } = useContent() as { featuresmultiple: FeaturesContent };

  return (
    <Section className="text-black text-center flex flex-wrap flex-col justify-center items-center gap-gap_sm">
      <h1 className="text-heading font-bold">{featuresmultiple.title}</h1>
      <p className="text-body xl:w-[60%] mb-spacing_xs">{featuresmultiple.text}</p>
      <div className="lg:gap-gap_lg md:gap-gap_md gap-gap_xs flex flex-wrap justify-center items-center">
        {featuresmultiple.items.map((item, idx) => (
          <Card key={idx} className="flex flex-col text-white" size="lg">
            <Media
              type={item.media.type}
              alt={item.media.alt}
              url={item.media.url}
              className="lg:rounded-t-lg rounded-t-md"
            />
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

export default FeaturesMultiple;
