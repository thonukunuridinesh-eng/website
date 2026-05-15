"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function VideoParallax() {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Controls background movement and subtle zooming on scroll depth
  const videoY = useTransform(scrollYProgress, [0, 1], ["-60px", "60px"]);
  const textScale = useTransform(scrollYProgress, [0, 1], [0.95, 1.05]);

  return (
    <div
      ref={ref}
      className="relative h-[400px] flex items-center justify-center overflow-hidden w-full bg-black"
    >
      {/* Background Video Layer */}
      <motion.video
        autoPlay
        loop
        muted
        playsInline
        style={{ y: videoY }}
        className="absolute inset-0 w-full h-[130%] object-cover opacity-50 pointer-events-none scale-110"
      >
        <source src="/bg-video.mp4" type="video/mp4" />
      </motion.video>

      {/* Floating Content Overlap Card */}
      <motion.div style={{ scale: textScale }} className="relative z-10 text-center px-4">
        <h2 className="text-3xl md:text-5xl font-extrabold text-white drop-shadow-md">
          Immersive Learning Environment
        </h2>
        <p className="text-gray-300 mt-3 text-base md:text-lg max-w-xl mx-auto">
          Explore campus events and dynamic remote classroom ecosystems from anywhere.
        </p>
      </motion.div>
    </div>
  );
}