"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "700K+", label: "VIRAL REEL VIEWS", detail: "Single AI-generated storytelling video on Instagram" },
  { value: "15+", label: "AI WORKFLOWS TESTED", detail: "Talking avatar, voice synthesis, and script generators" },
  { value: "2.5×", label: "ENGAGEMENT GROWTH", detail: "Multiplied standard organic reach through hook strategies" },
  { value: "12+", label: "SMM PRACTICE CONCEPTS", detail: "Digital strategies, branding structures, and content plans" },
];

export function Achievements() {
  return (
    <section className="section-spacing bg-surface-soft relative">
      <div className="max-w-[1280px] mx-auto px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-caption mb-6">MILESTONES</p>
          <h2 className="text-display-lg">PERFORMANCE METRICS</h2>
        </motion.div>

        {/* Stats grid — separated by 1px hairline gaps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-hairline">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-canvas p-10 text-center group hover:bg-surface-card transition-colors duration-300"
            >
              <div className="text-display-xl !text-[48px] md:!text-[56px] text-on-dark mb-4">
                {stat.value}
              </div>
              <h3 className="text-caption text-on-dark mb-3">{stat.label}</h3>
              <p className="font-serif text-muted-soft text-sm leading-relaxed">{stat.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
