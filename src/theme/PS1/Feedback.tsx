"use client";
import { useContent } from "@/context/ContentContext";
import FeedbackImage from "@/theme/PS1/components/FeedbackImage";
import FeedbackText from "@/theme/PS1/components/FeedbackText";
import FeedbackVideo from "@/theme/PS1/components/FeedbackVideo";

const Feedback = () => {
  const { feedback } = useContent();

  return (
    <section className="px-72 my-12 flex flex-row gap-8 justify-center">
      <div className="flex flex-col gap-8">
        <FeedbackVideo
          text={feedback.videos[0].text}
          video_url={feedback.videos[0].media.url}
        />
        <FeedbackImage
          name={feedback.images[0].name}
          text={feedback.images[0].text}
          image_url={feedback.images[0].media.url}
        />
        <FeedbackText
          name={feedback.texts[0].name}
          text={feedback.texts[0].text}
        />
        <FeedbackImage
          name={feedback.images[1].name}
          text={feedback.images[1].text}
          image_url={feedback.images[1].media.url}
        />
      </div>
      <div className="flex flex-col gap-8">
        <FeedbackText
          name={feedback.texts[1].name}
          text={feedback.texts[1].text}
        />
        <FeedbackVideo
          text={feedback.videos[1].text}
          video_url={feedback.videos[1].media.url}
        />
        <FeedbackText
          name={feedback.texts[2].name}
          text={feedback.texts[2].text}
        />
        <FeedbackVideo
          text={feedback.videos[2].text}
          video_url={feedback.videos[2].media.url}
        />
      </div>
      <div className="flex flex-col gap-8">
        <FeedbackImage
          name={feedback.images[2].name}
          text={feedback.images[2].text}
          image_url={feedback.images[2].media.url}
        />
        <FeedbackText
          name={feedback.texts[3].name}
          text={feedback.texts[3].text}
        />
        <FeedbackText
          name={feedback.texts[4].name}
          text={feedback.texts[4].text}
        />
        <FeedbackText
          name={feedback.texts[5].name}
          text={feedback.texts[5].text}
        />
        <FeedbackImage
          name={feedback.images[3].name}
          text={feedback.images[3].text}
          image_url={feedback.images[3].media.url}
        />
      </div>
      <div className="flex flex-col gap-8">
        <FeedbackText
          name={feedback.texts[6].name}
          text={feedback.texts[6].text}
        />
        <FeedbackImage
          name={feedback.images[4].name}
          text={feedback.images[4].text}
          image_url={feedback.images[4].media.url}
        />
        <FeedbackImage
          name={feedback.images[5].name}
          text={feedback.images[5].text}
          image_url={feedback.images[5].media.url}
        />
        <FeedbackVideo
          text={feedback.videos[3].text}
          video_url={feedback.videos[3].media.url}
        />
      </div>
    </section>
  );
};

export default Feedback;
