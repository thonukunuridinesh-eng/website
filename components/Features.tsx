"use client";
import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "../utils/animations";

export default function Features() {
  const features = ["Web Development", "AI & ML", "Data Science"];

  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="p-10 bg-gray-100 dark:bg-slate-950 text-black dark:text-white transition-colors"
    >
      <h2 className="text-3xl font-bold text-center">Programs</h2>
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        {features.map((item, i) => (
          <motion.div 
            key={i} 
            variants={fadeIn("up", 0) as any}
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-white dark:bg-slate-900 text-black dark:text-white shadow rounded-xl transition-colors"
          >
            <h3 className="text-xl font-semibold">{item}</h3>
            <p className="text-gray-500 dark:text-gray-400 mt-2">
              Learn industry-ready skills.
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}