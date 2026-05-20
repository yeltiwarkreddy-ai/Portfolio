"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const categories = [
  {
    id: "technical",
    label: "TECHNICAL",
    skills: [
      { name: "AI TOOLS", detail: "ChatGPT, Claude, D-ID, HeyGen" },
      { name: "PYTHON", detail: "Scripting, Automation, Data Processing" },
      { name: "WEB DEVELOPMENT", detail: "HTML, CSS, JavaScript, React Basics" },
      { name: "INTERNET RESEARCH", detail: "Deep Extraction, Trend Analysis" },
      { name: "CONTENT RESEARCH", detail: "Curation, Topic Discovery, SEO Basics" },
      { name: "MS OFFICE", detail: "Excel, Word, PowerPoint" },
    ],
  },
  {
    id: "creative",
    label: "CREATIVE",
    skills: [
      { name: "SHORT-FORM CONTENT", detail: "Reels, TikTok, YouTube Shorts" },
      { name: "VIDEO EDITING", detail: "Premiere Pro, CapCut, DaVinci" },
      { name: "CANVA DESIGN", detail: "Brand Kits, Templates, Assets" },
      { name: "SOCIAL MEDIA MANAGEMENT", detail: "Scheduling, Analytics, Growth" },
      { name: "DIGITAL MARKETING", detail: "Funnels, Ad Concepts, Campaigns" },
      { name: "BRAND STORYTELLING", detail: "Voice, Identity, Visual Narrative" },
    ],
  },
  {
    id: "professional",
    label: "PROFESSIONAL",
    skills: [
      { name: "COMMUNICATION", detail: "Interpersonal, Presentation, Writing" },
      { name: "PROBLEM SOLVING", detail: "Creative, Analytical, Strategic" },
      { name: "RAPID LEARNING", detail: "Self-Taught Workflows, Tool Adoption" },
      { name: "COLLABORATIVE LEADERSHIP", detail: "Team Coordination, Mentorship" },
      { name: "CONCEPTUAL INNOVATION", detail: "Ideation, Experimentation, Prototyping" },
      { name: "RESEARCH & SOURCING", detail: "Internet Sifting, Data Distillation" },
    ],
  },
];

export function Skills() {
  const [activeCategory, setActiveCategory] = useState("technical");
  const current = categories.find((c) => c.id === activeCategory) || categories[0];

  return (
    <section id="skills" className="section-spacing bg-surface-soft relative">
      <div className="max-w-[1280px] mx-auto px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-caption mb-6">CAPABILITIES</p>
          <h2 className="text-display-lg">SKILL SPECIFICATIONS</h2>
        </motion.div>

        {/* Category tabs */}
        <div className="flex justify-center gap-2 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "px-6 py-3 rounded-full text-caption transition-all duration-300 border",
                activeCategory === cat.id
                  ? "border-on-dark text-on-dark"
                  : "border-hairline text-muted hover:text-on-dark hover:border-hairline-strong"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Spec grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-hairline"
          >
            {current.skills.map((skill) => (
              <div
                key={skill.name}
                className="bg-canvas p-8 group hover:bg-surface-card transition-colors duration-300"
              >
                <h3 className="text-display-sm text-on-dark mb-3 !text-[20px] !tracking-[1.5px]">
                  {skill.name}
                </h3>
                <p className="text-caption text-muted-soft group-hover:text-muted transition-colors">
                  {skill.detail}
                </p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
