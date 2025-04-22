"use client"
import { useContent } from "@/context/ContentContext";
import { Section } from "../Section";

const FAQItem = ({ question, answer }) => {
  return (
    <div className="collapse bg-primary border collapse-arrow">
      <input type="radio" name="my-accordion-1" />
      <div className="md:text-body text-small collapse-title font-semibold">
        {question}
      </div>
      <div className="md:text-body text-small collapse-content">
        {answer}
      </div>
    </div>
  );
};

const FAQ = () => {
  const { faq } = useContent();

  return (
    <Section className="flex flex-col items-center gap-spacing_xs lg:mx-spacing_lg">
      <FAQItem
        question={faq[0].question}
        answer={faq[0].answer}
      />
      <FAQItem
        question={faq[1].question}
        answer={faq[1].answer}
      />
      <FAQItem
        question={faq[2].question}
        answer={faq[2].answer}
      />
      <FAQItem
        question={faq[3].question}
        answer={faq[3].answer}
      />
    </Section>
  );
};

export default FAQ;
