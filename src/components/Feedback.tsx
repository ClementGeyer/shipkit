"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { useContent } from "@/context/ContentContext";
import Testimonial from "./Testimonial";

const FeedbackText = ({ name, text, pfp_image }) => {
  return (
    <div className="lg:w-48 lg:h-40 md:w-36 md:h-32 w-16 h-20 bg-primary rounded-sm md:rounded-lg p-1 md:p-4 flex flex-col gap-1 md:gap-2 lg:gap-4">
      <div className="flex flex-row items-center justify-left gap-2">
        <div className="w-4 h-4 md:w-6 md:h-6 lg:w-8 lg:h-8 bg-default rounded-full relative">
          <Image
            src={pfp_image}
            alt="placeholder_feedbacktext_pfp"
            fill
            style={{ objectFit: "cover" }}
            className="rounded-full"
            sizes="(max-width: 640px) 1rem, (max-width: 1024px) 1.5rem, 2rem"
          />
        </div>
        <p className="text-[0.4rem] md:text-[0.75rem] lg:text-[1rem]">{name}</p>
      </div>
      <hr className="w-[60%]" />
      <p className="text-[0.3rem] md:text-[0.5rem] md:leading-normal lg:text-[0.75rem] opacity-60">
        {text}
      </p>
    </div>
  );
};

const FeedbackImage = ({ name, text, image_url, pfp_image }) => {
  return (
    <div className="lg:w-48 lg:h-64 md:w-36 md:h-48 w-16 h-28 bg-primary rounded-sm md:rounded-lg">
      <div className="w-full lg:h-24 md:h-20 h-10 relative">
        <Image
          src={image_url}
          alt="placeholder_feedbackimg"
          fill
          style={{ objectFit: "cover" }}
          className="rounded-t-sm md:rounded-t-lg"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority
        />
      </div>
      <div className="p-1 md:p-4 flex flex-col gap-1 md:gap-2 lg:gap-4">
        <div className="flex flex-row items-center justify-left gap-2">
          <div className="w-4 h-4 md:w-6 md:h-6 lg:w-8 lg:h-8 bg-default rounded-full relative">
            <Image
              src={pfp_image}
              alt="placeholder_feedbackimg_pfp"
              fill
              style={{ objectFit: "cover" }}
              className="rounded-full"
              sizes="(max-width: 640px) 1rem, (max-width: 1024px) 1.5rem, 2rem"
            />
          </div>
          <p className="text-[0.4rem] md:text-[0.75rem] lg:text-[1rem]">
            {name}
          </p>
        </div>
        <hr className="w-[60%]" />
        <p className="text-[0.3rem] md:text-[0.5rem] md:leading-normal lg:text-[0.75rem] opacity-70">
          {text}
        </p>
      </div>
    </div>
  );
};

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
      {/* <p className="text-xl text-primary">Wall of love</p> */}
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
          } else if (item.type === "image") {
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

      <div className="relative w-full overflow-hidden group">
        <div className="pointer-events-none absolute left-0 top-0 z-20 h-full w-6 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-20 h-full w-6 bg-gradient-to-l from-background to-transparent" />

        <div className="flex gap-4 md:gap-6 lg:gap-8 animate-scroll w-max group-hover:[animation-play-state:paused]">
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
    </section>
  );
};

export default Feedback;
