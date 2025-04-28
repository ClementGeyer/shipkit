"use client";

import { Section } from "../Section";
import { useContent } from "@/context/ContentContext";
import Image from "next/image";
import ButtonLink from "../components/ButtonLink";

interface Button {
  name: string;
  link: string;
}

interface Item {
  name: string;
  text: string;
  image: string;
  button: Button;
}

interface Features {
  title: string;
  text: string;
  items: Item[];
}

const Features: React.FC = () => {
  const { features } = useContent() as { features: Features };

  return (
    <Section className="text-black text-center flex flex-col items-center gap-gap_md">
      <h1 className="text-heading">{features.title}</h1>
      <p className="text-body xl:w-[60%]">{features.text}</p>
      <div className="flex flex-row gap-gap_lg">
        {features.items.map((item, idx) => (
          <div
            key={idx}
            className="mt-8 gap-gap_md w-60 h-72 bg-primary rounded-lg text-default"
          >
            <div className="w-full lg:h-24 h-16 relative">
              <Image
                src={item.image}
                alt="feature_image"
                fill
                style={{ objectFit: "cover" }}
                className="rounded-t-sm md:rounded-t-lg"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                priority
              />
            </div>
            <div className="flex flex-col items-center justify-between p-4 h-48">
              <div className="flex flex-col gap-gap_sm">
                <h1 className="font-bold text-body">{item.name}</h1>
                <p className="opacity-60 text-small">{item.text}</p>
              </div>
              <div className="flex justify-end w-full">
                <ButtonLink
                  label={item.button.name}
                  href={item.button.link}
                  style="outline"
                  size="small"
                  invert
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Features;
