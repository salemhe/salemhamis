"use client";
import { gsap, useGSAP } from "@/lib/gsap";
import Image from "next/image";
import { projects } from "@/data/data";
import Link from "next/link";
import { RiGlobalLine } from "@remixicon/react";
import { useRef } from "react";

export default function Projects() {
  const projectsRef = useRef<HTMLElement | null>(null);

  useGSAP(() => {
    const el = projectsRef.current?.querySelector(".projects-title");
    if (!el) return;

    const depth = 4;
    const color = "#171717";

    let shadow = `0px 0px ${color}`;
    let fromShadow = `0px 0px ${color}`;

    for (let i = 1; i <= depth; i++) {
      shadow += `, -${i}px ${i}px ${color}`;
      fromShadow += `, 0px 0px ${color}`;
    }

    gsap.fromTo(
      el,
      { textShadow: fromShadow },
      {
        textShadow: shadow,
        x: 6,
        y: -6,
        duration: 0.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: projectsRef.current,
          start: "top center",
        },
      }
    );
  }, { scope: projectsRef });

  return (
    <section ref={projectsRef} id="projects" className="py-20">
      <div className="container border-t border-neutral-200 pt-10">

        {/* HEADER */}
        <div className="flex items-end gap-4 mb-10">
          
          {/* SVG ICON (smaller on desktop) */}
          <div className="hidden sm:block w-[90px] lg:w-[110px]">
            <Image
              src="/images/projects-icon.svg"
              width={120}
              height={120}
              alt="projects icon"
              className="w-full h-auto object-contain"
            />
          </div>

          <h2 className="text-4xl md:text-6xl font-bold font-poppins uppercase leading-none">
            Selected{" "}
            <span
              className="projects-title"
              style={{
                WebkitTextStroke: "1px black",
                WebkitTextFillColor: "white",
              }}
            >
              Projects
            </span>
          </h2>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="
                group rounded-2xl
                border border-neutral-200
                bg-white
                shadow-sm
                hover:shadow-md
                transition-all duration-300
                overflow-hidden
              "
            >

              {/* IMAGE */}
              <div className="relative bg-neutral-50 flex items-center justify-center p-4 aspect-video overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={900}
                  height={500}
                  className="
                    w-full h-full
                    object-contain
                    transition-transform duration-500
                    group-hover:scale-[1.02]
                  "
                />
              </div>

              {/* CONTENT */}
              <div className="p-5 space-y-3">
                <h3 className="text-xl font-semibold text-neutral-900">
                  {project.title}
                </h3>

                <p className="text-sm text-neutral-500 leading-relaxed">
                  {project.desc}
                </p>

                {/* TOOLS */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="
                        text-xs px-3 py-1
                        rounded-full
                        bg-neutral-100
                        text-neutral-600
                        border border-neutral-200
                      "
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="px-5 pb-5">
                <Link
                  href={project.liveUrl || "#"}
                  className="
                    inline-flex items-center gap-2
                    text-sm font-semibold
                    px-4 py-2
                    rounded-full
                    bg-neutral-900
                    text-white
                    hover:bg-neutral-700
                    transition
                  "
                >
                  <RiGlobalLine size={15} />
                  Live Demo
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}