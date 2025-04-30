import { ReactNode } from "react";
import { MediaContent } from "@/types";

export interface FeedbackBaseProps {
  name: string;
  text: string;
  media_pfp: MediaContent;
  description?: string;
  children?: ReactNode;
}

export interface FeedbackTextProps extends FeedbackBaseProps {}

export interface FeedbackImageProps extends FeedbackBaseProps {
  media: MediaContent;
}

export type FeedbackItem = FeedbackTextProps | FeedbackImageProps;