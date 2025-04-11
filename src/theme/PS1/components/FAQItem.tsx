const FAQItem = ({ question, answer }) => {
  return (
    <div className="collapse bg-primary border collapse-arrow">
      <input type="radio" name="my-accordion-1" />
      <div className="collapse-title font-semibold text-[0.85rem] md:text-lg">
        {question}
      </div>
      <div className="collapse-content text-[0.6rem] md:text-xs">
        {answer}
      </div>
    </div>
  );
};

export default FAQItem;
