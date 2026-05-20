"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "50+", label: "Campaign Ideas Generated" },
  { value: "12", label: "Practice Projects Built" },
  { value: "6", label: "Marketing Certifications" },
  { value: "15+", label: "AI Tools Mastered" },
];

export function Stats() {
  return (
    <section className="py-[64px] bg-ceramic relative overflow-hidden">
      <div className="container mx-auto px-[16px] md:px-[24px] relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-[32px] divide-x divide-transparent md:divide-white/50">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex flex-col items-center justify-center text-center px-4"
            >
              <div className="text-[45px] md:text-[58px] font-bold text-sbux mb-2 tracking-[-0.01em]">
                {stat.value}
              </div>
              <div className="text-[16px] text-text-main font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
