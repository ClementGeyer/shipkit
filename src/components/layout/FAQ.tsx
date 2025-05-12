"use client";

import { useContent } from "@/context/ContentContext";
import Section from "@/components/ui/Section";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQContent {
  title: string;
  items: FAQItem[];
}

const FAQItem: React.FC<FAQItem> = ({ question, answer }) => {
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
  const { faq } = useContent() as { faq: FAQContent };

  return (
    <Section className="flex flex-col items-center gap-gap_xs xl:mx-spacing_lg">
      <h1 className="text-black text-heading text-center font-bold text-default mb-spacing_xs">
        {faq.title}
      </h1>
      {faq.items.map((item, index) => (
        <FAQItem key={index} question={item.question} answer={item.answer} />
      ))}
    </Section>
  );
};

export default FAQ;
