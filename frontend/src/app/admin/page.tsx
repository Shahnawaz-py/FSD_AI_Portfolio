"use client";

import { useState, useEffect } from "react";
import {
  FolderKanban,
  Briefcase,
  GraduationCap,
  Sparkles,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  AlertCircle,
  Database,
  LogOut,
  ExternalLink,
  RefreshCw,
  X,
  Save,
} from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [email, setEmail] = useState("admin@shahnawaz.dev");
  const [password, setPassword] = useState("admin123");
  const [authError, setAuthError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Active Tab
  const [activeTab, setActiveTab] = useState<"projects" | "experience" | "academics" | "skills">("projects");

  // Server health
  const [apiOnline, setApiOnline] = useState<boolean | null>(null);
  const [statusMessage, setStatusMessage] = useState("");

  // Data states
  const [projects, setProjects] = useState<any[]>([]);
  const [experiences, setExperiences] = useState<any[]>([]);
  const [academics, setAcademics] = useState<any[]>([]);
  const [skills, setSkills] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // Modal State
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"projects" | "experience" | "academics" | "skills">("projects");

  // Check stored token on load
  useEffect(() => {
    const savedToken = localStorage.getItem("portfolio_admin_token");
    if (savedToken) {
      setToken(savedToken);
    }
    checkServerHealth();
  }, []);

  // Fetch data when authenticated and tab changes
  useEffect(() => {
    if (token) {
      fetchTabData(activeTab);
    }
  }, [token, activeTab]);

  const checkServerHealth = async () => {
    try {
      const res = await fetch(`${API_BASE}/health`);
      if (res.ok) {
        setApiOnline(true);
      } else {
        setApiOnline(false);
      }
    } catch {
      setApiOnline(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setAuthError("");

    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (res.ok && data.token) {
        setToken(data.token);
        localStorage.setItem("portfolio_admin_token", data.token);
        setStatusMessage("Logged in successfully!");
        setApiOnline(true);
      } else {
        setAuthError(data.message || "Invalid email or password");
      }
    } catch (err: any) {
      setAuthError("Failed to connect to Express backend on http://localhost:5000. Ensure the backend server is running.");
      setApiOnline(false);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem("portfolio_admin_token");
    setStatusMessage("Logged out.");
  };

  const fetchTabData = async (tab: string) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/${tab}`);
      if (res.ok) {
        const data = await res.json();
        if (tab === "projects") setProjects(data);
        if (tab === "experience") setExperiences(data);
        if (tab === "academics") setAcademics(data);
        if (tab === "skills") setSkills(data);
        setApiOnline(true);
      }
    } catch (err) {
      console.error(err);
      setApiOnline(false);
    } finally {
      setLoading(false);
    }
  };

  const handleSeedData = async () => {
    if (!confirm("This will push all current portfolio data (Projects, Experience, Academics, Skills) into MongoDB. Continue?")) return;
    setStatusMessage("Seeding MongoDB database...");

    try {
      const res = await fetch(`${API_BASE}/auth/seed`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (res.ok) {
        setStatusMessage("Database seeded successfully with all current portfolio items!");
        fetchTabData(activeTab);
      } else {
        setStatusMessage(`Seed error: ${data.message}`);
      }
    } catch (err: any) {
      setStatusMessage("Failed to run seed: Backend unreachable.");
    }
  };

  const handleDelete = async (tab: string, id: string) => {
    if (!confirm("Are you sure you want to delete this entry?")) return;

    try {
      const res = await fetch(`${API_BASE}/${tab}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        setStatusMessage("Item deleted successfully.");
        fetchTabData(tab);
      } else {
        alert("Failed to delete item.");
      }
    } catch (err) {
      alert("Error connecting to server.");
    }
  };

  const openCreateModal = (type: "projects" | "experience" | "academics" | "skills") => {
    setModalType(type);
    if (type === "projects") {
      setEditingItem({
        title: "",
        category: "Full-Stack Web Application",
        subtitle: "",
        description: "",
        problemSolved: "",
        features: "",
        technologies: "",
        githubUrl: "https://github.com",
        liveUrl: "",
        previewType: "chat",
      });
    } else if (type === "experience") {
      setEditingItem({
        role: "",
        organization: "",
        period: "",
        location: "Remote",
        workMode: "Internship",
        responsibilities: "",
        technologies: "",
      });
    } else if (type === "academics") {
      setEditingItem({
        qualification: "",
        institution: "",
        duration: "",
        status: "",
        relevantSubjects: "",
      });
    } else if (type === "skills") {
      setEditingItem({
        category: "",
        description: "",
        skills: "",
      });
    }
    setIsModalOpen(true);
  };

  const openEditModal = (type: "projects" | "experience" | "academics" | "skills", item: any) => {
    setModalType(type);
    const itemCopy = { ...item };
    if (Array.isArray(itemCopy.features)) itemCopy.features = itemCopy.features.join("\n");
    if (Array.isArray(itemCopy.technologies)) itemCopy.technologies = itemCopy.technologies.join(", ");
    if (Array.isArray(itemCopy.responsibilities)) itemCopy.responsibilities = itemCopy.responsibilities.join("\n");
    if (Array.isArray(itemCopy.relevantSubjects)) itemCopy.relevantSubjects = itemCopy.relevantSubjects.join(", ");
    if (Array.isArray(itemCopy.skills)) {
      itemCopy.skills = itemCopy.skills.map((s: any) => s.name || s).join(", ");
    }
    setEditingItem(itemCopy);
    setIsModalOpen(true);
  };

  const handleSaveModal = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { ...editingItem };

    // Format arrays
    if (typeof payload.features === "string") {
      payload.features = payload.features.split("\n").map((s: string) => s.trim()).filter(Boolean);
    }
    if (typeof payload.technologies === "string") {
      payload.technologies = payload.technologies.split(",").map((s: string) => s.trim()).filter(Boolean);
    }
    if (typeof payload.responsibilities === "string") {
      payload.responsibilities = payload.responsibilities.split("\n").map((s: string) => s.trim()).filter(Boolean);
    }
    if (typeof payload.relevantSubjects === "string") {
      payload.relevantSubjects = payload.relevantSubjects.split(",").map((s: string) => s.trim()).filter(Boolean);
    }
    if (typeof payload.skills === "string") {
      payload.skills = payload.skills.split(",").map((s: string) => ({ name: s.trim(), level: "Intermediate" })).filter((s: any) => s.name);
    }

    const isEdit = !!payload._id;
    const url = isEdit ? `${API_BASE}/${modalType}/${payload._id}` : `${API_BASE}/${modalType}`;
    const method = isEdit ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setIsModalOpen(false);
        setStatusMessage(`${modalType.slice(0, -1)} saved successfully!`);
        fetchTabData(modalType);
      } else {
        const data = await res.json();
        alert(data.message || "Failed to save.");
      }
    } catch (err) {
      alert("Error communicating with server.");
    }
  };

  // If not authenticated, render Login Screen
  if (!token) {
    return (
      <div className="min-h-screen bg-[#f8f9fb] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white border border-[#e4e7ec] rounded-2xl shadow-sm p-6 sm:p-8">
          <div className="text-center mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-blue-50 text-[#356df3] border border-blue-200 mb-3">
              <Database className="h-3.5 w-3.5" />
              Express + MongoDB Hub
            </span>
            <h1 className="text-2xl font-bold text-[#101828]">Admin Authentication</h1>
            <p className="text-sm text-[#475467] mt-1">Manage Skills, Projects, Experience &amp; Academics</p>
          </div>

          {authError && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg flex items-start gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold font-mono text-[#344054] mb-1">Admin Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#d0d5dd] rounded-lg focus:outline-none focus:border-[#356df3] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="block text-xs font-bold font-mono text-[#344054] mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#d0d5dd] rounded-lg focus:outline-none focus:border-[#356df3] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-2.5 bg-[#356df3] text-white font-medium text-sm rounded-lg hover:bg-[#2754c5] transition-colors disabled:opacity-50"
            >
              {isLoggingIn ? "Authenticating..." : "Sign In to Admin Panel"}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-[#f2f4f7] text-center">
            <span className="text-xs text-[#667085]">
              Default login: <code className="bg-[#f8f9fb] px-1 py-0.5 rounded text-[#101828]">admin@shahnawaz.dev</code> / <code className="bg-[#f8f9fb] px-1 py-0.5 rounded text-[#101828]">admin123</code>
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f9fb] text-[#101828]">
      {/* Top Navbar */}
      <header className="bg-white border-b border-[#e4e7ec] sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-[#101828] flex items-center gap-2">
              <Database className="h-5 w-5 text-[#356df3]" />
              Portfolio Admin Hub
            </h1>

            {/* Health status badge */}
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                apiOnline
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : "bg-amber-50 text-amber-700 border-amber-200"
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${apiOnline ? "bg-emerald-500" : "bg-amber-500"}`} />
              {apiOnline ? "Express + MongoDB Online" : "Backend Offline"}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={handleSeedData}
              title="Push all pre-existing portfolio data to MongoDB"
              className="px-3 py-1.5 text-xs font-medium bg-white text-[#344054] border border-[#d0d5dd] rounded-lg hover:bg-[#f8f9fb] flex items-center gap-1.5 transition-colors"
            >
              <RefreshCw className="h-3.5 w-3.5 text-[#356df3]" />
              <span className="hidden sm:inline">Push Default Data to DB</span>
              <span className="sm:hidden">Seed DB</span>
            </button>

            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 text-xs font-medium bg-white text-[#344054] border border-[#d0d5dd] rounded-lg hover:bg-[#f8f9fb] flex items-center gap-1.5 transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>View Portfolio</span>
            </a>

            <button
              onClick={handleLogout}
              className="px-3 py-1.5 text-xs font-medium bg-red-50 text-red-700 border border-red-200 rounded-lg hover:bg-red-100 flex items-center gap-1.5 transition-colors"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {statusMessage && (
          <div className="mb-6 p-3.5 bg-blue-50 border border-blue-200 text-[#356df3] text-sm rounded-xl flex items-center justify-between">
            <span className="flex items-center gap-2 font-medium">
              <CheckCircle2 className="h-4 w-4" />
              {statusMessage}
            </span>
            <button onClick={() => setStatusMessage("")} className="text-xs hover:underline">
              Dismiss
            </button>
          </div>
        )}

        {/* Tab Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-[#e4e7ec] pb-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTab("projects")}
              className={`px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-all ${
                activeTab === "projects"
                  ? "bg-[#356df3] text-white shadow-xs"
                  : "bg-white text-[#475467] border border-[#e4e7ec] hover:bg-[#f8f9fb]"
              }`}
            >
              <FolderKanban className="h-4 w-4" />
              Projects ({projects.length})
            </button>

            <button
              onClick={() => setActiveTab("experience")}
              className={`px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-all ${
                activeTab === "experience"
                  ? "bg-[#356df3] text-white shadow-xs"
                  : "bg-white text-[#475467] border border-[#e4e7ec] hover:bg-[#f8f9fb]"
              }`}
            >
              <Briefcase className="h-4 w-4" />
              Experience ({experiences.length})
            </button>

            <button
              onClick={() => setActiveTab("academics")}
              className={`px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-all ${
                activeTab === "academics"
                  ? "bg-[#356df3] text-white shadow-xs"
                  : "bg-white text-[#475467] border border-[#e4e7ec] hover:bg-[#f8f9fb]"
              }`}
            >
              <GraduationCap className="h-4 w-4" />
              Academics ({academics.length})
            </button>

            <button
              onClick={() => setActiveTab("skills")}
              className={`px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-all ${
                activeTab === "skills"
                  ? "bg-[#356df3] text-white shadow-xs"
                  : "bg-white text-[#475467] border border-[#e4e7ec] hover:bg-[#f8f9fb]"
              }`}
            >
              <Sparkles className="h-4 w-4" />
              Skills ({skills.length})
            </button>
          </div>

          <button
            onClick={() => openCreateModal(activeTab)}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm rounded-lg flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Add New {activeTab.slice(0, -1)}</span>
          </button>
        </div>

        {/* Tab Content Display */}
        {loading ? (
          <div className="py-16 text-center text-[#667085] text-sm">
            <RefreshCw className="h-6 w-6 animate-spin mx-auto text-[#356df3] mb-2" />
            Loading entries from database...
          </div>
        ) : (
          <div className="space-y-4">
            {/* PROJECTS TAB */}
            {activeTab === "projects" && (
              <>
                {projects.length === 0 ? (
                  <div className="p-12 text-center bg-white border border-dashed border-[#d0d5dd] rounded-2xl">
                    <p className="text-[#667085] text-sm mb-3">No projects found in database.</p>
                    <button
                      onClick={handleSeedData}
                      className="px-4 py-2 text-xs font-medium bg-[#356df3] text-white rounded-lg hover:bg-[#2754c5]"
                    >
                      Seed Current Projects from Portfolio
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4">
                    {projects.map((proj) => (
                      <div
                        key={proj._id || proj.title}
                        className="bg-white border border-[#e4e7ec] rounded-xl p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-blue-50 text-[#356df3]">
                              {proj.category}
                            </span>
                          </div>
                          <h3 className="text-lg font-bold text-[#101828]">{proj.title}</h3>
                          <p className="text-xs text-[#475467]">{proj.subtitle}</p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {proj.technologies?.map((tech: string) => (
                              <span
                                key={tech}
                                className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#f8f9fb] border border-[#e4e7ec] text-[#344054]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => openEditModal("projects", proj)}
                            className="p-2 text-xs text-[#344054] border border-[#d0d5dd] rounded-lg hover:bg-[#f8f9fb] flex items-center gap-1"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => handleDelete("projects", proj._id)}
                            className="p-2 text-xs text-red-600 border border-red-200 rounded-lg hover:bg-red-50 flex items-center gap-1"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* EXPERIENCE TAB */}
            {activeTab === "experience" && (
              <>
                {experiences.length === 0 ? (
                  <div className="p-12 text-center bg-white border border-dashed border-[#d0d5dd] rounded-2xl">
                    <p className="text-[#667085] text-sm mb-3">No experience entries found in database.</p>
                    <button
                      onClick={handleSeedData}
                      className="px-4 py-2 text-xs font-medium bg-[#356df3] text-white rounded-lg hover:bg-[#2754c5]"
                    >
                      Seed Current Experience from Portfolio
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4">
                    {experiences.map((exp) => (
                      <div
                        key={exp._id || exp.role}
                        className="bg-white border border-[#e4e7ec] rounded-xl p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-blue-50 text-[#356df3]">
                              {exp.workMode}
                            </span>
                            <span className="text-xs font-mono text-[#667085]">{exp.period}</span>
                          </div>
                          <h3 className="text-lg font-bold text-[#101828]">{exp.role}</h3>
                          <p className="text-xs font-semibold text-[#475467]">{exp.organization} · {exp.location}</p>
                          <ul className="text-xs text-[#344054] list-disc list-inside mt-2 space-y-0.5">
                            {exp.responsibilities?.slice(0, 2).map((r: string, idx: number) => (
                              <li key={idx}>{r}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => openEditModal("experience", exp)}
                            className="p-2 text-xs text-[#344054] border border-[#d0d5dd] rounded-lg hover:bg-[#f8f9fb] flex items-center gap-1"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => handleDelete("experience", exp._id)}
                            className="p-2 text-xs text-red-600 border border-red-200 rounded-lg hover:bg-red-50 flex items-center gap-1"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* ACADEMICS TAB */}
            {activeTab === "academics" && (
              <>
                {academics.length === 0 ? (
                  <div className="p-12 text-center bg-white border border-dashed border-[#d0d5dd] rounded-2xl">
                    <p className="text-[#667085] text-sm mb-3">No academic entries found in database.</p>
                    <button
                      onClick={handleSeedData}
                      className="px-4 py-2 text-xs font-medium bg-[#356df3] text-white rounded-lg hover:bg-[#2754c5]"
                    >
                      Seed Current Academics from Portfolio
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4">
                    {academics.map((acad) => (
                      <div
                        key={acad._id || acad.qualification}
                        className="bg-white border border-[#e4e7ec] rounded-xl p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <span className="text-xs font-mono text-[#356df3]">{acad.duration}</span>
                          <h3 className="text-lg font-bold text-[#101828]">{acad.qualification}</h3>
                          <p className="text-xs font-semibold text-[#475467]">{acad.institution}</p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {acad.relevantSubjects?.map((sub: string) => (
                              <span
                                key={sub}
                                className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#f8f9fb] border border-[#e4e7ec] text-[#344054]"
                              >
                                {sub}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => openEditModal("academics", acad)}
                            className="p-2 text-xs text-[#344054] border border-[#d0d5dd] rounded-lg hover:bg-[#f8f9fb] flex items-center gap-1"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => handleDelete("academics", acad._id)}
                            className="p-2 text-xs text-red-600 border border-red-200 rounded-lg hover:bg-red-50 flex items-center gap-1"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* SKILLS TAB */}
            {activeTab === "skills" && (
              <>
                {skills.length === 0 ? (
                  <div className="p-12 text-center bg-white border border-dashed border-[#d0d5dd] rounded-2xl">
                    <p className="text-[#667085] text-sm mb-3">No skill groups found in database.</p>
                    <button
                      onClick={handleSeedData}
                      className="px-4 py-2 text-xs font-medium bg-[#356df3] text-white rounded-lg hover:bg-[#2754c5]"
                    >
                      Seed Current Skills from Portfolio
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4">
                    {skills.map((grp) => (
                      <div
                        key={grp._id || grp.category}
                        className="bg-white border border-[#e4e7ec] rounded-xl p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <h3 className="text-lg font-bold text-[#101828]">{grp.category}</h3>
                          <p className="text-xs text-[#475467]">{grp.description}</p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {grp.skills?.map((sk: any, i: number) => (
                              <span
                                key={i}
                                className="text-[11px] font-mono px-2 py-0.5 rounded bg-blue-50 border border-blue-200 text-[#356df3]"
                              >
                                {sk.name || sk}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => openEditModal("skills", grp)}
                            className="p-2 text-xs text-[#344054] border border-[#d0d5dd] rounded-lg hover:bg-[#f8f9fb] flex items-center gap-1"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => handleDelete("skills", grp._id)}
                            className="p-2 text-xs text-red-600 border border-red-200 rounded-lg hover:bg-red-50 flex items-center gap-1"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </main>

      {/* Edit / Create Modal */}
      {isModalOpen && editingItem && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-[#e4e7ec] rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#e4e7ec] mb-4">
              <h2 className="text-lg font-bold text-[#101828]">
                {editingItem._id ? "Edit" : "Add New"} {modalType.slice(0, -1)}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-[#667085] hover:text-[#101828] rounded-md"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveModal} className="space-y-4">
              {modalType === "projects" && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold font-mono text-[#344054] mb-1">Project Title</label>
                      <input
                        type="text"
                        value={editingItem.title}
                        onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                        required
                        className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold font-mono text-[#344054] mb-1">Category</label>
                      <input
                        type="text"
                        value={editingItem.category}
                        onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                        required
                        className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold font-mono text-[#344054] mb-1">Subtitle</label>
                    <input
                      type="text"
                      value={editingItem.subtitle}
                      onChange={(e) => setEditingItem({ ...editingItem, subtitle: e.target.value })}
                      required
                      className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold font-mono text-[#344054] mb-1">Description</label>
                    <textarea
                      rows={2}
                      value={editingItem.description}
                      onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                      required
                      className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold font-mono text-[#344054] mb-1">Problem Solved</label>
                    <textarea
                      rows={2}
                      value={editingItem.problemSolved}
                      onChange={(e) => setEditingItem({ ...editingItem, problemSolved: e.target.value })}
                      required
                      className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold font-mono text-[#344054] mb-1">
                      Key Features (One per line)
                    </label>
                    <textarea
                      rows={3}
                      value={editingItem.features}
                      onChange={(e) => setEditingItem({ ...editingItem, features: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg font-mono text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold font-mono text-[#344054] mb-1">
                      Applied Technologies (Comma separated)
                    </label>
                    <input
                      type="text"
                      value={editingItem.technologies}
                      onChange={(e) => setEditingItem({ ...editingItem, technologies: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                      placeholder="React.js, Node.js, MongoDB"
                    />
                  </div>
                </>
              )}

              {modalType === "experience" && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold font-mono text-[#344054] mb-1">Role</label>
                      <input
                        type="text"
                        value={editingItem.role}
                        onChange={(e) => setEditingItem({ ...editingItem, role: e.target.value })}
                        required
                        className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold font-mono text-[#344054] mb-1">Organization</label>
                      <input
                        type="text"
                        value={editingItem.organization}
                        onChange={(e) => setEditingItem({ ...editingItem, organization: e.target.value })}
                        required
                        className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold font-mono text-[#344054] mb-1">Period</label>
                      <input
                        type="text"
                        value={editingItem.period}
                        onChange={(e) => setEditingItem({ ...editingItem, period: e.target.value })}
                        required
                        placeholder="2026 – Present"
                        className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold font-mono text-[#344054] mb-1">Location</label>
                      <input
                        type="text"
                        value={editingItem.location}
                        onChange={(e) => setEditingItem({ ...editingItem, location: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold font-mono text-[#344054] mb-1">Work Mode</label>
                      <input
                        type="text"
                        value={editingItem.workMode}
                        onChange={(e) => setEditingItem({ ...editingItem, workMode: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold font-mono text-[#344054] mb-1">
                      Responsibilities (One per line)
                    </label>
                    <textarea
                      rows={4}
                      value={editingItem.responsibilities}
                      onChange={(e) => setEditingItem({ ...editingItem, responsibilities: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg font-mono text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold font-mono text-[#344054] mb-1">
                      Technologies (Comma separated)
                    </label>
                    <input
                      type="text"
                      value={editingItem.technologies}
                      onChange={(e) => setEditingItem({ ...editingItem, technologies: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                    />
                  </div>
                </>
              )}

              {modalType === "academics" && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold font-mono text-[#344054] mb-1">Qualification</label>
                      <input
                        type="text"
                        value={editingItem.qualification}
                        onChange={(e) => setEditingItem({ ...editingItem, qualification: e.target.value })}
                        required
                        className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold font-mono text-[#344054] mb-1">Institution</label>
                      <input
                        type="text"
                        value={editingItem.institution}
                        onChange={(e) => setEditingItem({ ...editingItem, institution: e.target.value })}
                        required
                        className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold font-mono text-[#344054] mb-1">Duration</label>
                      <input
                        type="text"
                        value={editingItem.duration}
                        onChange={(e) => setEditingItem({ ...editingItem, duration: e.target.value })}
                        required
                        className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold font-mono text-[#344054] mb-1">Status</label>
                      <input
                        type="text"
                        value={editingItem.status}
                        onChange={(e) => setEditingItem({ ...editingItem, status: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold font-mono text-[#344054] mb-1">
                      Relevant Subjects / Competencies (Comma separated)
                    </label>
                    <textarea
                      rows={3}
                      value={editingItem.relevantSubjects}
                      onChange={(e) => setEditingItem({ ...editingItem, relevantSubjects: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                    />
                  </div>
                </>
              )}

              {modalType === "skills" && (
                <>
                  <div>
                    <label className="block text-xs font-bold font-mono text-[#344054] mb-1">Skill Category</label>
                    <input
                      type="text"
                      value={editingItem.category}
                      onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                      required
                      className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold font-mono text-[#344054] mb-1">Description</label>
                    <input
                      type="text"
                      value={editingItem.description}
                      onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold font-mono text-[#344054] mb-1">
                      Skills (Comma separated)
                    </label>
                    <textarea
                      rows={3}
                      value={editingItem.skills}
                      onChange={(e) => setEditingItem({ ...editingItem, skills: e.target.value })}
                      required
                      className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                    />
                  </div>
                </>
              )}

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-[#e4e7ec]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-[#475467] border border-[#d0d5dd] rounded-lg hover:bg-[#f8f9fb]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold bg-[#356df3] text-white rounded-lg hover:bg-[#2754c5] flex items-center gap-1.5"
                >
                  <Save className="h-4 w-4" />
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
