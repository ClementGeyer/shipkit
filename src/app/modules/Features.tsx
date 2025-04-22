"use client";
import { useState } from "react";
import Image from "next/image";
import { useContent } from "@/context/ContentContext";
import Button from "../components/Button";
import { Section } from "../Section";

interface Feature {
  name: string;
  items: Item[];
}

interface Item {
  name: string;
  image: string;
  text: string;
}

interface FeatureItemProps {
    feature: {
        name: string;
        items: Item[];
        item: Item;
    };
    handleItemChange: (item: Item) => void;
    selectedItem: Item;
}
  
const FeatureItem = ({ feature, handleItemChange, selectedItem }: FeatureItemProps) => {
    return (
        <div className="flex flex-col md:flex-row justify-around h-[60vh] bg-primary rounded-lg mx-spacing_lg py-spacing_md gap-gap_md">
            <div className="flex flex-1 flex-row md:flex-col w-full items-center gap-gap_md">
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
            <div className="flex flex-1 justify-center">
                <p className="text-body text-left text-white px-spacing_xs">
                    {feature.item.text}
                </p>
            </div>
            <div className="flex flex-[2]">
                <Image
                    src={feature.item.image}
                    alt={feature.item.name}
                    width={600}
                    height={600}
                />
            </div>
        </div>
    );
};
  

const Features = () => {
    const { features } = useContent();
    const [selectedFeature, setSelectedFeature] = useState<Feature>(features[0]);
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
            <div className="flex w-[80%] items-left gap-16 mb-4 md:mb-12">
                {features.map((feature, index) => (
                    <span
                        key={index}
                        className={`cursor-pointer hover:text-primary ${selectedFeature.name === feature.name ? "text-primary font-bold" : ""}`}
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
