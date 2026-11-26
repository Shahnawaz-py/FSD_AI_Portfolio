"use client";

import { useState, useEffect } from "react";
import { Code2 } from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface SkillCardItem {
  _id?: string;
  id?: string;
  logo?: string;
  name: string;
  level: "Basic" | "Intermediate" | "Advanced";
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
  const [imgFailed, setImgFailed] = useState(false);
  const key = logoKey.trim().toLowerCase();

  useEffect(() => {
    setImgFailed(false);
  }, [logoKey]);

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

  if (imgFailed || !key) {
    return <Code2 className="h-8 w-8 text-[#356DF3]" />;
  }

  const deviconUrl = key.startsWith("http://") || key.startsWith("https://")
    ? key
    : DEVICON_MAP[key]
      ? `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${DEVICON_MAP[key]}`
      : `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${key}/${key}-original.svg`;

  return (
    <img
      src={deviconUrl}
      alt={`${name} logo`}
      className="h-8 w-8 object-contain"
      loading="lazy"
      onError={() => setImgFailed(true)}
    />
  );
}

export default function Skills() {
  const [skillsList, setSkillsList] = useState<SkillCardItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLevel, setSelectedLevel] = useState<"All" | "Basic" | "Intermediate" | "Advanced">("All");

  useEffect(() => {
    fetch(`${API_BASE}/skills`)
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error("Failed to load skills");
      })
      .then((data) => {
        if (Array.isArray(data)) {
          const validSkills = data.filter((item) => item && item.name && item.logo);
          setSkillsList(validSkills);
        } else {
          setSkillsList([]);
        }
      })
      .catch(() => {
        setSkillsList([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const filteredSkills = selectedLevel === "All"
    ? skillsList
    : skillsList.filter((skill) => skill.level === selectedLevel);

  return (
    <section id="skills" className="relative py-20 lg:py-28 bg-[#e4e7ec]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="text-base sm:text-lg font-bold text-[#356df3] tracking-normal mb-2 inline-block">
              My Toolkit
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#101828] tracking-tight">
              Technologies I Work With
            </h2>
          </div>

          {/* Compact Filters: All, Basic, Intermediate, Advance */}
          <div className="inline-flex items-center p-1 rounded-xl bg-white border border-[#e4e7ec] shadow-2xs self-start md:self-auto gap-0.5">
            {(["All", "Basic", "Intermediate", "Advanced"] as const).map((lvl) => {
              const isSelected = selectedLevel === lvl;
              const label = lvl === "Advanced" ? "Advance" : lvl;
              const count = lvl === "All" ? skillsList.length : skillsList.filter((s) => s.level === lvl).length;

              return (
                <button
                  key={lvl}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${isSelected
                    ? "bg-[#101828] text-white shadow-xs font-semibold"
                    : "text-[#667085] hover:text-[#101828] hover:bg-[#f8f9fb]"
                    }`}
                >
                  <span>{label}</span>
                  <span className={`text-[10px] font-mono ${isSelected ? "text-slate-300" : "text-[#98a2b3]"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Individual Skills Grid with Larger Icons, Names & Expertise Level */}
        {loading ? (
          <div className="py-12 text-center text-sm text-[#667085] bg-white border border-[#e4e7ec] rounded-2xl">
            Loading skills...
          </div>
        ) : filteredSkills.length === 0 ? (
          <div className="py-12 text-center text-sm text-[#667085] bg-white border border-[#e4e7ec] rounded-2xl">
            No skills added yet
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
            {filteredSkills.map((skill, idx) => (
              <div
                key={skill._id || skill.id || idx}
                className="editorial-card p-4 sm:p-5 bg-white border border-[#e4e7ec] rounded-2xl hover:border-[#356df3]/40 hover:-translate-y-1.5 transition-all duration-200 shadow-2xs group flex flex-col items-center justify-center text-center gap-2"
              >
                {/* Devicon Logo Container */}
                <div className="h-14 w-14 rounded-2xl bg-[#f8f9fb] border border-[#e4e7ec] group-hover:bg-white group-hover:border-[#cbd5e1] group-hover:shadow-xs transition-all flex items-center justify-center shrink-0 mb-1">
                  <SkillIcon logoKey={skill.logo || skill.id || skill.name} name={skill.name} />
                </div>

                {/* Name of Skill */}
                <h3 className="text-sm sm:text-base font-bold text-[#101828] group-hover:text-[#356df3] transition-colors tracking-tight">
                  {skill.name}
                </h3>

                {/* Expertise Level in Brackets */}
                <span className="text-[11px] sm:text-xs font-mono text-[#667085] group-hover:text-[#356df3] transition-colors">
                  ({skill.level === "Advanced" ? "advance" : skill.level.toLowerCase()})
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
