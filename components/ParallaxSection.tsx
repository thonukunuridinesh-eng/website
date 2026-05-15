"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function ParallaxSection() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-100px", "100px"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["50px", "-50px"]);

  return (
    <section ref={ref} className="relative h-[500px] overflow-hidden">

      {/* Background Image */}
      <motion.img
        src="/images/campus.jpg"
        style={{ y: bgY }}
        className="absolute w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Foreground Text */}
      <motion.div
        style={{ y: textY }}
        className="relative z-10 flex items-center justify-center h-full text-white text-center"
      >
        <h2 className="text-4xl font-bold">
          Experience Modern Learning
        </h2>
      </motion.div>

    </section>
  );
}