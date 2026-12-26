"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import profile from "@/data/profile.json";

const sections = ["experience", "projects", "skills", "education"];

// Stays at the top of the page and marks the section you are in
export default function Nav() {
  const [current, setCurrent] = useState("");
  const clicked = useRef("");

  useEffect(() => {
    function update() {
      const found = sections.map((id) => document.getElementById(id)).filter((el) => el !== null);
      if (!found.length) return;
      // the last sections are short, so at the bottom use the one that was clicked, or else the last one
      const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = found.filter((el) => el.getBoundingClientRect().top <= window.innerHeight * 0.35);
      const target = found.find((el) => el.id === clicked.current && el.getBoundingClientRect().top >= 0);
      setCurrent((isAtBottom ? target ?? found.at(-1) : passed.at(-1))?.id ?? "");
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header className="site-nav">
      <a href="#content" className="skip-link">Skip to content</a>
      <nav aria-label="Main">
        <Link href="/" className="site-nav-name">{profile.name}</Link>
        <ul>
          {sections.map((id) => (
            <li key={id}>
              <Link
                href={`/#${id}`}
                aria-current={current === id ? "location" : undefined}
                onClick={() => {
                  clicked.current = id;
                  // when the page is already at the bottom, nothing scrolls to trigger the update
                  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) setCurrent(id);
                }}
              >
                {id[0].toUpperCase() + id.slice(1)}
              </Link>
            </li>
          ))}
          <li><a href={profile.resume}>Resume</a></li>
        </ul>
      </nav>
    </header>
  );
}
