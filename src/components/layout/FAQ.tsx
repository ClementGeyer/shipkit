"use client";

import { useContent } from "@/context/ContentContext";
import { Section } from "../ui/Section";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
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

const FAQ: React.FC = () => {
  const { faq } = useContent() as { faq: FAQItem[] };

  return (
    <Section className="flex flex-col items-center gap-spacing_xs lg:mx-spacing_lg">
      {faq.map((item, index) => (
        <FAQItem key={index} question={item.question} answer={item.answer} />
      ))}
    </Section>
  );
};

export default FAQ;
