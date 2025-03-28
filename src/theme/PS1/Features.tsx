"use client"
import { useContent } from "@/context/ContentContext";
import FeatureItem from "@/theme/PS1/components/FeatureItem";

const Features = () => {
    const { features } = useContent();

    return(
        <section className="px-72 text-black text-center flex flex-col items-center">
            <div className="flex w-[80%] items-left gap-16 mb-12">
                <span className="cursor-pointer hover:text-primary">{features[0].name}</span>
                <span className="cursor-pointer hover:text-primary">{features[1].name}</span>
                <span className="cursor-pointer hover:text-primary">{features[2].name}</span>
            </div>
            <FeatureItem />
        </section>
    )
}

export default Features;