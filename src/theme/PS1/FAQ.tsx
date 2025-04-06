"use client"
import { useContent } from "@/context/ContentContext";
import FAQItem from "@/theme/PS1/components/FAQItem";

const FAQ = () => {
  const { faq } = useContent();

  return (
    <section className="xl:px-72 lg:px-42 md:px-20 px-6 my-12 flex flex-col items-center gap-4">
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
    </section>
  );
};

export default FAQ;
