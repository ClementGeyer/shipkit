import { ReactNode } from "react";

export interface Media {
  pfp: string;
  url?: string;
}

export interface FeedbackBaseProps {
  name: string;
  text: string;
  pfp_image: string;
  children?: ReactNode;
}

export interface FeedbackTextProps extends FeedbackBaseProps {}
export interface FeedbackImageProps extends FeedbackBaseProps {
  image_url: string;
}
export interface TestimonialProps extends FeedbackBaseProps {
  description?: string;
}

export interface FeedbackItem {
  type?: "text" | "image";
  name: string;
  text: string;
  media: Media;
  description?: string;
}
