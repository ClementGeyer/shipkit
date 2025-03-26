import FeedbackImage from "@/theme/PS1/components/FeedbackImage";
import FeedbackText from "@/theme/PS1/components/FeedbackText";
import FeedbackVideo from "@/theme/PS1/components/FeedbackVideo";

const Feedback = () => {
  return (
    <section className="px-72 my-12 flex flex-row gap-8 justify-center">
      <div className="flex flex-col gap-8">
        <FeedbackVideo text="WebQuick helped me launch my business online effortlessly!" />
        <FeedbackImage
          name="Emma T."
          text="Thanks to WebQuick, I built my website effortlessly in no time! Highly recommended!"
        />
        <FeedbackText
          name="Lucas B."
          text="Sleek design, simple setup, and instant results. WebQuick is the best!"
        />
        <FeedbackImage
          name="Olivia P."
          text="From zero to a professional-looking website in under an hour. WebQuick is amazing!"
        />
      </div>
      <div className="flex flex-col gap-8">
        <FeedbackText
          name="Sophia L."
          text="WebQuick made website creation a breeze! No coding needed, just pure simplicity."
        />
        <FeedbackVideo text="Creating a website was never this easy!" />
        <FeedbackText
          name="David M."
          text="I never thought making a website could be this fast! WebQuick is a game changer!"
        />
        <FeedbackVideo text="I built my website in only 3 days..." />
      </div>
      <div className="flex flex-col gap-8">
        <FeedbackImage
          name="Michael S."
          text="WebQuick saved me so much time! Had my website ready in just 30 minutes!"
        />
        <FeedbackText
          name="David M."
          text="I never thought making a website could be this fast! WebQuick is a game changer!"
        />
        <FeedbackText
          name="David M."
          text="I never thought making a website could be this fast! WebQuick is a game changer!"
        />
        <FeedbackText
          name="David M."
          text="I never thought making a website could be this fast! WebQuick is a game changer!"
        />
        <FeedbackImage
          name="Michael S."
          text="WebQuick saved me so much time! Had my website ready in just 30 minutes!"
        />
      </div>
      <div className="flex flex-col gap-8">
        <FeedbackText
          name="David M."
          text="I never thought making a website could be this fast! WebQuick is a game changer!"
        />
        <FeedbackImage
          name="Michael S."
          text="WebQuick saved me so much time! Had my website ready in just 30 minutes!"
        />
        <FeedbackImage
          name="Michael S."
          text="WebQuick saved me so much time! Had my website ready in just 30 minutes!"
        />
        <FeedbackVideo text="I built my website in only 3 days..." />
      </div>
    </section>
  );
};

export default Feedback;
