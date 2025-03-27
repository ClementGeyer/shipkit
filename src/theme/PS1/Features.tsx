"use client"
import { useContent } from "@/context/ContentContext";

const Features = () => {
    const { features } = useContent();

    return(
        <section className="px-72 text-black text-center flex flex-col items-center">
            <div className="flex w-[80%] items-left gap-16 mb-12">
                <span className="cursor-pointer hover:text-primary">{features[0].name}</span>
                <span className="cursor-pointer hover:text-primary">{features[1].name}</span>
                <span className="cursor-pointer hover:text-primary">{features[2].name}</span>
            </div>
            <div className="flex h-[60vh] w-full bg-primary rounded-lg" />
        </section>
    )
}

export default Features;