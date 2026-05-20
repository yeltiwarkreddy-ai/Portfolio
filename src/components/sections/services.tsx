"use client";

import { motion } from "framer-motion";

const services = [
  { title: "AI VIDEO PRODUCTION", description: "Creating engaging AI talking videos and virtual avatar content to animate brands organically." },
  { title: "VIDEO EDITING", description: "Developing dynamic cuts, typography overlays, and sound design for TikToks, Reels, and Shorts." },
  { title: "AI CONTENT AUTOMATION", description: "Building automated script structures and posting calendars powered by ChatGPT and Claude prompt chains." },
  { title: "SOCIAL MEDIA GROWTH", description: "Developing high-retention hook structures and scheduling pipelines to scale organic audience size." },
  { title: "PERSONAL BRANDING", description: "Optimizing LinkedIn positioning, banner layouts, and voice guides for creators and startup founders." },
  { title: "CANVA & ASSET DESIGN", description: "Designing unified style templates, slide decks, profile avatars, and social thumbnails." },
  { title: "CONTENT RESEARCH", description: "Conducting deep web research, gathering statistics, and distilling complex tech into simple summaries." },
  { title: "DIGITAL ASSISTANCE", description: "Supporting startups with spreadsheet modeling, content data-entry, and administrative tasks." },
];

export function Services() {
  return (
    <section id="services" className="section-spacing bg-surface-soft relative">
      <div className="max-w-[1280px] mx-auto px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div>
            <p className="text-caption mb-6">OFFERINGS</p>
            <h2 className="text-display-lg">SERVICES</h2>
          </div>
          <a href="#contact" className="btn-primary">
            HIRE MY SERVICES
          </a>
        </div>

        {/* Service grid — hairline gaps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-hairline">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="bg-canvas p-8 flex flex-col justify-between group hover:bg-surface-card transition-colors duration-300"
            >
              <div>
                <h3 className="text-display-sm !text-[16px] !tracking-[1.5px] text-on-dark mb-4 group-hover:text-link transition-colors">
                  {service.title}
                </h3>
                <p className="font-serif text-muted text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>
              <a
                href="#contact"
                className="text-caption !text-[10px] text-link hover:text-on-dark transition-colors inline-flex items-center gap-1"
              >
                DISCUSS &rarr;
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
