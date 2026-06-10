"use client";

import { useState, useEffect } from "react";

const themes = [
  {
    id: "black",
    label: "Black",
    swatch: "#1C2030",
    vars: {
      "--bg-primary":   "#080A0F",
      "--bg-secondary": "#0D0F18",
      "--bg-footer":    "#050608",
      "--bg-card":      "#111420",
    },
  },
  {
    id: "navy",
    label: "Navy",
    swatch: "#1A2B6E",
    vars: {
      "--bg-primary":   "#06091F",
      "--bg-secondary": "#090E2C",
      "--bg-footer":    "#030511",
      "--bg-card":      "#0F1435",
    },
  },
  {
    id: "forest",
    label: "Forest",
    swatch: "#1A3C28",
    vars: {
      "--bg-primary":   "#071510",
      "--bg-secondary": "#0C1E18",
      "--bg-footer":    "#040A08",
      "--bg-card":      "#112218",
    },
  },
  {
    id: "slate",
    label: "Slate",
    swatch: "#2C3040",
    vars: {
      "--bg-primary":   "#10121A",
      "--bg-secondary": "#161820",
      "--bg-footer":    "#080A10",
      "--bg-card":      "#1C2028",
    },
  },
] as const;

type ThemeId = (typeof themes)[number]["id"];

function applyTheme(id: ThemeId) {
  const theme = themes.find((t) => t.id === id)!;
  const root = document.documentElement;
  Object.entries(theme.vars).forEach(([prop, val]) =>
    root.style.setProperty(prop, val)
  );
}

export default function ThemeSwitcher() {
  const [active, setActive] = useState<ThemeId>("black");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = (localStorage.getItem("veritas-theme") as ThemeId) || "black";
    setActive(saved);
    applyTheme(saved);
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const handleSelect = (id: ThemeId) => {
    setActive(id);
    applyTheme(id);
    localStorage.setItem("veritas-theme", id);
  };

  return (
    <div
      className="fixed right-0 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-1.5"
      role="group"
      aria-label="Background theme"
    >
      {themes.map((theme) => {
        const isActive = active === theme.id;
        return (
          <button
            key={theme.id}
            onClick={() => handleSelect(theme.id)}
            aria-label={`${theme.label} background`}
            title={theme.label}
            className={`
              relative h-8 rounded-l-lg border-y border-l
              transition-all duration-300 ease-in-out
              ${isActive
                ? "w-10 border-[#00A99D] shadow-lg shadow-[#00A99D]/25"
                : "w-6 border-white/10 hover:w-9 hover:border-white/25"}
            `}
            style={{ backgroundColor: theme.swatch }}
          >
            {/* Active tick */}
            {isActive && (
              <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <svg
                  viewBox="0 0 10 10"
                  className="w-3 h-3"
                  fill="none"
                  stroke="#00A99D"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="1.5,5 4,7.5 8.5,2.5" />
                </svg>
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
