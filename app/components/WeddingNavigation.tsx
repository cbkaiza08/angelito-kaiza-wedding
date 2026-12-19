
"use client";

import { useState } from "react";

const links = [
  { label: "Angelito & Kaiza", href: "#home" },
  { label: "Detalye", href: "#details" },
  { label: "Mga Gabay", href: "#entourage" },
  { label: "Mga Abay", href: "#abay" },
  { label: "Kasuotan", href: "#attire" },
  { label: "Kumpirmasyon", href: "#confirmation" },
  { label: "Mga Larawan", href: "#memories" },
];

export default function WeddingNavigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="wedding-nav">
      {isOpen && (
        <div className="wedding-nav-links">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}

      <button
        className="wedding-nav-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        {isOpen ? "✕ Isara" : "☰ Menu"}
      </button>
    </nav>
  );
}
