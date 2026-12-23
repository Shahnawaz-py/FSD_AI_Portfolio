"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Code2, AlertCircle, RefreshCw } from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface SkillCardItem {
  _id?: string;
  id?: string;
  logo?: string;
  name: string;
  area?: string;
  areaId?: string | null;
  orderIndex?: number;
}

interface SkillAreaItem {
  _id: string;
  name: string;
  orderIndex?: number;
  skillCount?: number;
}

const DEVICON_MAP: Record<string, string> = {
  html: "html5/html5-original.svg",
  html5: "html5/html5-original.svg",
  css: "css3/css3-original.svg",
  css3: "css3/css3-original.svg",
  js: "javascript/javascript-original.svg",
  javascript: "javascript/javascript-original.svg",
  ts: "typescript/typescript-original.svg",
  typescript: "typescript/typescript-original.svg",
  react: "react/react-original.svg",
  reactjs: "react/react-original.svg",
  "react.js": "react/react-original.svg",
  next: "nextjs/nextjs-original.svg",
  nextjs: "nextjs/nextjs-original.svg",
  "next.js": "nextjs/nextjs-original.svg",
  three: "threejs/threejs-original.svg",
  threejs: "threejs/threejs-original.svg",
  "three.js": "threejs/threejs-original.svg",
  tailwind: "tailwindcss/tailwindcss-original.svg",
  tailwindcss: "tailwindcss/tailwindcss-original.svg",
  "tailwind css": "tailwindcss/tailwindcss-original.svg",
  node: "nodejs/nodejs-original.svg",
  nodejs: "nodejs/nodejs-original.svg",
  "node.js": "nodejs/nodejs-original.svg",
  express: "express/express-original.svg",
  expressjs: "express/express-original.svg",
  "express.js": "express/express-original.svg",
  python: "python/python-original.svg",
  java: "java/java-original.svg",
  mongo: "mongodb/mongodb-original.svg",
  mongodb: "mongodb/mongodb-original.svg",
  sql: "postgresql/postgresql-original.svg",
  postgres: "postgresql/postgresql-original.svg",
  postgresql: "postgresql/postgresql-original.svg",
  mysql: "mysql/mysql-original.svg",
  ws: "socketio/socketio-original.svg",
  websockets: "socketio/socketio-original.svg",
  socketio: "socketio/socketio-original.svg",
  rest: "postman/postman-original.svg",
  "rest apis": "postman/postman-original.svg",
  postman: "postman/postman-original.svg",
  pandas: "pandas/pandas-original.svg",
  git: "git/git-original.svg",
  "git & github": "git/git-original.svg",
  github: "github/github-original.svg",
  figma: "figma/figma-original.svg",
  docker: "docker/docker-original.svg",
  firebase: "firebase/firebase-plain.svg",
  redis: "redis/redis-original.svg",
  graphql: "graphql/graphql-plain.svg",
  linux: "linux/linux-original.svg",
  vscode: "vscode/vscode-original.svg",
  "c++": "cplusplus/cplusplus-original.svg",
  cpp: "cplusplus/cplusplus-original.svg",
  c: "c/c-original.svg",
};

export function SkillIcon({ logoKey, name }: { logoKey: string; name: string }) {
  const [failedLogoKey, setFailedLogoKey] = useState<string | null>(null);
  const rawLogo = logoKey.trim();
  const key = rawLogo.toLowerCase();
  const imgFailed = failedLogoKey === logoKey;

  if (key === "powerbi" || key === "power bi") {
    return (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="11" width="4" height="10" rx="1" fill="#F2C811" />
        <rect x="10" y="7" width="4" height="14" rx="1" fill="#E8B308" />
        <rect x="17" y="3" width="4" height="18" rx="1" fill="#CA8A04" />
      </svg>
    );
  }

  if (key === "ai" || key === "openai") {
    return (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="#10A37F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" stroke="#10A37F" strokeWidth="1.5" />
        <path d="M12 7v10M7 12h10" stroke="#10A37F" strokeWidth="2" />
      </svg>
    );
  }

  if (imgFailed || !rawLogo) {
    return <Code2 className="h-8 w-8 text-[#356DF3]" />;
  }

  const isDirectSrc =
    key.startsWith("data:image/") ||
    key.startsWith("http://") ||
    key.startsWith("https://") ||
    rawLogo.startsWith("/");

  const iconUrl = isDirectSrc
    ? rawLogo
    : DEVICON_MAP[key]
      ? `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${DEVICON_MAP[key]}`
      : `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${key}/${key}-original.svg`;

  return (
    <img
      src={iconUrl}
      alt={`${name} logo`}
      className="h-8 w-8 object-contain"
      loading="lazy"
      onError={() => setFailedLogoKey(logoKey)}
    />
  );
}

export default function Skills() {
  const [skillsList, setSkillsList] = useState<SkillCardItem[]>([]);
  const [areasList, setAreasList] = useState<SkillAreaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isGridVisible, setIsGridVisible] = useState(false);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const loadSkills = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [skillsRes, areasRes] = await Promise.all([
        fetch(`${API_BASE}/skills`, { cache: "no-store" }),
        fetch(`${API_BASE}/skills/areas`, { cache: "no-store" }).catch(() => null),
      ]);

      if (!skillsRes.ok) {
        throw new Error(`Failed to fetch skills (HTTP ${skillsRes.status})`);
      }

      const skillsData = await skillsRes.json();
      const validSkills = Array.isArray(skillsData)
        ? skillsData.filter((item) => item && item.name && item.logo)
        : [];
      setSkillsList(validSkills);

      if (areasRes && areasRes.ok) {
        const areasData = await areasRes.json();
        setAreasList(
          Array.isArray(areasData)
            ? areasData.filter((a) => a && typeof a.name === "string" && a.name.trim())
            : []
        );
      } else {
        // Fallback: preserve compatibility if an older backend doesn't yet expose /areas
        setAreasList([]);
      }
    } catch {
      setError("Could not load skills right now. Please try again.");
      setSkillsList([]);
      setAreasList([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSkills();
  }, [loadSkills]);

  // Build ordered category groups directly from database SkillArea records + any skill areas
  const groupedSkills: { key: string; area: string; items: SkillCardItem[] }[] = areasList.map(
    (areaDoc) => ({
      key: areaDoc._id || areaDoc.name,
      area: areaDoc.name.trim(),
      items: [],
    })
  );

  for (const skill of skillsList) {
    const areaName = (skill.area || "Tools & Design").trim();
    const existing = groupedSkills.find(
      (g) =>
        (g.key && skill.areaId && String(g.key) === String(skill.areaId)) ||
        g.area.toLowerCase() === areaName.toLowerCase()
    );
    if (existing) {
      existing.items.push(skill);
    } else {
      groupedSkills.push({ key: areaName, area: areaName, items: [skill] });
    }
  }

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          setIsGridVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(grid);
    return () => observer.disconnect();
  }, [loading, groupedSkills.length]);

  return (
    <section id="skills" className="relative py-20 lg:py-28 bg-transparent transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12">
          <div className="max-w-2xl">
            <span className="text-base sm:text-lg font-bold text-[#356df3] tracking-normal mb-2 inline-block">
              My Toolkit
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#101828] dark:text-[#f9fafb] tracking-tight">
              Technologies I Work With
            </h2>
          </div>
        </div>

        {/* Grouped Area Panels */}
        {loading ? (
          <div className="space-y-6 animate-pulse" aria-busy="true" aria-label="Loading skills">
            {[4, 3, 2].map((count, gIdx) => (
              <div
                key={gIdx}
                className="rounded-2xl bg-[#111827]/75 backdrop-blur-md border border-white/10 p-5 sm:p-6 space-y-5"
              >
                <div className="flex items-center justify-between">
                  <div className="h-5 w-32 rounded bg-white/10" />
                  <div className="h-4 w-8 rounded bg-white/8" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  {Array.from({ length: count }).map((_, idx) => (
                    <div
                      key={idx}
                      className="px-4 py-3.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-center gap-3.5"
                    >
                      <div className="h-10 w-10 rounded-xl bg-white/12 shrink-0" />
                      <div className="h-4 w-24 rounded bg-white/10" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="py-12 px-6 text-center rounded-2xl bg-[#111827]/75 backdrop-blur-md border border-red-500/30 space-y-3">
            <AlertCircle className="h-6 w-6 text-red-400 mx-auto" />
            <p className="text-sm text-[#f9fafb]">{error}</p>
            <button
              type="button"
              onClick={loadSkills}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#356df3] hover:bg-[#2754c5] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Retry</span>
            </button>
          </div>
        ) : groupedSkills.length === 0 ? (
          <div className="py-12 text-center text-sm text-[#667085] dark:text-[#F4F6F8] bg-white dark:bg-[#111827] border border-[#e4e7ec] dark:border-[#1f2937] rounded-2xl">
            No skills added yet
          </div>
        ) : (
          <div ref={gridRef} className="space-y-6">
            {groupedSkills.map((group, gIdx) => (
              <div
                key={group.key}
                style={{
                  transitionProperty: "transform, opacity",
                  transitionDuration: "900ms",
                  transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                  transitionDelay: isGridVisible ? `${gIdx * 160}ms` : "0ms",
                  transform: isGridVisible ? "translateY(0px)" : "translateY(28px)",
                  opacity: isGridVisible ? 1 : 0,
                }}
                className="rounded-2xl bg-[#111827]/75 backdrop-blur-md border border-white/10 p-5 sm:p-6 shadow-[0_8px_32px_rgba(0,0,0,0.3)] inset-shadow-xs inset-shadow-white/5"
              >
                {/* Area Header + Zero-Padded Count */}
                <div className="flex items-center justify-between gap-4 mb-5">
                  <h3 className="text-base sm:text-lg font-bold text-[#f9fafb] tracking-tight">
                    {group.area}
                  </h3>
                  <span className="text-xs font-mono text-[#9ca3af] tabular-nums">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </div>

                {/* 4-Column Horizontal Skill Cards (or empty category notice) */}
                {group.items.length === 0 ? (
                  <div className="px-4 py-5 rounded-xl bg-white/[0.03] border border-dashed border-white/10 text-xs text-[#9ca3af] text-center">
                    No skills added in this category yet.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                    {group.items.map((skill, idx) => (
                      <div
                        key={skill._id || skill.id || idx}
                        className="px-4 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 hover:border-[#356df3]/55 hover:-translate-y-0.5 transition-[transform,background-color,border-color] duration-150 ease-out group flex items-center gap-3.5"
                      >
                        <div className="h-10 w-10 rounded-xl bg-white shadow-xs flex items-center justify-center shrink-0">
                          <SkillIcon logoKey={skill.logo || skill.id || skill.name} name={skill.name} />
                        </div>
                        <span className="text-sm font-semibold text-[#f9fafb] group-hover:text-[#60a5fa] transition-colors tracking-tight truncate">
                          {skill.name}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
