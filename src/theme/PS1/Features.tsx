"use client";
import { useState } from "react";
import { useContent } from "@/context/ContentContext";
import FeatureItem from "@/theme/PS1/components/FeatureItem";

interface Feature {
  name: string;
  items: Item[];
}

interface Item {
  name: string;
  image: string;
  text: string;
}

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
        <section className="xl:px-72 lg:px-42 md:px-20 px-6 my-4 md:my-12 text-black text-center flex flex-col items-center">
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
        </section>
    );
};

export default Features;
