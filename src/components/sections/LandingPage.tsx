import React from "react";
import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import Card from "../ui/Card";
import Image from "next/image";
import feature1 from "../../../public/feature_sample1.png";
import feature2 from "../../../public/stockholm.jpg";
import feature3 from "../../../public/feature_sample3.png";

const LandingPage: React.FC = () => {
  return (
    <>
      <Section>
        <h1 className="text-center text-heading text-black mb-title font-bold">
          Build Limitless Web Experiences Without Touching a Line of Code.
        </h1>

        <div className="w-full flex flex-col justify-between items-center">
          <p className="text-center text-body text-black">
            Empowering over <b>50,000+</b> creators worldwide — from solo
            founders to enterprise teams. Join them today.
          </p>
          <div className="flex gap-element">
            <Button label="Try it for free" outline />
            <Button label="Live playground" />
          </div>
        </div>
      </Section>
      <Section>
        <h2 className="text-heading text-center text-black mb-title font-bold">
          Features
        </h2>
        <div className="flex flex-row justify-center gap-element text-black text-center">
          <Card outline>
            <div className="flex flex-col items-center">
              <Image
                alt="image"
                src={feature2}
                className="rounded-tl-custom rounded-tr-custom w-full h-auto"
              />
              <h3 className="text-heading">Feature 1</h3>
              <p className="text-body p-4">
                Empowering over 50,000+ creators worldwide — from solo founders
                to enterprise teams. Join them today. and description of first
                features
              </p>
            </div>
          </Card>
          <Card outline>
            <div className="flex flex-col items-center">
              <Image
                alt="image"
                src={feature2}
                className="rounded-tl-custom rounded-tr-custom w-full h-auto"
              />
              <h3 className="text-heading">Feature 1</h3>
              <p className="text-body p-4">
                Empowering over 50,000+ creators worldwide — from solo founders
                to enterprise teams. Join them today. and description of first
                features
              </p>
            </div>
          </Card>
          <Card outline>
            <div className="flex flex-col items-center">
              <Image
                alt="image"
                src={feature2}
                className="rounded-tl-custom rounded-tr-custom w-full h-auto"
              />
              <h3 className="text-heading">Feature 1</h3>
              <p className="text-body p-4">
                Empowering over 50,000+ creators worldwide — from solo founders
                to enterprise teams. Join them today. and description of first
                features
              </p>
            </div>
          </Card>
        </div>
      </Section>
    </>
  );
};

export default LandingPage;
