"use client"
import { useContent } from "@/context/ContentContext";
import Button from "@/theme/UI/Button";
import Image from "next/image";

const FeatureItem = () => {
    const { features } = useContent();

    return(
        <div className="flex justify-around h-[60vh] w-full bg-primary rounded-lg py-24">
            <div className="flex flex-1  flex-col w-full items-center gap-4">
                <Button label="Stripe" /* onClick={() => } */ style="outline" invert />
                <Button label="Explanation" /* onClick={() => } */ style="primary" invert />
                <Button label="Why choose Stripe ?" /* onClick={() => } */ style="outline" invert />
            </div>
            <div className="flex flex-1 justify-center">
                <p className="text-left text-white px-8">{features[0].text}</p>
            </div>
            <div className="flex flex-[2]">
                <Image
                    src={features[0].image}
                    alt="placeholder_features"
                    width={1200}
                    height={1200}
                />
            </div>
        </div>
    )
}

export default FeatureItem;