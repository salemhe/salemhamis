"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";

// react-icons
import { FaGithub, FaLinkedin } from "react-icons/fa";

// lucide
import { MessageCircle } from "lucide-react";

export default function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);

  const socials = [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/salem-hamis-b61419334/",
      icon: <FaLinkedin size={18} />,
    },
    {
      name: "GitHub",
      href: "https://github.com/salemhe",
      icon: <FaGithub size={18} />,
    },
    {
      name: "WhatsApp",
      href: "https://wa.me/07036464258",
      icon: <MessageCircle size={18} />,
    },
  ];

  useGSAP(
    () => {
      gsap.from(".reveal", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
        },
      });
    },
    { scope: footerRef }
  );

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      ref={footerRef}
      className="relative bg-neutral-950 text-neutral-100 pt-28 pb-10 overflow-hidden"
    >
      {/* BG watermark */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]">
        <Image
          src="/images/logo-icon.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      <div className="container relative z-10 mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-20 border-b border-neutral-800">
          
          {/* LEFT */}
          <div className="md:col-span-8 space-y-6">
            <div className="reveal">
              <Image
                src="/images/salemhamis-svg.png"
                alt="Salem Hamis Logo"
                width={150}
                height={150}
              />
            </div>

            <p className="reveal text-neutral-500 text-lg max-w-md font-medium leading-relaxed">
              Crafting high-performance digital systems and pixel-perfect UIs.
            </p>
          </div>

          {/* RIGHT */}
          <div className="md:col-span-4 space-y-6">
            <h4 className="reveal text-[10px] uppercase tracking-[0.2em] text-neutral-600 font-bold">
              Connect
            </h4>

            <ul className="space-y-4">
              {socials.map((social) => (
                <li key={social.name} className="reveal">
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-neutral-400 hover:text-white transition font-medium group"
                  >
                    <span className="opacity-70 group-hover:opacity-100 transition">
                      {social.icon}
                    </span>
                    <span className="group-hover:translate-x-1 transition">
                      {social.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-10 gap-4">
          <p className="reveal text-neutral-600 text-xs font-medium">
            © {new Date().getFullYear()} SALEM HAMIS. ALL RIGHTS RESERVED.
          </p>

          <button
            onClick={scrollToTop}
            className="reveal flex items-center gap-2 group"
          >
            <span className="text-neutral-600 text-xs font-medium group-hover:text-white transition">
              BACK TO TOP
            </span>
            <div className="w-1 h-1 bg-neutral-600 rounded-full group-hover:bg-white transition" />
          </button>
        </div>
      </div>
    </footer>
  );
}