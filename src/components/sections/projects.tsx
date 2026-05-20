"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const filters = [
  { id: "all", label: "ALL" },
  { id: "tech", label: "DEV & TECH" },
  { id: "creative", label: "CREATIVE & AI" },
];

const projects = [
  {
    title: "AI OBJECT TALKING VIDEOS",
    category: "creative",
    metric: "700K+ VIEWS",
    problem: "Creators struggle to generate animated object talking elements without high production budgets.",
    approach: "Combined generative AI face-mapping, hook-based scripts, and audio editing for high-retention short-form videos.",
    outcome: "Achieved viral success on Instagram with 700K+ organic views on a single video.",
    tools: ["D-ID", "HEYGEN", "CAPCUT", "CANVA", "AUDACITY"],
  },
  {
    title: "AI CONTENT STRATEGY CONCEPTS",
    category: "creative",
    metric: "10+ HRS SAVED/WK",
    problem: "Generating continuous social media posts leads to creator fatigue and inconsistent schedules.",
    approach: "Engineered prompt chains mapping user niches to high-engagement hook frameworks and automated schedules.",
    outcome: "Built a 30-day viral content blueprint that automates SMM planning pipelines.",
    tools: ["CHATGPT", "CLAUDE", "NOTION", "AIRTABLE"],
  },
  {
    title: "E-COMMERCE CART SYSTEM",
    category: "tech",
    metric: "100% LOGIC PASS",
    problem: "Understanding dynamic state management and item selection logic can be challenging for junior developers.",
    approach: "Designed a clean React state management system for cart additions, quantity modifiers, and price tallies.",
    outcome: "Constructed a responsive cart interface with real-time checkout updates and zero memory leaks.",
    tools: ["REACT", "JAVASCRIPT", "HTML5", "CSS3", "GIT"],
  },
  {
    title: "SOCIAL MEDIA BRANDING MOCKUPS",
    category: "creative",
    metric: "+40% CONVERSION",
    problem: "Unstructured social media feeds cause high bounce rates on creator landing pages.",
    approach: "Formulated a unified brand kit featuring clean typography, glowing nodes, and signature templates.",
    outcome: "Developed assets that align profile aesthetics with premium professional identity.",
    tools: ["CANVA", "PHOTOSHOP", "FIGMA"],
  },
  {
    title: "CREATIVE DIGITAL CAMPAIGN CONCEPTS",
    category: "tech",
    metric: "SAAS READY",
    problem: "Emerging tech products often struggle to represent complex SaaS features visually in advertisements.",
    approach: "Created interactive landing page concepts with smooth scroll reveals and card overlays.",
    outcome: "Built responsive digital layout concepts pitched to potential freelance collaborators.",
    tools: ["FRAMER", "FIGMA", "TAILWIND", "NEXT.JS"],
  },
];

export function Projects() {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section-spacing bg-canvas relative">
      <div className="max-w-[1280px] mx-auto px-10">
        {/* Header row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div>
            <p className="text-caption mb-6">PORTFOLIO</p>
            <h2 className="text-display-lg">FEATURED PROJECTS</h2>
          </div>

          {/* Filter tabs */}
          <div className="flex items-center gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "px-5 py-2.5 rounded-full text-caption border transition-all duration-300",
                  filter === f.id
                    ? "border-on-dark text-on-dark"
                    : "border-hairline text-muted hover:text-on-dark hover:border-hairline-strong"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-hairline">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                layout
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="bg-canvas p-10 flex flex-col justify-between group hover:bg-surface-card transition-colors duration-300"
              >
                {/* Top: metric pill + title */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-caption text-muted">{project.metric}</span>
                    <ArrowUpRight className="w-4 h-4 text-muted-soft group-hover:text-on-dark transition-colors" />
                  </div>

                  <h3 className="text-display-sm !text-[22px] text-on-dark mb-8 group-hover:text-link transition-colors">
                    {project.title}
                  </h3>

                  {/* Case study details */}
                  <div className="space-y-5 mb-8">
                    <div>
                      <p className="text-caption text-muted-soft mb-1">PROBLEM</p>
                      <p className="font-serif text-body text-sm leading-relaxed">{project.problem}</p>
                    </div>
                    <div>
                      <p className="text-caption text-muted-soft mb-1">APPROACH</p>
                      <p className="font-serif text-body text-sm leading-relaxed">{project.approach}</p>
                    </div>
                    <div>
                      <p className="text-caption text-muted-soft mb-1">OUTCOME</p>
                      <p className="font-serif text-body-strong text-sm leading-relaxed">{project.outcome}</p>
                    </div>
                  </div>
                </div>

                {/* Tools */}
                <div className="flex flex-wrap gap-2 pt-6 border-t border-hairline">
                  {project.tools.map((tool) => (
                    <span key={tool} className="text-caption !text-[10px] text-muted-soft border border-hairline px-2.5 py-1">
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
