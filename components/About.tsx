"use client";
import ParallaxImage from "./ParallaxImage";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="p-10 grid md:grid-cols-2 gap-10 items-center bg-white dark:bg-slate-900 text-black dark:text-white transition-colors">

      <ParallaxImage 
        src="/images/about.jpg" 
        alt="about" 
      />

      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl font-bold">About Us</h2>
        <p className="mt-4 text-gray-600">
          We provide high-quality education with real-world skills.
        </p>
      </motion.div>

    </section>
  );
}