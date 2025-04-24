import Image from "next/image";
import { ReactNode } from "react";

interface FeedbackBaseProps {
  name: string;
  text: string;
  pfp_image: string;
  children?: ReactNode;
}

interface FeedbackTextProps extends FeedbackBaseProps {}

export const FeedbackText: React.FC<FeedbackTextProps> = ({ name, text, pfp_image }) => {
  return (
    <div className="lg:w-48 lg:h-40 md:w-36 w-28 h-36 bg-primary rounded-md md:rounded-lg p-spacing_xs flex flex-col gap-gap_sm lg:gap-gap_md">
      <div className="flex flex-row items-center justify-left gap-gap_sm">
        <div className="w-4 h-4 md:w-6 md:h-6 lg:w-8 lg:h-8 bg-default rounded-full relative">
          <Image
            src={pfp_image}
            alt={`${name}'s profile`}
            fill
            style={{ objectFit: "cover" }}
            className="rounded-full"
            sizes="(max-width: 640px) 1rem, (max-width: 1024px) 1.5rem, 2rem"
          />
        </div>
        <p className="md:text-body text-small">{name}</p>
      </div>
      <hr className="w-[60%]" />
      <p className="md:text-small text-extraSmall opacity-60">{text}</p>
    </div>
  );
};

interface FeedbackImageProps extends FeedbackBaseProps {
  image_url: string;
}

export const FeedbackImage: React.FC<FeedbackImageProps> = ({
  name,
  text,
  image_url,
  pfp_image,
}) => {
  return (
    <div className="lg:w-48 lg:h-64 md:w-36 w-28 h-48 bg-primary rounded-md md:rounded-lg">
      <div className="w-full lg:h-24 h-16 relative">
        <Image
          src={image_url}
          alt={`Feedback from ${name}`}
          fill
          style={{ objectFit: "cover" }}
          className="rounded-t-sm md:rounded-t-lg"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority
        />
      </div>
      <div className="p-spacing_xs flex flex-col gap-gap_sm lg:gap-gap_md">
        <div className="flex flex-row items-center justify-left gap-gap_sm">
          <div className="w-4 h-4 md:w-6 md:h-6 lg:w-8 lg:h-8 bg-default rounded-full relative">
            <Image
              src={pfp_image}
              alt={`${name}'s profile`}
              fill
              style={{ objectFit: "cover" }}
              className="rounded-full"
              sizes="(max-width: 640px) 1rem, (max-width: 1024px) 1.5rem, 2rem"
            />
          </div>
          <p className="md:text-body text-small">{name}</p>
        </div>
        <hr className="w-[60%]" />
        <p className="md:text-small text-extraSmall opacity-70">{text}</p>
      </div>
    </div>
  );
};

interface TestimonialProps extends FeedbackBaseProps {
  description?: string;
}

export const Testimonial: React.FC<TestimonialProps> = ({
  name,
  text,
  pfp_image,
  description,
}) => {
  return (
    <div className="flex flex-col justify-around h-[30vh] md:h-[35vh] lg:h-[40vh] min-w-36 max-w-36 md:min-w-48 md:max-w-48 lg:min-w-72 lg:max-w-72 bg-primary rounded-md md:rounded-lg p-spacing_xs gap-gap_md">
      <div className="flex items-start gap-gap_xs text-white">
        <div className="relative w-12 h-12">
          <Image
            src="/quotes.svg"
            alt="Opening quote"
            fill
            className="object-contain rotate-180 invert"
          />
        </div>
        <p className="md:text-body text-small text-center">{text}</p>
        <div className="relative w-12 h-12">
          <Image
            src="/quotes.svg"
            alt="Closing quote"
            fill
            className="object-contain invert"
          />
        </div>
      </div>
      <div className="flex flex-col items-center gap-gap_sm">
        <div className="w-8 h-8 md:w-12 md:h-12 lg:w-16 lg:h-16 bg-default rounded-full relative">
          <Image
            src={pfp_image}
            alt={`${name}'s profile`}
            fill
            style={{ objectFit: "cover" }}
            className="rounded-full"
            sizes="(max-width: 640px) 2rem, (max-width: 1024px) 3rem, 4rem"
          />
        </div>
        <div className="text-center">
          <p className="text-body">{name}</p>
          {description && <p className="text-small opacity-60">{description}</p>}
        </div>
      </div>
    </div>
  );
};
