const FAQItem = ({ question, answer }) => {
  return (
    <div className="collapse bg-primary border collapse-arrow">
      <input type="radio" name="my-accordion-1" />
      <div className="collapse-title font-semibold">
        {question}
      </div>
      <div className="collapse-content text-sm">
        {answer}
      </div>
    </div>
  );
};

export default FAQItem;
