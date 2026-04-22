"use client";
import { gsap, useGSAP, SplitText } from "@/lib/gsap";
import Image from "next/image";
import React, { useRef } from "react";
import { aboutItems } from "@/data/data";
import { ExperienceIcon, ProjectsIcon, ClientsIcon } from "@/components/About-icons";

const iconMap: Record<number, React.ReactNode> = {
  1: <ExperienceIcon />,
  2: <ProjectsIcon />,
  3: <ClientsIcon />,
};

export default function About() {
  const aboutRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const textSplit = SplitText.create(".about-text", {
        type: "words,lines",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top center",
          markers: false,
        },
      });

      tl.fromTo(
        textSplit.words,
        { willChange: "opacity", opacity: 0, filter: "blur(20px)" },
        {
          ease: "power2.inOut",
          opacity: 1,
          filter: "blur(0px)",
          stagger: { each: 0.02, from: "start" },
        }
      );

      return () => {
        textSplit.revert();
        tl.kill();
      };
    },
    { scope: aboutRef }
  );

  return (
    <section ref={aboutRef} className="py-20 border-t border-neutral-200">
      <div className="container space-y-14">
        {/* Header */}
        <div className="space-y-3">
          <div className="text-4xl lg:text-7xl font-bold flex items-center font-poppins">
            <span>Abo</span>
            {/* <Image
              src="/images/about-page.icon.png"
              alt="About icon"
              width={512}
              height={512}
              className="size-14 inline-block shrink-0"
            /> */}
            <span>ut me</span>
          </div>

          <p className="about-text">
            I'm a fullstack developer who enjoys building thoughtful digital products.
            My focus is on clean interfaces, scalable architecture, and smooth user
            experiences across web app platforms. I care about how things work
            just as much as how they feel.
          </p>
        </div>

        {/* Items */}
        <div className="border-t border-neutral-300">
          {aboutItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row items-center gap-8 border-b border-neutral-300 py-2"
            >
              {/* SVG Icon */}
              <div className="size-24 flex items-center justify-center shrink-0">
                {iconMap[item.id]}
              </div>

              <div>
                <h3 className="about-text text-4xl font-bold uppercase">
                  {item.title}
                </h3>
                <p className="about-text">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}