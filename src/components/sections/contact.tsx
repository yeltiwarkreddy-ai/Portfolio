"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

const channels = [
  { title: "EMAIL", value: "khushalreddy44@gmail.com", href: "mailto:khushalreddy44@gmail.com" },
  { title: "LINKEDIN", value: "Khushal Reddy", href: "https://linkedin.com" },
  { title: "INSTAGRAM", value: "Viral Portfolio Reels", href: "https://instagram.com" },
  { title: "WHATSAPP", value: "+91 79898 27299", href: "https://wa.me/917989827299" },
];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="section-spacing bg-canvas relative">
      <div className="max-w-[1280px] mx-auto px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">

          {/* Left: CTA + Channels */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-caption mb-6">GET IN TOUCH</p>
              <h2 className="text-display-lg mb-8">
                LET&apos;S BUILD SOMETHING EXCEPTIONAL
              </h2>
              <p className="font-serif text-body leading-relaxed max-w-md mb-12">
                Open to freelance digital marketing campaigns, video editing work,
                content creation consultancies, and technical junior engineer opportunities.
              </p>
            </div>

            {/* Channel links */}
            <div className="space-y-0">
              {channels.map((chan) => (
                <a
                  key={chan.title}
                  href={chan.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-5 border-t border-hairline group"
                >
                  <div className="flex items-center gap-6">
                    <span className="text-caption text-muted-soft w-24">{chan.title}</span>
                    <span className="font-serif text-body text-sm group-hover:text-link transition-colors">{chan.value}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-soft group-hover:text-on-dark transition-colors" />
                </a>
              ))}
              <div className="border-t border-hairline" />

              <p className="text-caption !text-[10px] text-muted-soft mt-6">
                TIMEZONE: HYDERABAD (GMT+5:30) &middot; RAPID RESPONSE
              </p>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <div className="card-surface p-10 lg:p-14 relative">
              <h3 className="text-display-sm !text-[18px] text-on-dark mb-10">SEND AN INQUIRY</h3>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="name" className="text-caption text-muted-soft block mb-3">YOUR NAME</label>
                    <input
                      type="text"
                      id="name"
                      required
                      className="w-full bg-transparent border-b border-hairline-strong text-on-dark font-serif text-base py-3 focus:outline-none focus:border-on-dark transition-colors placeholder:text-muted-soft"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-caption text-muted-soft block mb-3">YOUR EMAIL</label>
                    <input
                      type="email"
                      id="email"
                      required
                      className="w-full bg-transparent border-b border-hairline-strong text-on-dark font-serif text-base py-3 focus:outline-none focus:border-on-dark transition-colors placeholder:text-muted-soft"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="text-caption text-muted-soft block mb-3">SUBJECT</label>
                  <input
                    type="text"
                    id="subject"
                    required
                    className="w-full bg-transparent border-b border-hairline-strong text-on-dark font-serif text-base py-3 focus:outline-none focus:border-on-dark transition-colors placeholder:text-muted-soft"
                    placeholder="Branding Project / Freelance Work"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="text-caption text-muted-soft block mb-3">MESSAGE</label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    className="w-full bg-transparent border-b border-hairline-strong text-on-dark font-serif text-base py-3 focus:outline-none focus:border-on-dark transition-colors resize-none placeholder:text-muted-soft"
                    placeholder="Tell me about your project or opportunity..."
                  />
                </div>

                <button type="submit" className="btn-primary w-full cursor-pointer">
                  SEND MESSAGE <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* Success toast */}
              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute inset-x-8 bottom-8 bg-surface-elevated border border-hairline p-4 flex items-center gap-3"
                  >
                    <span className="w-2 h-2 bg-success rounded-full" />
                    <div>
                      <p className="text-caption text-on-dark">INQUIRY SENT</p>
                      <p className="font-serif text-muted text-sm">Khushal will respond shortly.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
