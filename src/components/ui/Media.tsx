"use client";

import Image from "next/image";
import { MediaContent } from "@/types";

interface MediaProps extends MediaContent {
  layout?: "fill" | "intrinsic";
  objectFit?: "cover" | "contain";
  className?: string;
}

const Media: React.FC<MediaProps> = ({
  type,
  alt = "",
  url,
  layout = "fill",
  objectFit = "cover",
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
        className={`w-full h-full object-${objectFit} ${className}`}
        src={url}
      />
    );
  }

  if (type === "image") {
    if (layout === "fill") {
      return (
        <Image
          src={url}
          alt={alt}
          fill
          className={`object-${objectFit} ${className}`}
          priority
          sizes="100vw"
        />
      );
    }

    return (
      <Image
        src={url}
        alt={alt}
        width={600}
        height={400}
        className={`object-${objectFit} ${className}`}
        priority
      />
    );
  }

  return null;
};

export default Media;
