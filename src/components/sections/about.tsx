"use client";

import { motion } from "framer-motion";

const highlights = [
  "COMPUTER SCIENCE ENGINEER (CSE 2022–2026)",
  "AI TOOLS & AUTOMATION SPECIALIST",
  "VIRAL CONTENT CREATOR — 700K+ VIEWS",
  "RAPID SELF-LEARNER & DIGITAL RESEARCHER",
];

export function About() {
  return (
    <section id="about" className="section-spacing bg-canvas relative">
      <div className="max-w-[1280px] mx-auto px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">

          {/* Left: Display heading + caption */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <p className="text-caption mb-6">ABOUT</p>
            <h2 className="text-display-lg mb-10">
              BRIDGING CODE<br />& CREATIVE MEDIA
            </h2>

            {/* Highlight items as monospace captions */}
            <div className="space-y-4 border-t border-hairline pt-8">
              {highlights.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  className="flex items-center gap-4"
                >
                  <span className="w-1.5 h-1.5 bg-on-dark rounded-full flex-shrink-0" />
                  <span className="text-caption text-muted">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Serif body text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <div className="space-y-6 font-serif text-body leading-[1.7] text-base md:text-lg">
              <p>
                I am a Computer Science Engineering graduate with a future-focused perspective.
                While my academic studies gave me a strong analytical framework and programming
                logic, my passion lies in applying these skills to modern digital experiences,
                AI tools, and content branding.
              </p>
              <p>
                I don't just watch technology evolve — I build and experiment with it. From
                structured training in Python to self-taught workflows in video editing and
                Canva, I spent my college years developing a multi-skilled approach. I proved
                my concepts by launching AI video campaigns that achieved over 700,000 organic
                views on Instagram.
              </p>
              <p>
                Whether designing a high-converting digital marketing layout, researching
                internet trends, or scripting automated AI workflows, I combine logic,
                creative design, and strategic research to help brands stand out in the
                digital landscape.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
