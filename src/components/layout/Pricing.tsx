"use client";

import { useContent } from "@/context/ContentContext";
import React, { useState } from "react";
import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import { Switch } from "@headlessui/react";

interface PricingContent {
  title: string;
  description: string;
  plans: {
    name: string;
    description: string;
    priceMonth: string;
    priceYear: string;
    features: string[];
    primary?: boolean;
    button: {
      name: string;
      link: string;
    };
  }[];
}

const Pricing: React.FC = () => {
  const { pricing } = useContent() as { pricing: PricingContent };

  const [enabled, setEnabled] = useState(false);

  return (
    <Section>
      <h1 className="mb-title text-center text-heading font-bold text-black">
        {pricing.title}
      </h1>

      <div className="flex flex-row justify-center mb-title gap-element">
        <p className="text-body text-black">Monthly</p>
        <Switch
          checked={enabled}
          onChange={setEnabled}
          className={`group inline-flex h-6 w-11 items-center rounded-full transition ${
            enabled ? "bg-primary" : "bg-gray-300"
          }`}
        >
          <span
            className={`size-4 rounded-full bg-white transition ${
              enabled ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </Switch>
        <p className="text-body text-black">Yearly</p>
      </div>

      <div className="flex flex-row w-full justify-center items-center gap-element">
        {pricing.plans.map((item, idx) => (
          <Card outline={!item.primary} key={idx} className="p-6">
            <div className="mb-title">
              <h2 className="text-heading">{item.name}</h2>
              <p className="text-xs opacity-70 ml-2">{item.description}</p>
            </div>
            <div className="flex flex-col gap-element mb-title">
              {item.features.map((feature, featureIdx) => (
                <p key={featureIdx} className="text-body">
                  {feature}
                </p>
              ))}
            </div>
            <div className="flex flex-col gap-element">
              <p className="text-heading">
                <b>{enabled ? item.priceYear : item.priceMonth}</b>{" "}
                <span className="text-body">/ Month</span>
              </p>
              <Button label={item.button.name} href={item.button.link} outline />
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
};

export default Pricing;
