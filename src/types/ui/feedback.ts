import { MediaContent } from "@/types";

export interface FeedbackItemProps {
  name: string;
  type: string;
  text: string;
  media_pfp: MediaContent;
  media?: MediaContent;
  description?: string;
}