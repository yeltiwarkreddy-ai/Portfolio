"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-canvas overflow-hidden pt-24 lg:pt-0">
      {/* Subtle grid pattern — the only texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="max-w-[1280px] mx-auto px-10 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Content */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Caption */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-caption mb-8 lg:mb-12"
            >
              COMPUTER SCIENCE ENGINEER &nbsp;&middot;&nbsp; AI CREATOR &nbsp;&middot;&nbsp; DIGITAL STORYTELLER
            </motion.p>

            {/* Display headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-display-xl mb-8 leading-tight tracking-[4px]"
            >
              KHUSHAL REDDY
            </motion.h1>

            {/* Serif subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="font-serif text-body text-lg md:text-xl leading-relaxed max-w-xl mb-12"
            >
              Turning creativity and technology into digital impact. A passionate CSE graduate
              specializing in AI tools, digital marketing, and viral content creation.
            </motion.p>

            {/* CTA row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row items-center gap-6"
            >
              <Link href="#projects" className="btn-primary">
                EXPLORE PROJECTS <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="/Khushal_Professional_Resume.pdf" download className="btn-secondary">
                DOWNLOAD RESUME <Download className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          {/* Right Side: Portrait Image */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="relative w-full max-w-[380px] aspect-[2/3] border border-hairline bg-surface-soft overflow-hidden"
            >
              <img
                src="/profile.jpg"
                alt="Khushal Reddy"
                className="w-full h-full object-cover grayscale brightness-90 contrast-110 hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-canvas/30 via-transparent to-transparent pointer-events-none" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

