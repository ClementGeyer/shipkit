"use client";

import Section from "@/components/ui/Section";
import { useContent } from "@/context/ContentContext";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { NavButton, MediaContent } from "@/types";
import Image from "next/image";
import feature2 from "../../../public/stockholm.jpg";

interface FeatureItem {
  name: string;
  text: string;
  media: MediaContent;
  button: NavButton;
}

interface FeaturesContent {
  title: string;
  items: FeatureItem[];
}

const FeaturesMultiple: React.FC = () => {
  const { featuresmultiple } = useContent() as {
    featuresmultiple: FeaturesContent;
  };

  return (
    <Section className="text-black text-center flex flex-wrap flex-col justify-center items-center">
      <h1 className="text-heading font-bold mb-title">
        {featuresmultiple.title}
      </h1>
      <div className="flex flex-wrap gap-element justify-center items-center">
        {featuresmultiple.items.map((item, idx) => (
          <Card key={idx} className="flex flex-col text-white">
            <div className="flex flex-col items-center">
              <Image
                alt="image"
                src={feature2}
                className="rounded-tl-custom rounded-tr-custom w-full h-auto"
              />
              <h3 className="text-heading mt-1">Feature 1</h3>
              <div className="p-4">
                <p className="text-body mb-2">
                  Empowering over 50,000+ creators worldwide — from solo
                  founders to enterprise teams. Join them today. and description
                  of first features
                </p>
                <Button
                  label={item.button.name}
                  href={item.button.link}
                  outline
                  className="text-white"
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
