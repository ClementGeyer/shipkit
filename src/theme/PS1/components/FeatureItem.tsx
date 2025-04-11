import Button from "@/theme/UI/Button";
import Image from "next/image";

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
        <div className="flex flex-col md:flex-row justify-around h-[60vh] w-full bg-primary rounded-lg xl:py-24 p-6 gap-4">
            <div className="flex flex-1 flex-row md:flex-col w-full items-center gap-4">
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
                <p className="text-left text-white px-8 md:text-[1rem]">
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

export default FeatureItem;
