"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const posts = [
  {
    title: "THE PSYCHOLOGY OF THE 3-SECOND HOOK",
    category: "VIRAL STORYTELLING",
    date: "15. MAY 2026",
    readTime: "4 MIN",
    excerpt: "An in-depth breakdown of how pacing, color contrast, and caption synchronicity lock in viewers in short-form scrolling formats.",
  },
  {
    title: "HOW AI AVATARS ARE DEMOCRATIZING STARTUP PITCH VIDEOS",
    category: "AI CONTENT TRENDS",
    date: "28. APRIL 2026",
    readTime: "5 MIN",
    excerpt: "Analyzing text-to-speech voice generation and video synthesis pipelines to build zero-budget marketing campaigns for early-stage founders.",
  },
  {
    title: "PERSONAL BRANDING FOR FRESHERS",
    category: "PERSONAL BRANDING",
    date: "10. MARCH 2026",
    readTime: "3 MIN",
    excerpt: "Why the standard PDF resume is no longer enough. How building interactive portfolios and digital networks creates high-potential recruiter inbound.",
  },
];

export function Blog() {
  return (
    <section id="blog" className="section-spacing bg-surface-soft relative">
      <div className="max-w-[1280px] mx-auto px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div>
            <p className="text-caption mb-6">INSIGHTS</p>
            <h2 className="text-display-lg">DIGITAL NOTEBOOK</h2>
          </div>
          <a href="#" className="btn-secondary">
            ALL ARTICLES
          </a>
        </div>

        {/* Article grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-hairline">
          {posts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="bg-canvas p-8 flex flex-col justify-between group cursor-pointer hover:bg-surface-card transition-colors duration-300"
            >
              <div>
                {/* Meta row */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-caption text-muted-soft">{post.category}</span>
                  <ArrowUpRight className="w-4 h-4 text-muted-soft opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Date + read time */}
                <div className="flex gap-4 mb-4">
                  <span className="text-caption !text-[10px] text-muted-soft">{post.date}</span>
                  <span className="text-caption !text-[10px] text-muted-soft">{post.readTime}</span>
                </div>

                {/* Title */}
                <h3 className="text-display-sm !text-[18px] text-on-dark mb-4 group-hover:text-link transition-colors leading-snug">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="font-serif text-muted text-sm leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-6 mt-8 border-t border-hairline">
                <span className="text-caption !text-[10px] text-link group-hover:text-on-dark transition-colors">
                  READ ARTICLE &rarr;
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
