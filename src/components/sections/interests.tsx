"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const interests = [
  {
    id: "ai",
    title: "AI FASCINATION",
    summary: "Exploring the limits of LLMs and generative media.",
    description: "I am fascinated by how generative artificial intelligence is shifting coding and media workflows. I spend my time exploring AI pipelines, video synthesis, and agentic tools, figuring out how to build automations that turn ideas into assets in minutes rather than days.",
    tools: ["HEYGEN / D-ID", "CLAUDE / CHATGPT", "MIDJOURNEY", "ELEVENLABS"],
  },
  {
    id: "psychology",
    title: "CONTENT PSYCHOLOGY",
    summary: "Studying why people click, share, and stay.",
    description: "Why does one video get 1,000 views while another gets 700K? I study the cognitive science behind viewer retention: hook patterns, visual pacing rhythms, caption placement, and emotional anchors. Understanding human attention is the ultimate leverage.",
    tools: ["RETENTION AUDITING", "VIRAL HOOKING", "AUDIENCE ANALYSIS"],
  },
  {
    id: "design",
    title: "DESIGN INSPIRATION",
    summary: "Adoring Stripe, Linear, and Vercel aesthetics.",
    description: "I believe design is functional intelligence. I study modern SaaS templates, Apple-level minimalism, dark UI layouts, and interactive micro-animations. A premium brand design is the first indicator of high quality, and I aim to bring that standard to all my projects.",
    tools: ["FIGMA LAYOUTS", "TAILWIND CSS", "FRAMER MOTION", "CANVA KITS"],
  },
  {
    id: "future",
    title: "FUTURE TECH CURIOSITY",
    summary: "Enthusiastic about web automation and IoT.",
    description: "From my B.Tech engineering studies to internet automation scripts, I keep tabs on modern software engineering stacks. I am interested in building scraping tools that pull trend insights, automating database collections, and studying emergent tech paradigms.",
    tools: ["PYTHON SCRIPTS", "JSON INTEGRATIONS", "API CONNECTORS", "WEB SCRAPING"],
  },
];

export function Interests() {
  const [selectedId, setSelectedId] = useState("ai");
  const current = interests.find((i) => i.id === selectedId) || interests[0];

  return (
    <section className="section-spacing bg-canvas relative">
      <div className="max-w-[1280px] mx-auto px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-caption mb-6">FASCINATIONS</p>
          <h2 className="text-display-lg">CURIOSITIES</h2>
        </motion.div>

        {/* Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-px bg-hairline max-w-5xl mx-auto">
          {/* Left: Selection list */}
          <div className="lg:col-span-5 bg-canvas">
            {interests.map((item) => {
              const isActive = selectedId === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  className={cn(
                    "w-full text-left p-8 border-b border-hairline transition-all duration-300",
                    isActive ? "bg-surface-card" : "bg-canvas hover:bg-surface-soft"
                  )}
                >
                  <h3 className={cn(
                    "text-display-sm !text-[16px] !tracking-[1.5px] mb-1 transition-colors",
                    isActive ? "text-on-dark" : "text-muted"
                  )}>
                    {item.title}
                  </h3>
                  <p className="text-caption !text-[10px] text-muted-soft">{item.summary}</p>
                </button>
              );
            })}
          </div>

          {/* Right: Detail panel */}
          <div className="lg:col-span-7 bg-surface-card p-10 lg:p-14 flex flex-col justify-between min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedId}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
                className="space-y-8"
              >
                <div>
                  <p className="text-caption text-muted-soft mb-4">EXPLORE FOCUS</p>
                  <h3 className="text-display-md text-on-dark mb-6">{current.title}</h3>
                  <p className="font-serif text-body leading-relaxed">{current.description}</p>
                </div>

                <div>
                  <p className="text-caption text-muted-soft mb-3">TOOLS & REFERENCES</p>
                  <div className="flex flex-wrap gap-2">
                    {current.tools.map((t) => (
                      <span key={t} className="text-caption !text-[10px] text-muted border border-hairline px-2.5 py-1">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="border-t border-hairline pt-6 mt-10 flex justify-between text-caption !text-[10px] text-muted-soft">
              <span>INDEX: 0{interests.indexOf(current) + 1}</span>
              <span>KHUSHAL REDDY</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
