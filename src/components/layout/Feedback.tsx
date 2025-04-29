"use client";

import { useState, useEffect } from "react";
import { useContent } from "@/context/ContentContext";
import { FeedbackText, FeedbackImage } from "@/components/ui/FeedbackElements";
import Section from "@/components/ui/Section";
import { Media } from "@/types";

interface FeedbackContent {
  type: "text" | "image";
  name: string;
  text: string;
  media: Media;
  description?: string;
}

const Feedback: React.FC = () => {
  const { feedbacks } = useContent() as { feedbacks: FeedbackContent[] };
  const [shuffledFeedbacks, setShuffledFeedbacks] = useState<FeedbackContent[]>(feedbacks);

  useEffect(() => {
    const array = [...feedbacks];
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    setShuffledFeedbacks(array);
  }, [feedbacks]);

  return (
    <Section>
      <div className="flex flex-wrap justify-center items-center gap-gap_md lg:gap-gap_lg">
        {shuffledFeedbacks.map((item, idx) => {
          if (item.type === "text") {
            return (
              <FeedbackText
                key={idx}
                name={item.name}
                text={item.text}
                pfp_image={item.media.pfp}
              />
            );
          }
          if (item.type === "image" && item.media.url) {
            return (
              <FeedbackImage
                key={idx}
                name={item.name}
                text={item.text}
                image_url={item.media.url}
                pfp_image={item.media.pfp}
              />
            );
          }
          return null;
        })}
      </div>
    </Section>
  );
};

export default Feedback;
