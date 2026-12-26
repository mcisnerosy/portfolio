"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import profile from "@/data/profile.json";

const sections = ["experience", "projects", "skills", "education"];

// Stays at the top of the page and marks the section you are in
export default function Nav() {
  const [current, setCurrent] = useState("");

  useEffect(() => {
    function update() {
      const found = sections.map((id) => document.getElementById(id)).filter((el) => el !== null);
      if (!found.length) return;
      // the last section is short, so reaching the bottom counts as being in it
      const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = found.filter((el) => el.getBoundingClientRect().top <= window.innerHeight * 0.35);
      setCurrent((isAtBottom ? found.at(-1) : passed.at(-1))?.id ?? "");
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
              <Link href={`/#${id}`} aria-current={current === id ? "location" : undefined}>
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
