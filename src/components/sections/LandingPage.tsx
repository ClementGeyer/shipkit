import React from "react";
import ButtonLink from "@/components/ui/ButtonLink";
import Section from "@/components/ui/Section";
import Card from "../ui/Card";
import Image from "next/image";
import feature1 from "../../../public/feature_sample1.png"
import feature2 from "../../../public/stockholm.jpg"
import feature3 from "../../../public/feature_sample3.png"

const LandingPage: React.FC = () => {
  return (
    <>
      <Section>
        <h1 className="text-center text-heading text-black mb-cta">
          Build Limitless Web Experiences Without Touching a Line of Code.
        </h1>

        <div className="w-full flex flex-col justify-between items-center">
          <p className="text-center text-body text-black mb-1">
            Empowering over <b>50,000+</b> creators worldwide — from solo
            founders to enterprise teams. Join them today.
          </p>
          <div className="flex gap-cta mt-1">
            <ButtonLink label="Try it for free" href="#" style="outline" />
            <ButtonLink label="Live playground" href="#" style="primary" />
          </div>
        </div>
      </Section>
      <Section>
        <h2 className="text-heading text-center text-black mb-cta">Features</h2>
        <div className="flex flex-row justify-around text-black text-center">
          <Card outline>
            <div className="flex flex-col items-center gap-element">
              <Image
                alt="image"
                src={feature1}
                style={{
                  maxWidth: '50%',
                  height: 'auto',
                }}
              />
              <h3 className="text-heading">Feature 1</h3>
              <p className="text-body">Description of the first feature</p>
            </div>
          </Card>
          <Card outline>
            <div className="flex flex-col items-center gap-element">
              <Image
                alt="image"
                src={feature2}
                style={{
                  maxWidth: '100%',
                  height: 'auto',
                  borderTopLeftRadius: '8px',
                  borderTopRightRadius: '8px',
                }}
              />
              <h3 className="text-heading">Feature 1</h3>
              <p className="text-body p-element">Empowering over 50,000+ creators worldwide — from solo founders to enterprise teams. Join them today. and description of first features</p>
            </div>
          </Card>
          <Card outline>
            <div className="flex flex-col items-center gap-element">
              <Image
                alt="image"
                src={feature3}
                style={{
                  maxWidth: '50%',
                  height: 'auto',
                }}
              />
              <h3 className="text-heading">Feature 1</h3>
              <p className="text-body">Description of the first feature</p>
            </div>
          </Card>
        </div>
      </Section>
    </>
  );
};

export default LandingPage;
