"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { NAV_LINKS, SITE } from "@/constants";

export default function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const toggleTheme = () => setTheme(resolvedTheme === "dark" ? "light" : "dark");

  return (
    <header className="sticky top-0 z-50 w-full bg-transparent">
      {/* On utilise grid ou flex avec 3 zones égales pour centrer le milieu */}
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-10">
        
        {/* ZONE GAUCHE : Logo */}
        <div className="flex-1">
          <Link href="/" className="text-xl font-black tracking-tighter text-white uppercase">
            {SITE.name.split(' ')[0]}<span className="text-indigo-500">.</span>
          </Link>
        </div>

        {/* ZONE CENTRE : Liens (uniquement sur desktop) */}
        <div className="hidden flex-1 justify-center sm:flex">
          <ul className="flex items-center gap-8 text-[13px] font-medium uppercase tracking-widest text-slate-400">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-all hover:text-indigo-400">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ZONE DROITE : Theme + Bouton Action */}
        <div className="flex flex-1 items-center justify-end gap-6">
          <button
            type="button"
            onClick={toggleTheme}
            className="text-slate-400 hover:text-white transition-colors"
          >
            {mounted && resolvedTheme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>

          <Link
            href="#contact"
            className="hidden rounded-lg bg-indigo-600 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-indigo-500 sm:block"
          >
            Hire Me
          </Link>
        </div>

      </nav>
    </header>
  );
}

// ... gardez vos fonctions SunIcon et MoonIcon inchangées

function SunIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}
