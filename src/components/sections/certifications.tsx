"use client";

import { motion } from "framer-motion";

const certs = [
  { title: "GOOGLE DIGITAL MARKETING", issuer: "Google Career Certificates", date: "2024", skills: ["SEO", "SEM", "E-Commerce Funnels", "Customer Journey"] },
  { title: "HUBSPOT CONTENT MARKETING", issuer: "HubSpot Academy", date: "2024", skills: ["Content Strategy", "Viral Hooking", "Blogging", "Lead Gen"] },
  { title: "AI TOOLS & WORKFLOW MASTERY", issuer: "Self-Guided Projects", date: "ONGOING", skills: ["Talking Avatars", "ChatGPT Scripting", "Midjourney", "Automations"] },
  { title: "CANVA DESIGN PROFESSIONAL", issuer: "Self-Guided Training", date: "2024", skills: ["Brand Kits", "Social Templates", "Visual Hierarchy", "Layouts"] },
  { title: "SEO BASICS & STRATEGY", issuer: "Online Certifications", date: "2023", skills: ["Keyword Research", "On-page Optimization", "Search Console"] },
  { title: "INBOUND MARKETING", issuer: "HubSpot Practice", date: "2023", skills: ["Customer Personas", "Email Newsletters", "Content Distribution"] },
];

export function Certifications() {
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
          <p className="text-caption mb-6">CREDENTIALS</p>
          <h2 className="text-display-lg">CERTIFICATIONS</h2>
        </motion.div>

        {/* Certification list — vertical hairline-separated rows */}
        <div className="max-w-4xl mx-auto">
          {certs.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="border-t border-hairline py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 group"
            >
              {/* Date */}
              <div className="md:col-span-2">
                <span className="text-caption text-muted-soft">{cert.date}</span>
              </div>

              {/* Title + issuer */}
              <div className="md:col-span-5">
                <h3 className="text-display-sm !text-[16px] !tracking-[1.5px] text-on-dark mb-1 group-hover:text-link transition-colors">
                  {cert.title}
                </h3>
                <p className="font-serif text-muted text-sm">{cert.issuer}</p>
              </div>

              {/* Skills */}
              <div className="md:col-span-5 flex flex-wrap gap-2 items-start">
                {cert.skills.map((skill) => (
                  <span key={skill} className="text-caption !text-[10px] text-muted-soft border border-hairline px-2 py-0.5">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
          <div className="border-t border-hairline" />
        </div>
      </div>
    </section>
  );
}
