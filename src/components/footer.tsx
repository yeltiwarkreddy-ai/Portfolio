"use client";

import Link from "next/link";

const columns = [
  {
    title: "PORTFOLIO",
    links: [
      { name: "About", href: "#about" },
      { name: "Skills", href: "#skills" },
      { name: "Journey", href: "#journey" },
    ],
  },
  {
    title: "WORK",
    links: [
      { name: "Projects", href: "#projects" },
      { name: "Services", href: "#services" },
      { name: "Insights", href: "#blog" },
    ],
  },
  {
    title: "CONNECT",
    links: [
      { name: "Email", href: "mailto:khushalreddy44@gmail.com" },
      { name: "LinkedIn", href: "https://linkedin.com" },
      { name: "Instagram", href: "https://instagram.com" },
      { name: "WhatsApp", href: "https://wa.me/917989827299" },
    ],
  },
  {
    title: "LEGAL",
    links: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-canvas border-t border-hairline pt-16 pb-10">
      <div className="max-w-[1280px] mx-auto px-10">
        {/* 4-column link grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-caption text-muted-soft mb-6">{col.title}</h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="font-serif text-muted text-sm hover:text-on-dark transition-colors"
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Centered wordmark */}
        <div className="border-t border-hairline pt-10 flex flex-col items-center gap-6">
          <Link href="/" className="text-wordmark hover:opacity-70 transition-opacity">
            KHUSHAL
          </Link>
          <p className="font-serif text-muted-soft text-xs text-center">
            &copy; {new Date().getFullYear()} Khushal Reddy. Built with Next.js, Framer Motion & Tailwind.
          </p>
        </div>
      </div>
    </footer>
  );
}
