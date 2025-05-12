import { MediaContent } from "@/types";

export interface TestimonialItemProps {
  name: string;
  type: string;
  text: string;
  media_pfp: MediaContent;
  media?: MediaContent;
  description?: string;
}