// components/FAQ.tsx
'use client';
import React from 'react';

type FAQItemProps = {
  title: string;
  detail: string;
};

{/* TODO: FAQ styling */}
const FAQItem = ({ title, detail }: FAQItemProps) => {
  return (
    <div className='collapse bg-base-100 my-5'>
      <input type="radio" name="collapse" />
      <div className="collapse-title">
        {title}
      </div>
      <div className="collapse-content">
        <p>{detail}</p>
      </div>
    </div>
  );
};

const FAQ = () => {
  return (
    <section className="p-20">
      <FAQItem title="Question 1" detail="Lorem ipsum dolor sit amet..." />
      <FAQItem title="Question 2" detail="Lorem ipsum dolor sit amet..." />
      <FAQItem title="Question 3" detail="Lorem ipsum dolor sit amet..." />
      <FAQItem title="Question 4" detail="Lorem ipsum dolor sit amet..." />
    </section>
  );
};

export default FAQ;