"use client";

import { useState, useEffect } from "react";
import { useContent } from "@/context/ContentContext";
import { Testimonial } from "@/components/ui/FeedbackElements";
import { Section } from "../ui/Section";

interface Media {
  pfp: string;
  url?: string;
}

interface FeedbackItem {
  name: string;
  text: string;
  media: Media;
  description?: string;
}

const Feedback2: React.FC = () => {
  const { feedbacks } = useContent() as { feedbacks?: FeedbackItem[] };
  const [shuffledFeedbacks, setShuffledFeedbacks] = useState<FeedbackItem[]>([]);

  useEffect(() => {
    if (!feedbacks) return;
    
    const array = [...feedbacks];
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    setShuffledFeedbacks(array);
  }, [feedbacks]);

  return (
    <Section>
      <div className="relative w-full overflow-hidden group">
        <div className="pointer-events-none absolute left-0 top-0 z-20 h-full w-6 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-20 h-full w-6 bg-gradient-to-l from-background to-transparent" />

        <div className="flex gap-gap_md lg:gap-gap_lg animate-scroll w-max group-hover:[animation-play-state:paused]">
          {shuffledFeedbacks.map((item, idx) => (
            <Testimonial
              key={idx}
              name={item.name}
              text={item.text}
              pfp_image={item.media.pfp}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Feedback2;
