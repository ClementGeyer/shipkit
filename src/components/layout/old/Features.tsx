"use client";

import { useState } from "react";
import Image from "next/image";
import { useContent } from "@/context/ContentContext";
import Button from "../../ui/old/Button";
import { Section } from "../../ui/Section";

interface Item {
  name: string;
  image: string;
  text: string;
}

interface Feature {
  name: string;
  items: Item[];
}

interface FeatureItemProps {
  feature: Feature & { item: Item };
  handleItemChange: (item: Item) => void;
  selectedItem: Item;
}

const FeatureItem: React.FC<FeatureItemProps> = ({
  feature,
  handleItemChange,
  selectedItem,
}) => {
  return (
    <div className="flex flex-col xl:flex-row justify-around md:h-[60vh] h-[70vh] bg-primary rounded-lg 2xl:mx-spacing_lg xl:py-spacing_md py-spacing_xs gap-gap_md">
      <div className="flex flex-row xl:flex-col md:flex-1 w-full items-center justify-around md:gap-gap_md">
        {feature.items.map((item, idx) => (
          <Button
            key={idx}
            label={item.name}
            style={item === selectedItem ? "primary" : "outline"}
            invert
            onClick={() => handleItemChange(item)}
          />
        ))}
      </div>
      <div className="flex md:flex-row flex-col justify-between items-center h-[75%]">
        <div className="flex flex-1 justify-center px-spacing_sm">
          <p className="text-body text-left text-white px-spacing_xs">
            {feature.item.text}
          </p>
        </div>
        <div className="relative w-full aspect-square lg:max-w-md max-w-[18rem]">
          <Image
            src={feature.item.image}
            alt={feature.item.name}
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>
    </div>
  );
};

const Features: React.FC = () => {
  const { features_old } = useContent() as { features_old: Feature[] };
  const [selectedFeature, setSelectedFeature] = useState<Feature>(features_old[0]);
  const [selectedItem, setSelectedItem] = useState<Item>(selectedFeature.items[0]);

  const handleFeatureChange = (feature: Feature) => {
    setSelectedFeature(feature);
    setSelectedItem(feature.items[0]);
  };

  const handleItemChange = (item: Item) => {
    setSelectedItem(item);
  };

  return (
    <Section className="text-black text-center flex flex-col items-center">
      <div className="flex w-[80%] items-left gap-gap_lg mb-spacing_xs md:mb-spacing_sm">
        {features_old.map((feature, index) => (
          <span
            key={index}
            className={`cursor-pointer hover:text-primary ${
              selectedFeature.name === feature.name
                ? "text-primary font-bold"
                : ""
            }`}
            onClick={() => handleFeatureChange(feature)}
          >
            {feature.name}
          </span>
        ))}
      </div>
      <FeatureItem
        feature={{ ...selectedFeature, item: selectedItem }}
        handleItemChange={handleItemChange}
        selectedItem={selectedItem}
      />
    </Section>
  );
};

export default Features;
