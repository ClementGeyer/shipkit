"use client";

import Image from "next/image";
import { MediaContent } from "@/types";

interface MediaProps extends MediaContent {
  className?: string;
}

const Media: React.FC<MediaProps> = ({
  type,
  alt = "",
  url,
  className = "",
}) => {
  if (!url) return null;

  if (type === "video") {
    return (
      <video
        autoPlay
        loop
        muted
        playsInline
        className={`w-full h-full object-cover ${className}`}
        src={url}
      />
    );
  }

  if (type === "image") {
      return (
        <Image
          src={url}
          alt={alt}
          fill
          className={`w-full h-full object-cover ${className}`}
          priority
          sizes="100vw"
        />
      );
    }

  return null;
};

export default Media;
