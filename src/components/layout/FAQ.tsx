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
    <div className="collapse bg-primary border collapse-arrow rounded-custom">
      <input type="radio" name="my-accordion-1" />
      <div className="text-body collapse-title font-semibold">{question}</div>
      <div className="text-body collapse-content">{answer}</div>
    </div>
  );
};

const FAQ: React.FC = () => {
  const { faq } = useContent() as { faq: FAQContent };

  return (
    <Section className="flex flex-col items-center">
      <h1 className="text-black text-heading text-center font-bold mb-title">
        {faq.title}
      </h1>
      <div className="flex flex-col gap-element w-2/3">
        {faq.items.map((item, index) => (
          <FAQItem key={index} question={item.question} answer={item.answer} />
        ))}
      </div>
    </Section>
  );
};

export default FAQ;
