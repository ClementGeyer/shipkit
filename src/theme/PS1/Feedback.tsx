"use client";
import { useState, useEffect } from "react";
import { useContent } from "@/context/ContentContext";
import FeedbackImage from "@/theme/PS1/components/FeedbackImage";
import FeedbackText from "@/theme/PS1/components/FeedbackText";
import Testimonial from "./Testimonial";

const Feedback = () => {
  const { feedbacks } = useContent();

  const [shuffledFeedbacks, setShuffledFeedbacks] = useState(feedbacks);

  useEffect(() => {
    const array = [...feedbacks];
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    setShuffledFeedbacks(array);
  }, [feedbacks]);

  return (
    <section className="xl:px-72 lg:px-42 md:px-20 px-6 my-12">
      {/* <p className="text-xl text-primary">Wall of love</p> */ }
      <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 lg:gap-8">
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
          else if (item.type === "image") {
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

      <div className="flex flex-row overflow-scroll gap-4 md:gap-6 lg:gap-8">
        {shuffledFeedbacks.map((item, idx) => {
          if (item.type === "text") {
            return (
              <Testimonial
                key={idx}
                name={item.name}
                text={item.text}
                pfp_image={item.media.pfp}
              />
            )
          }
        })}
      </div>
    </section>
  );
};

export default Feedback;
