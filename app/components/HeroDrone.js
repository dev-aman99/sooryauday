"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function HeroDrone() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event) => {
      if (window.innerWidth < 1024) return;

      const x = (event.clientX / window.innerWidth - 0.5) * 100;
      const y = (event.clientY / window.innerHeight - 0.5) * 60;
      setOffset({ x, y });
    };

    const resetOffset = () => setOffset({ x: 0, y: 0 });
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseout", resetOffset);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseout", resetOffset);
    };
  }, []);

  return (
    <div
      className="relative h-full w-full transition-transform duration-300 ease-out"
      style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
    >
      <Image
        src="/Gemini_Generated_Image_1mm0tv1mm0tv1mm0-removebg-preview.png"
        alt="Autonomous UAV drone system"
        fill
        priority
        sizes="(min-width: 1024px) 57vw, 100vw"
        className="drone object-contain object-center p-4 sm:p-6 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:-translate-y-2"
      />
    </div>
  );
}
