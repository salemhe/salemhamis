"use client";
import { gsap, useGSAP, SplitText } from "@/lib/gsap";
import Image from "next/image";
import React, { useRef } from "react";

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      // TEXT SPLIT ANIMATION
      const split = SplitText.create(".hero-text", {
        type: "words",
      });

      gsap.fromTo(
        split.words,
        {
          opacity: 0,
          y: 10,
          filter: "blur(10px)",
        },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.04,
        }
      );

      // TITLE ANIMATION
      const el = heroRef.current?.querySelector(".hero-title");
      if (!el) return;

      gsap.fromTo(
        el,
        {
          opacity: 0,
          y: 20,
          letterSpacing: "0.2em",
        },
        {
          opacity: 1,
          y: 0,
          letterSpacing: "0.02em",
          duration: 1,
          delay: 0.3,
          ease: "power3.out",
        }
      );

      // IMAGE BREATH EFFECT
      gsap.to(".hero-avatar", {
        scale: 1.05,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      return () => {
        split.revert();
      };
    },
    { scope: heroRef }
  );

  return (
    <section ref={heroRef} className="pt-24 pb-16">
      <div className="container flex flex-col lg:flex-row items-center lg:items-start gap-10">

        {/* IMAGE */}
        <div className="flex-shrink-0">
          <div className="hero-avatar w-28 h-28 lg:w-36 lg:h-36 rounded-full overflow-hidden border border-neutral-200 shadow-sm">
            <Image
              src="/images/hero-img.jpg"
              alt="Salem Hamis"
              width={200}
              height={200}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* TEXT */}
        <div className="text-center lg:text-left space-y-5 max-w-2xl">

          {/* TITLE */}
          <h1 className="font-poppins font-extrabold text-4xl lg:text-6xl leading-tight text-neutral-900">
            Salem Hamis{" "}
            <span
              className="hero-title inline-block"
              style={{
                WebkitTextStroke: "1px #171717",
                WebkitTextFillColor: "white",
              }}
            >
              Fullstack Developer
            </span>{" "}
            & MVP Builder
          </h1>

          {/* DESCRIPTION */}
          <p className="hero-text text-neutral-600 leading-relaxed">
            I design and build fast, scalable web applications and MVPs for founders and businesses.
            My focus is turning ideas into real, usable products with clean UI, strong architecture, and performance at the core.
          </p>

          {/* CTA */}
          <div className="pt-2">
            <a
              href="#projects"
              className="
                group inline-flex items-center gap-2
                text-base font-semibold
                text-neutral-900
              "
            >
              <span className="relative">
                View my work

                <span className="
                  absolute left-0 -bottom-1 w-0 h-[1px]
                  bg-neutral-900
                  group-hover:w-full
                  transition-all duration-300
                " />
              </span>

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}