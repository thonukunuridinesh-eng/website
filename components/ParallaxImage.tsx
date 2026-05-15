"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ParallaxProps {
  src: string;
  alt: string;
}

export default function ParallaxImage({ src, alt }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Smooth scroll translations
  const y = useTransform(scrollYProgress, [0, 1], ["-80px", "80px"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);

  return (
    <div ref={ref} className="overflow-hidden rounded-2xl relative w-full h-64 md:h-96">
      <motion.img
        src={src}
        alt={alt}
        style={{ y, scale }}
        className="absolute inset-0 w-full h-[130%] object-cover opacity-40 pointer-events-none"
      />
    </div>
  );
}