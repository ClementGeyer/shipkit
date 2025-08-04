"use client";

import React, { useState } from "react";
import Section from "@/components/ui/Section";
import { useContent } from "@/context/ContentContext";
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

const Features3: React.FC = () => {
  const { featuresmultiple } = useContent() as {
    featuresmultiple: FeaturesContent;
  };

  const [selectedItem, setSelectedItem] = useState(0);

  return (
    <Section className="text-black flex flex-wrap flex-col justify-center items-center">
      <h1 className="text-heading text-center font-bold mb-title">
        {featuresmultiple.title}
      </h1>
      <div className="flex flex-row gap-section">
        <div className="flex flex-col justify-center">
          {featuresmultiple.items.map((item, idx) => (
            <div key={idx} className={`flex flex-row gap-element cursor-pointer ${selectedItem === idx ? "bg-gray-200" : ""}`} onClick={() => setSelectedItem(idx)}>
              <hr className={`w-1 h-full ${selectedItem === idx ? "bg-primary" : "bg-gray-200"}`} />
              <div className="flex flex-col py-8">
                <h3 className="text-heading">{item.name}</h3>
                <p className="text-body">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center w-[80%]">
          {featuresmultiple.items[selectedItem] && (
            <Image
              alt="image"
              src={feature2}
              className="rounded-custom w-full h-auto"
            />
          )}
        </div>
      </div>
    </Section>
  );
};

export default Features3;
