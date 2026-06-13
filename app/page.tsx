"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Head from "next/head";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    // Clear previous particles if any
    containerRef.current.innerHTML = '';
    
    // Generate ambient particles
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement("div");
      particle.classList.add("particle");

      const size = Math.random() * 15 + 5;
      const left = Math.random() * 100;
      const duration = Math.random() * 10 + 10;
      const delay = Math.random() * 10;

      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${left}%`;
      particle.style.animationDuration = `${duration}s`;
      particle.style.animationDelay = `${delay}s`;

      containerRef.current.appendChild(particle);
    }
  }, []);

  const triggerConfetti = () => {
    const colors = ["#ff4d94", "#fcd400", "#179bdd", "#ffffff"];
    for (let i = 0; i < 30; i++) {
      const conf = document.createElement("div");
      conf.style.position = "fixed";
      conf.style.width = "10px";
      conf.style.height = "10px";
      conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      conf.style.left = "50%";
      conf.style.top = "50%";
      conf.style.borderRadius = Math.random() > 0.5 ? "50%" : "0";
      conf.style.zIndex = "100";
      conf.style.pointerEvents = "none";

      const angle = Math.random() * Math.PI * 2;
      const velocity = 10 + Math.random() * 20;
      const tx = Math.cos(angle) * velocity * 20;
      const ty = Math.sin(angle) * velocity * 20 - 50;

      conf.animate(
        [
          { transform: "translate(-50%, -50%) scale(1) rotate(0deg)", opacity: 1 },
          {
            transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(0) rotate(${Math.random() * 360}deg)`,
            opacity: 0,
          },
        ],
        {
          duration: 1000 + Math.random() * 1000,
          easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        }
      ).onfinish = () => conf.remove();

      document.body.appendChild(conf);
    }
  };

  return (
    <>
      <div className="absolute inset-0 overflow-hidden z-0" ref={containerRef} id="particles-container"></div>
      
      <main className="flex-grow flex flex-col items-center justify-center relative z-10 px-container-padding-mobile md:px-container-padding-desktop min-h-screen text-on-surface">
        <div className="relative flex flex-col items-center text-center max-w-lg mx-auto w-full">
          <div className="glow-effect"></div>
          
          <div
            className="gift-box-anim mb-stack-lg relative cursor-pointer group"
            onClick={triggerConfetti}
          >
            <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-surface-container-lowest/80 backdrop-blur-md shadow-[0_20px_60px_rgba(255,77,148,0.2)] border-4 border-white flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:shadow-[0_30px_80px_rgba(255,77,148,0.3)]">
              <span
                className="material-symbols-outlined text-primary-container"
                style={{ fontSize: "120px", fontVariationSettings: "'FILL' 1" }}
              >
                featured_seasonal_and_gifts
              </span>
            </div>
            
            <span
              className="material-symbols-outlined absolute -top-4 -right-4 text-secondary-container animate-bounce"
              style={{ fontSize: "32px", fontVariationSettings: "'FILL' 1", animationDelay: "0.2s" }}
            >
              auto_awesome
            </span>
            <span
              className="material-symbols-outlined absolute bottom-8 -left-8 text-tertiary-container animate-bounce"
              style={{ fontSize: "24px", fontVariationSettings: "'FILL' 1", animationDelay: "0.5s" }}
            >
              favorite
            </span>
          </div>

          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-primary-fixed mb-stack-md tracking-tight font-bold">
            Ada Sesuatu Menunggumu...
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-stack-lg">
            Kepo ya...
          </p>

          <Link href="/kue">
            <button className="bg-gradient-to-r from-primary to-primary-container text-on-primary font-label-md text-label-md px-12 py-5 rounded-full shadow-[0_10px_30px_rgba(255,77,148,0.3)] hover:shadow-[0_15px_40px_rgba(255,77,148,0.4)] hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-3">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                redeem
              </span>
              Buka
            </button>
          </Link>
        </div>
      </main>
    </>
  );
}
