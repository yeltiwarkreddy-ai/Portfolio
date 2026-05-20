"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "We collaborated with Khushal on a short-form video project. His AI talking avatar video concept achieved over 700K+ organic views in a week. His understanding of hook pacing and social media metrics is exceptional.",
    name: "ADITYA VERMA",
    role: "Founder, SynthMedia",
  },
  {
    quote: "Khushal stood out immediately among junior candidates. His computer science background gives him strong logical foundations, but his self-taught tools — like content scrapers and video workflows — prove he is future-ready.",
    name: "SARAH JENKINS",
    role: "Talent Acquisition, NexaCorp",
  },
  {
    quote: "His research abilities are elite. He can dive deep into complex technology trends, extract the core value, and present it clearly. He is an asset for any startup looking for rapid execution and creative technical assistance.",
    name: "RAHUL MEHTA",
    role: "Digital Marketing Strategist",
  },
];

export function Testimonials() {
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
          <p className="text-caption mb-6">ENDORSEMENTS</p>
          <h2 className="text-display-lg">TESTIMONIALS</h2>
        </motion.div>

        {/* Testimonial rows */}
        <div className="max-w-4xl mx-auto">
          {testimonials.map((test, i) => (
            <motion.div
              key={test.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="border-t border-hairline py-14"
            >
              {/* Quote — large serif italic */}
              <blockquote className="font-serif text-body-strong text-lg md:text-xl leading-relaxed italic mb-10 max-w-3xl">
                &ldquo;{test.quote}&rdquo;
              </blockquote>

              {/* Attribution — monospace */}
              <div className="flex items-center gap-6">
                {/* Initials circle */}
                <div className="w-10 h-10 rounded-full border border-hairline-strong flex items-center justify-center">
                  <span className="text-caption !text-[11px] text-on-dark">
                    {test.name.split(" ").map((w) => w[0]).join("")}
                  </span>
                </div>
                <div>
                  <p className="text-caption text-on-dark">{test.name}</p>
                  <p className="font-serif text-muted-soft text-sm">{test.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
          <div className="border-t border-hairline" />
        </div>
      </div>
    </section>
  );
}
