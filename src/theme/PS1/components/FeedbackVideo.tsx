"use client";
import { useState } from "react";
import ReactPlayer from "react-player";

const FeedbackVideo = ({ text, video_url }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  return (
    <div 
      className="relative w-16 h-24 md:w-36 md:h-60 lg:w-48 lg:h-80 bg-primary rounded-sm md:rounded-lg overflow-hidden" 
      onClick={togglePlay}
    >
      <div className="absolute top-[-25px] right-[-5px] bottom-[-50px] left-[0px]">
        <ReactPlayer
          url={video_url}
          playing={isPlaying}
          loop
          muted
          playsinline
          width="100%"
          height="100%"
          className="absolute inset-0"
          style={{ objectFit: "cover" }}
        />
      </div>

      <div className="absolute inset-0 bg-black bg-opacity-30"></div>

      <div className="relative p-1 md:p-4 flex flex-col gap-1 md:gap-2 lg:gap-4 h-full justify-end text-white">
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-0">
            <button className="text-white text-md md:text-4xl rounded-full w-16 h-16">
              ▶
            </button>
          </div>
        )}

        <hr className="w-[60%] border-white" />
        <p className="text-[0.3rem] md:text-[0.5rem] md:leading-normal lg:text-[0.75rem]">{text}</p>
      </div>
    </div>
  );
};

export default FeedbackVideo;
