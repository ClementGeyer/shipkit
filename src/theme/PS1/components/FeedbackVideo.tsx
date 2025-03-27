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
      className="relative w-48 h-80 bg-primary rounded-lg overflow-hidden" 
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

      <div className="relative p-4 flex flex-col gap-4 h-full justify-end text-white">
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-0">
            <button className="text-white text-4xl rounded-full w-16 h-16">
              ▶
            </button>
          </div>
        )}

        <hr className="w-[60%] border-white" />
        <p className="text-xs">{text}</p>
      </div>
    </div>
  );
};

export default FeedbackVideo;
