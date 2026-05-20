"use client";

import { motion } from "framer-motion";

const steps = [
  {
    year: "2026",
    title: "SAAS ARCHITECT & CREATIVE STRATEGY",
    description: "Combining B.Tech computer science logic with digital marketing principles, advanced AI automation systems, and high-performance frontend frameworks to build premium brand ecosystems.",
  },
  {
    year: "2025",
    title: "AI MEDIA & VIRAL GROWTH",
    description: "Built automated AI script pipelines and talking avatar short-form videos. Achieved a viral breakthrough with 700K+ organic views on Instagram, demonstrating practical creator economy mechanics.",
  },
  {
    year: "2024",
    title: "CREATIVE DESIGN & VIDEO EDITING",
    description: "Deepened capabilities in video editing platforms and canvas-based graphics. Developed storytelling structures, visual branding concepts, and social media management frameworks.",
  },
  {
    year: "2023",
    title: "PYTHON & ENGINEERING LOGIC",
    description: "Completed structured training in Python programming. Explored algorithms, data structures, and automation concepts, setting up the logical backbone for custom script systems.",
  },
  {
    year: "2022",
    title: "B.TECH COMPUTER SCIENCE",
    description: "Launched academic path in Computer Science at Ellenki College of Engineering & Technology, studying algorithmic logic, coding disciplines, and core internet protocols.",
  },
];

export function Journey() {
  return (
    <section id="journey" className="section-spacing bg-canvas relative">
      <div className="max-w-[1280px] mx-auto px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-caption mb-6">CHRONOLOGY</p>
          <h2 className="text-display-lg">GROWTH JOURNEY</h2>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={step.year}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="border-t border-hairline py-12 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12"
            >
              {/* Year */}
              <div className="md:col-span-3">
                <span className="text-display-md !text-[28px] text-muted-soft">{step.year}</span>
              </div>

              {/* Content */}
              <div className="md:col-span-9">
                <h3 className="text-display-sm !text-[18px] mb-4 text-on-dark">{step.title}</h3>
                <p className="font-serif text-body leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}

          {/* Bottom hairline */}
          <div className="border-t border-hairline" />
        </div>
      </div>
    </section>
  );
}
