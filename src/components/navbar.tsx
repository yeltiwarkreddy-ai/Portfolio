"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { name: "ABOUT", href: "#about" },
  { name: "SKILLS", href: "#skills" },
  { name: "JOURNEY", href: "#journey" },
  { name: "PROJECTS", href: "#projects" },
  { name: "SERVICES", href: "#services" },
  { name: "CONTACT", href: "#contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-canvas/90 backdrop-blur-sm border-b border-hairline"
          : "bg-transparent"
      }`}
      style={{ height: 56 }}
    >
      <div className="max-w-[1280px] mx-auto px-10 h-full flex items-center justify-between">
        {/* Left: MENU toggle on mobile */}
        <div className="flex items-center gap-8">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-nav md:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-on-dark" /> : <Menu className="w-5 h-5 text-on-dark" />}
          </button>

          {/* Desktop nav links — left side */}
          <nav className="hidden md:flex items-center gap-8">
            {links.slice(0, 3).map((link) => (
              <Link key={link.name} href={link.href} className="text-nav">
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Center: Wordmark */}
        <Link href="/" className="text-wordmark absolute left-1/2 -translate-x-1/2 hover:opacity-70 transition-opacity">
          KHUSHAL
        </Link>

        {/* Right: Desktop nav links */}
        <div className="flex items-center gap-8">
          <nav className="hidden md:flex items-center gap-8">
            {links.slice(3).map((link) => (
              <Link key={link.name} href={link.href} className="text-nav">
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="absolute top-full left-0 w-full bg-canvas border-b border-hairline p-8 md:hidden flex flex-col gap-6"
          >
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-nav text-base"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-primary text-center mt-4"
            >
              CONNECT
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
