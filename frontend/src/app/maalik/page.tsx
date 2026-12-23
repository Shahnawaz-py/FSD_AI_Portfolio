"use client";

import { useState, useEffect } from "react";
import {
  LayoutDashboard,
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
  ArrowRight,
  Upload,
  ChevronDown,
  Search,
  Eye,
  Calendar,
  BookOpen,
  Mail,
  User,
} from "lucide-react";
import { SkillIcon } from "@/components/Skills";
import { DEFAULT_ABOUT } from "@/components/About";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Active Tab
  const [activeTab, setActiveTab] = useState<"dashboard" | "about" | "projects" | "experience" | "academics" | "skills" | "messages">("dashboard");

  // Server health
  const [apiOnline, setApiOnline] = useState<boolean | null>(null);
  const [statusMessage, setStatusMessage] = useState("");

  // Data states
  const [projects, setProjects] = useState<any[]>([]);
  const [experiences, setExperiences] = useState<any[]>([]);
  const [academics, setAcademics] = useState<any[]>([]);
  const [skills, setSkills] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [aboutData, setAboutData] = useState<{
    eyebrow: string;
    headline: string;
    paragraphsText: string;
    summaryTitle: string;
    summaryItems: { label: string; value: string }[];
  }>({
    eyebrow: DEFAULT_ABOUT.eyebrow,
    headline: DEFAULT_ABOUT.headline,
    paragraphsText: DEFAULT_ABOUT.paragraphs.join("\n\n"),
    summaryTitle: DEFAULT_ABOUT.summaryTitle,
    summaryItems: DEFAULT_ABOUT.summaryItems,
  });
  const [isSavingAbout, setIsSavingAbout] = useState(false);
  const [loading, setLoading] = useState(false);

  // Modal State
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"projects" | "experience" | "academics" | "skills">("projects");
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [categoryOptions, setCategoryOptions] = useState<string[]>(["Internship", "College", "Freelance"]);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [categorySearch, setCategorySearch] = useState("");
  const [areaOptions, setAreaOptions] = useState<string[]>([]);
  const [skillAreas, setSkillAreas] = useState<
    { _id: string; name: string; orderIndex: number; skillCount?: number }[]
  >([]);
  const [skillsError, setSkillsError] = useState("");
  const [areaDropdownOpen, setAreaDropdownOpen] = useState(false);
  const [areaSearch, setAreaSearch] = useState("");
  const [isAddSectionModalOpen, setIsAddSectionModalOpen] = useState(false);
  const [newSectionName, setNewSectionName] = useState("");
  const [newSectionOrder, setNewSectionOrder] = useState("");
  const [isSavingSection, setIsSavingSection] = useState(false);
  const [editingSection, setEditingSection] = useState<{
    _id: string;
    name: string;
    orderIndex: string;
  } | null>(null);
  const [isSavingEditSection, setIsSavingEditSection] = useState(false);
  const [isSavingModal, setIsSavingModal] = useState(false);
  const [copyTargetArea, setCopyTargetArea] = useState("");
  const [isCopyingSkill, setIsCopyingSkill] = useState(false);
  const [previewProject, setPreviewProject] = useState<any | null>(null);
  const [previewAcademic, setPreviewAcademic] = useState<any | null>(null);
  const [previewSkill, setPreviewSkill] = useState<any | null>(null);
  const [previewExperience, setPreviewExperience] = useState<any | null>(null);
  const [previewMessage, setPreviewMessage] = useState<any | null>(null);
  const [editingSummaryCell, setEditingSummaryCell] = useState<{
    index: number;
    label: string;
    value: string;
  } | null>(null);

  // Check stored token on load
  useEffect(() => {
    const savedToken = localStorage.getItem("portfolio_admin_token");
    if (savedToken) {
      setToken(savedToken);
    }
    checkServerHealth();
  }, []);

  // Fetch all tabs on login so sidebar counts are accurate immediately
  useEffect(() => {
    if (token) {
      fetchAllTabs();
    }
  }, [token]);

  // Lock background page scroll whenever any admin modal is open
  useEffect(() => {
    const anyModalOpen =
      isModalOpen ||
      isAddSectionModalOpen ||
      Boolean(editingSection) ||
      Boolean(previewProject) ||
      Boolean(previewAcademic) ||
      Boolean(previewSkill) ||
      Boolean(previewExperience) ||
      Boolean(previewMessage) ||
      Boolean(editingSummaryCell);

    if (!anyModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [
    isModalOpen,
    isAddSectionModalOpen,
    editingSection,
    previewProject,
    previewAcademic,
    previewSkill,
    previewExperience,
    previewMessage,
    editingSummaryCell,
  ]);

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

  const fetchAllTabs = async () => {
    setLoading(true);
    try {
      const [projRes, expRes, acadRes, skillRes, areasRes, msgRes, aboutRes] = await Promise.all([
        fetch(`${API_BASE}/projects`, { cache: "no-store" }),
        fetch(`${API_BASE}/experience`, { cache: "no-store" }),
        fetch(`${API_BASE}/academics`, { cache: "no-store" }),
        fetch(`${API_BASE}/skills`, { cache: "no-store" }),
        fetch(`${API_BASE}/skills/areas`, { cache: "no-store" }).catch(() => null),
        fetch(`${API_BASE}/messages`, {
          cache: "no-store",
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        }),
        fetch(`${API_BASE}/about`, { cache: "no-store" }),
      ]);
      if (projRes.ok) setProjects(await projRes.json());
      if (expRes.ok) setExperiences(await expRes.json());
      if (acadRes.ok) setAcademics(await acadRes.json());

      let loadedAreaDocs: { _id: string; name: string; orderIndex: number; skillCount?: number }[] = [];
      let mergedAreas: string[] = [];
      if (areasRes && areasRes.ok) {
        const areasJson = await areasRes.json();
        if (Array.isArray(areasJson)) {
          loadedAreaDocs = areasJson;
          mergedAreas = areasJson
            .map((a: any) => (a?.name || "").trim())
            .filter(Boolean);
        }
        setSkillsError("");
      } else {
        setSkillsError("Could not load skill categories from backend.");
      }

      if (skillRes.ok) {
        const loadedSkills = await skillRes.json();
        setSkills(Array.isArray(loadedSkills) ? loadedSkills : []);
        if (Array.isArray(loadedSkills)) {
          const dbAreas = loadedSkills
            .map((s: any) => (s.area || "").trim())
            .filter(Boolean);
          for (const a of dbAreas) {
            if (!mergedAreas.some((m) => m.toLowerCase() === a.toLowerCase())) {
              mergedAreas.push(a);
            }
          }
        }
      } else {
        setSkillsError("Could not load skills from backend.");
      }
      setSkillAreas(loadedAreaDocs);
      setAreaOptions(mergedAreas);
      if (msgRes.ok) setMessages(await msgRes.json());
      if (aboutRes.ok) {
        const aData = await aboutRes.json();
        setAboutData({
          eyebrow: aData.eyebrow || DEFAULT_ABOUT.eyebrow,
          headline: aData.headline || DEFAULT_ABOUT.headline,
          paragraphsText:
            Array.isArray(aData.paragraphs) && aData.paragraphs.length > 0
              ? aData.paragraphs.join("\n\n")
              : DEFAULT_ABOUT.paragraphs.join("\n\n"),
          summaryTitle: aData.summaryTitle || DEFAULT_ABOUT.summaryTitle,
          summaryItems:
            Array.isArray(aData.summaryItems) && aData.summaryItems.length > 0
              ? aData.summaryItems
              : DEFAULT_ABOUT.summaryItems,
        });
      }
      setApiOnline(true);
    } catch (err) {
      console.error(err);
      setApiOnline(false);
    } finally {
      setLoading(false);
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
      if (tab === "skills") {
        const [skillRes, areasRes] = await Promise.all([
          fetch(`${API_BASE}/skills`, { cache: "no-store" }),
          fetch(`${API_BASE}/skills/areas`, { cache: "no-store" }),
        ]);

        if (!skillRes.ok || !areasRes.ok) {
          setSkillsError("Failed to refresh skills and categories from the database.");
          if (!skillRes.ok && !areasRes.ok) {
            setApiOnline(false);
          }
          return;
        }

        const [skillsJson, areasJson] = await Promise.all([
          skillRes.json(),
          areasRes.json(),
        ]);

        const safeSkills = Array.isArray(skillsJson) ? skillsJson : [];
        const safeAreas = Array.isArray(areasJson) ? areasJson : [];
        setSkills(safeSkills);
        setSkillAreas(safeAreas);

        const mergedAreas = safeAreas
          .map((a: any) => (a?.name || "").trim())
          .filter(Boolean);
        for (const s of safeSkills) {
          const name = (s?.area || "").trim();
          if (name && !mergedAreas.some((m: string) => m.toLowerCase() === name.toLowerCase())) {
            mergedAreas.push(name);
          }
        }
        setAreaOptions(mergedAreas);
        setSkillsError("");
        setApiOnline(true);
        return;
      }

      const res = await fetch(`${API_BASE}/${tab}`, {
        cache: "no-store",
        headers: tab === "messages" && token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (res.ok) {
        const data = await res.json();
        if (tab === "projects") setProjects(data);
        if (tab === "experience") setExperiences(data);
        if (tab === "academics") setAcademics(data);
        if (tab === "messages") setMessages(data);
        if (tab === "about") {
          setAboutData({
            eyebrow: data.eyebrow || DEFAULT_ABOUT.eyebrow,
            headline: data.headline || DEFAULT_ABOUT.headline,
            paragraphsText:
              Array.isArray(data.paragraphs) && data.paragraphs.length > 0
                ? data.paragraphs.join("\n\n")
                : DEFAULT_ABOUT.paragraphs.join("\n\n"),
            summaryTitle: data.summaryTitle || DEFAULT_ABOUT.summaryTitle,
            summaryItems:
              Array.isArray(data.summaryItems) && data.summaryItems.length > 0
                ? data.summaryItems
                : DEFAULT_ABOUT.summaryItems,
          });
        }
        setApiOnline(true);
      }
    } catch (err) {
      console.error(err);
      if (tab === "skills") {
        setSkillsError("Network error while loading skills from the backend.");
      }
      setApiOnline(false);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveAbout = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingAbout(true);
    try {
      const payload = {
        eyebrow: aboutData.eyebrow,
        headline: aboutData.headline,
        paragraphs: aboutData.paragraphsText
          .split(/\n\s*\n|\n/)
          .map((p) => p.trim())
          .filter(Boolean),
        summaryTitle: aboutData.summaryTitle,
        summaryItems: aboutData.summaryItems.filter((item) => item.label.trim() || item.value.trim()),
      };

      const res = await fetch(`${API_BASE}/about`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setStatusMessage("About section updated successfully!");
      } else {
        const err = await res.json().catch(() => ({}));
        alert(err.message || "Failed to update About section.");
      }
    } catch {
      alert("Error connecting to server.");
    } finally {
      setIsSavingAbout(false);
    }
  };

  const handleUnauthorized = () => {
    setToken(null);
    localStorage.removeItem("portfolio_admin_token");
    setAuthError("Session expired. Please sign in again.");
  };

  const handleDeleteArea = async (areaName: string) => {
    const cleanName = areaName.trim();
    const matchingArea = skillAreas.find(
      (a) => a.name.trim().toLowerCase() === cleanName.toLowerCase()
    );
    const matchingCount = skills.filter(
      (s) => (s.area || "").trim().toLowerCase() === cleanName.toLowerCase()
    ).length;

    const msg =
      matchingCount > 0
        ? `Delete the "${cleanName}" category and all ${matchingCount} skill(s) inside it from the database? This cannot be undone.`
        : `Delete the "${cleanName}" category from the database?`;

    if (!window.confirm(msg)) return;

    try {
      const endpoint = matchingArea?._id
        ? `${API_BASE}/skills/areas/${matchingArea._id}`
        : `${API_BASE}/skills/area/${encodeURIComponent(cleanName)}`;

      const res = await fetch(endpoint, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.status === 401) {
        handleUnauthorized();
        return;
      }

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        alert(data.message || "Failed to delete skill category.");
        return;
      }

      if (editingItem?.area?.trim().toLowerCase() === cleanName.toLowerCase()) {
        setEditingItem({ ...editingItem, area: "", areaId: undefined });
      }
      setStatusMessage(
        data.message || `Deleted "${cleanName}" category.`
      );
      await fetchTabData("skills");
    } catch {
      alert("Network error while deleting category. Please check your connection and try again.");
    }
  };

  const handleCreateSection = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newSectionName.trim();
    if (!trimmed) {
      alert("Please enter a category name.");
      return;
    }

    const alreadyExists = areaOptions.some(
      (opt) => opt.toLowerCase() === trimmed.toLowerCase()
    );
    if (alreadyExists) {
      alert(`Category "${trimmed}" already exists.`);
      return;
    }

    const body: { name: string; orderIndex?: number } = { name: trimmed };
    if (newSectionOrder.trim() !== "") {
      const parsedOrder = Number(newSectionOrder);
      if (!Number.isFinite(parsedOrder) || parsedOrder < 0) {
        alert("Display order must be a non-negative number.");
        return;
      }
      body.orderIndex = Math.floor(parsedOrder);
    }

    setIsSavingSection(true);
    try {
      const res = await fetch(`${API_BASE}/skills/areas`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });

      if (res.status === 401) {
        handleUnauthorized();
        return;
      }

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        alert(data.message || "Failed to create new category.");
        return;
      }

      setNewSectionName("");
      setNewSectionOrder("");
      setIsAddSectionModalOpen(false);
      setStatusMessage(`Created category "${data?.name || trimmed}".`);
      await fetchTabData("skills");
    } catch {
      alert("Network error while creating category. Please try again.");
    } finally {
      setIsSavingSection(false);
    }
  };

  const handleUpdateSection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSection) return;
    const trimmed = editingSection.name.trim();
    if (!trimmed) {
      alert("Category name cannot be empty.");
      return;
    }

    const payload: { name: string; orderIndex?: number } = { name: trimmed };
    if (editingSection.orderIndex.trim() !== "") {
      const parsedOrder = Number(editingSection.orderIndex);
      if (!Number.isFinite(parsedOrder) || parsedOrder < 0) {
        alert("Display order must be a non-negative number.");
        return;
      }
      payload.orderIndex = Math.floor(parsedOrder);
    }

    setIsSavingEditSection(true);
    try {
      const res = await fetch(`${API_BASE}/skills/areas/${editingSection._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (res.status === 401) {
        handleUnauthorized();
        return;
      }

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        alert(data.message || "Failed to update category.");
        return;
      }

      setEditingSection(null);
      setStatusMessage(
        data.updatedSkills > 0
          ? `Updated category to "${data.name}" and synced ${data.updatedSkills} skill(s).`
          : `Updated category "${data.name}".`
      );
      await fetchTabData("skills");
    } catch {
      alert("Network error while updating category. Please try again.");
    } finally {
      setIsSavingEditSection(false);
    }
  };

  const handleCopySkillToArea = async () => {
    if (!editingItem || !editingItem._id || !copyTargetArea.trim()) return;
    const targetName = copyTargetArea.trim();
    const targetAreaDoc = skillAreas.find(
      (a) => a.name.trim().toLowerCase() === targetName.toLowerCase()
    );

    setIsCopyingSkill(true);
    try {
      const res = await fetch(`${API_BASE}/skills`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: editingItem.name.trim(),
          logo: editingItem.logo.trim(),
          area: targetAreaDoc ? targetAreaDoc.name : targetName,
          areaId: targetAreaDoc ? targetAreaDoc._id : undefined,
        }),
      });

      if (res.status === 401) {
        handleUnauthorized();
        return;
      }

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        alert(data.message || "Failed to copy skill to selected category.");
        return;
      }

      setCopyTargetArea("");
      setStatusMessage(`Added "${data.name}" to "${data.area}" as well.`);
      await fetchTabData("skills");
    } catch {
      alert("Network error while copying skill.");
    } finally {
      setIsCopyingSkill(false);
    }
  };

  const openMessagePreview = async (msg: any) => {
    setPreviewMessage(msg);
    if (!msg.isRead && msg._id && token) {
      try {
        const res = await fetch(`${API_BASE}/messages/${msg._id}/read`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ isRead: true }),
        });
        if (res.ok) {
          setMessages((prev) =>
            prev.map((m) => (m._id === msg._id ? { ...m, isRead: true } : m))
          );
          setPreviewMessage({ ...msg, isRead: true });
        }
      } catch {
        // Ignore silent read update failure
      }
    }
  };

  const handleDelete = async (tab: string, id: string) => {
    if (!id) {
      fetchTabData(tab);
      return;
    }
    if (tab === "skills") {
      const targetSkill = skills.find((item) => item._id === id);
      const confirmLabel = targetSkill
        ? `Delete skill "${targetSkill.name}" from "${targetSkill.area || "this category"}"?`
        : "Are you sure you want to delete this skill?";
      if (!window.confirm(confirmLabel)) return;
    } else {
      if (!confirm("Are you sure you want to delete this entry?")) return;
    }

    try {
      const res = await fetch(`${API_BASE}/${tab}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok || res.status === 404) {
        if (tab === "projects") setProjects((prev) => prev.filter((item) => item._id !== id));
        if (tab === "experience") setExperiences((prev) => prev.filter((item) => item._id !== id));
        if (tab === "academics") setAcademics((prev) => prev.filter((item) => item._id !== id));
        if (tab === "skills") setSkills((prev) => prev.filter((item) => item._id !== id));
        if (tab === "messages") setMessages((prev) => prev.filter((item) => item._id !== id));
        setStatusMessage(
          res.ok ? "Item deleted successfully." : "Item was already removed from database."
        );
        await fetchTabData(tab);
      } else if (res.status === 401) {
        handleUnauthorized();
      } else {
        alert(data.message || "Failed to delete item.");
      }
    } catch (err) {
      alert("Error connecting to server.");
    }
  };

  const openCreateModal = (type: "projects" | "experience" | "academics" | "skills") => {
    setModalType(type);
    setUploadedFileName("");
    setCategorySearch("");
    setCategoryDropdownOpen(false);
    if (type === "projects") {
      const existingCats = projects.map((p) => p.category).filter(Boolean);
      setCategoryOptions((prev) => Array.from(new Set([...prev, ...existingCats])));
      setEditingItem({
        title: "",
        category: "Internship",
        image: "",
        description: "",
        problemSolved: "",
        features: "",
        technologies: "",
        liveUrl: "",
        githubUrl: "",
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
        description: "",
        relevantSubjects: "",
      });
    } else if (type === "skills") {
      const defaultArea = skillAreas[0]?.name || areaOptions[0] || "";
      setEditingItem({
        logo: "",
        name: "",
        area: defaultArea,
        areaId: skillAreas[0]?._id || undefined,
      });
    }
    setCopyTargetArea("");
    setAreaDropdownOpen(false);
    setAreaSearch("");
    setIsModalOpen(true);
  };

  const openEditModal = (type: "projects" | "experience" | "academics" | "skills", item: any) => {
    setModalType(type);
    setUploadedFileName(item.image ? "Uploaded image" : "");
    setCategorySearch("");
    setCopyTargetArea("");
    setAreaDropdownOpen(false);
    setAreaSearch("");
    setCategoryDropdownOpen(false);
    if (type === "projects") {
      const existingCats = projects.map((p) => p.category).filter(Boolean);
      setCategoryOptions((prev) => Array.from(new Set([...prev, ...existingCats])));
    }
    const itemCopy = { ...item };
    if (Array.isArray(itemCopy.features)) itemCopy.features = itemCopy.features.join("\n");
    if (Array.isArray(itemCopy.technologies)) itemCopy.technologies = itemCopy.technologies.join(", ");
    if (Array.isArray(itemCopy.responsibilities)) itemCopy.responsibilities = itemCopy.responsibilities.join("\n");
    if (Array.isArray(itemCopy.relevantSubjects)) itemCopy.relevantSubjects = itemCopy.relevantSubjects.join(", ");
    setEditingItem(itemCopy);
    setIsModalOpen(true);
  };

  const handleSaveModal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSavingModal) return;

    const payload = { ...editingItem };

    if (modalType === "skills") {
      const cleanName = (payload.name || "").trim();
      const cleanLogo = (payload.logo || "").trim();
      const cleanArea = (payload.area || "").trim();
      if (!cleanName) {
        alert("Skill name is required.");
        return;
      }
      if (!cleanLogo) {
        alert("Skill logo (keyword, URL, or uploaded image) is required.");
        return;
      }
      if (!cleanArea) {
        alert("Please select or create a category for this skill.");
        return;
      }
      const matchedArea = skillAreas.find(
        (a) => a.name.trim().toLowerCase() === cleanArea.toLowerCase()
      );
      payload.name = cleanName;
      payload.logo = cleanLogo;
      payload.area = matchedArea ? matchedArea.name : cleanArea;
      payload.areaId = matchedArea ? matchedArea._id : undefined;
    }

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

    const isEdit = !!payload._id;
    const url = isEdit ? `${API_BASE}/${modalType}/${payload._id}` : `${API_BASE}/${modalType}`;
    const method = isEdit ? "PUT" : "POST";

    setIsSavingModal(true);
    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (res.status === 401) {
        handleUnauthorized();
        return;
      }

      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setIsModalOpen(false);
        setStatusMessage(
          modalType === "skills"
            ? `${isEdit ? "Updated" : "Added"} "${data?.name || payload.name}" in "${data?.area || payload.area}".`
            : `${modalType.slice(0, -1)} saved successfully!`
        );
        await fetchTabData(modalType);
      } else {
        alert(data.message || "Failed to save.");
      }
    } catch (err) {
      alert("Error communicating with server. Please check your connection and try again.");
    } finally {
      setIsSavingModal(false);
    }
  };

  // If not authenticated, render Login Screen
  if (!token) {
    return (
      <div className="min-h-screen bg-[#f8f9fb] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white border border-[#e4e7ec] rounded-2xl shadow-sm p-6 sm:p-8">
          <div className="text-center mb-6">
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
                placeholder="Enter admin email"
                className="w-full px-3.5 py-2.5 text-sm bg-cyan text-black border border-[#d0d5dd] rounded-lg focus:outline-none focus:border-[#356df3] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="block text-xs font-bold font-mono text-[#344054] mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter password"
                className="w-full px-3.5 py-2.5 text-sm bg-cyan border text-black border-[#d0d5dd] rounded-lg focus:outline-none focus:border-[#356df3] focus:ring-2 focus:ring-blue-100"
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
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f9fb] text-[#101828] flex flex-col md:flex-row">
      {/* Left Sidebar */}
      <aside className="w-full md:w-64 lg:w-72 bg-white border-b md:border-b-0 md:border-r border-[#e4e7ec] md:h-screen md:sticky md:top-0 flex flex-col justify-between shrink-0 z-30 shadow-2xs md:shadow-none">
        <div>
          {/* Sidebar Brand + Mobile Quick Actions */}
          <div className="px-4 sm:px-5 py-3.5 sm:py-5 border-b border-[#e4e7ec] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="h-8 w-8 rounded-lg bg-[#356df3] text-white font-bold text-sm flex items-center justify-center shrink-0 shadow-xs">
                S
              </div>
              <div className="min-w-0">
                <h1 className="text-base sm:text-lg font-bold text-[#101828] tracking-tight truncate">
                  Admin Panel
                </h1>
              </div>
            </div>

            <div className="flex md:hidden items-center gap-1.5 shrink-0">
              <a
                href="/"
                target="_blank"
                rel="noreferrer"
                className="p-2 text-xs font-medium bg-[#f8f9fb] text-[#344054] border border-[#e4e7ec] rounded-lg hover:bg-[#f2f4f7] transition-colors"
                title="View Portfolio"
                aria-label="View Portfolio"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
              <button
                onClick={handleLogout}
                className="p-2 text-xs font-medium bg-red-50 text-red-600 border border-red-200 rounded-lg hover:bg-red-100 transition-colors cursor-pointer"
                title="Logout"
                aria-label="Logout"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Sidebar Navigation */}
          <nav className="px-3 py-2.5 sm:p-4 flex md:flex-col gap-1.5 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between gap-2 transition-all shrink-0 ${activeTab === "dashboard"
                ? "bg-[#356df3] text-white shadow-xs"
                : "text-[#475467] hover:bg-[#f8f9fb] hover:text-[#101828]"
                }`}
            >
              <span className="flex items-center gap-2.5">
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </span>
            </button>

            <button
              onClick={() => setActiveTab("about")}
              className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between gap-2 transition-all shrink-0 ${activeTab === "about"
                ? "bg-[#356df3] text-white shadow-xs"
                : "text-[#475467] hover:bg-[#f8f9fb] hover:text-[#101828]"
                }`}
            >
              <span className="flex items-center gap-2.5">
                <User className="h-4 w-4" />
                About
              </span>
            </button>

            <button
              onClick={() => setActiveTab("projects")}
              className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between gap-2 transition-all shrink-0 ${activeTab === "projects"
                ? "bg-[#356df3] text-white shadow-xs"
                : "text-[#475467] hover:bg-[#f8f9fb] hover:text-[#101828]"
                }`}
            >
              <span className="flex items-center gap-2.5">
                <FolderKanban className="h-4 w-4" />
                Projects
              </span>
              <span
                className={`text-xs font-mono px-2 py-0.5 rounded-full ${activeTab === "projects"
                  ? "bg-white/20 text-white"
                  : "bg-[#f2f4f7] text-[#475467]"
                  }`}
              >
                {projects.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("experience")}
              className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between gap-2 transition-all shrink-0 ${activeTab === "experience"
                ? "bg-[#356df3] text-white shadow-xs"
                : "text-[#475467] hover:bg-[#f8f9fb] hover:text-[#101828]"
                }`}
            >
              <span className="flex items-center gap-2.5">
                <Briefcase className="h-4 w-4" />
                Experience
              </span>
              <span
                className={`text-xs font-mono px-2 py-0.5 rounded-full ${activeTab === "experience"
                  ? "bg-white/20 text-white"
                  : "bg-[#f2f4f7] text-[#475467]"
                  }`}
              >
                {experiences.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("academics")}
              className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between gap-2 transition-all shrink-0 ${activeTab === "academics"
                ? "bg-[#356df3] text-white shadow-xs"
                : "text-[#475467] hover:bg-[#f8f9fb] hover:text-[#101828]"
                }`}
            >
              <span className="flex items-center gap-2.5">
                <GraduationCap className="h-4 w-4" />
                Academics
              </span>
              <span
                className={`text-xs font-mono px-2 py-0.5 rounded-full ${activeTab === "academics"
                  ? "bg-white/20 text-white"
                  : "bg-[#f2f4f7] text-[#475467]"
                  }`}
              >
                {academics.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("skills")}
              className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between gap-2 transition-all shrink-0 ${activeTab === "skills"
                ? "bg-[#356df3] text-white shadow-xs"
                : "text-[#475467] hover:bg-[#f8f9fb] hover:text-[#101828]"
                }`}
            >
              <span className="flex items-center gap-2.5">
                <Sparkles className="h-4 w-4" />
                Skills
              </span>
              <span
                className={`text-xs font-mono px-2 py-0.5 rounded-full ${activeTab === "skills"
                  ? "bg-white/20 text-white"
                  : "bg-[#f2f4f7] text-[#475467]"
                  }`}
              >
                {skills.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("messages")}
              className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between gap-2 transition-all shrink-0 ${activeTab === "messages"
                ? "bg-[#356df3] text-white shadow-xs"
                : "text-[#475467] hover:bg-[#f8f9fb] hover:text-[#101828]"
                }`}
            >
              <span className="flex items-center gap-2.5">
                <Mail className="h-4 w-4" />
                Messages
              </span>
              <span
                className={`text-xs font-mono px-2 py-0.5 rounded-full ${activeTab === "messages"
                  ? "bg-white/20 text-white"
                  : messages.some((m) => !m.isRead)
                    ? "bg-blue-50 text-[#356df3] font-bold"
                    : "bg-[#f2f4f7] text-[#475467]"
                  }`}
              >
                {messages.length}
              </span>
            </button>
          </nav>
        </div>

        {/* Sidebar Footer Actions (Desktop) */}
        <div className="hidden md:flex p-4 border-t border-[#e4e7ec] flex-row gap-2">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex-1 px-3 py-2 text-xs font-medium bg-white text-[#344054] border border-[#d0d5dd] rounded-lg hover:bg-[#f8f9fb] flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors active:scale-[0.98]"
          >
            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            <span>View Portfolio</span>
          </a>

          <button
            onClick={handleLogout}
            className="flex-1 px-3 py-2 text-xs font-medium bg-red-50 text-red-700 border border-red-200 rounded-lg hover:bg-red-100 flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors active:scale-[0.98] cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5 shrink-0" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-5 sm:py-8 max-w-5xl">
        {/* Section Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-6 pb-4 border-b border-[#e4e7ec]">
          <div>
            <h2 className="text-2xl font-bold text-[#101828] capitalize">{activeTab}</h2>
            <p className="text-xs text-[#667085] mt-0.5">
              {activeTab === "dashboard"
                ? "Complete overview of your portfolio data stored in MongoDB"
                : `Manage your ${activeTab} entries stored in MongoDB`}
            </p>
          </div>

          {activeTab === "dashboard" ? (
            <button
              onClick={fetchAllTabs}
              className="px-4 py-2 bg-white hover:bg-[#f8f9fb] text-[#344054] border border-[#d0d5dd] font-medium text-sm rounded-lg flex items-center gap-1.5 shadow-2xs transition-colors"
            >
              <RefreshCw className="h-4 w-4 text-[#356df3]" />
              <span>Refresh All</span>
            </button>
          ) : activeTab === "about" ? (
            <button
              onClick={() => fetchTabData("about")}
              className="px-4 py-2 bg-white hover:bg-[#f8f9fb] text-[#344054] border border-[#d0d5dd] font-medium text-sm rounded-lg flex items-center gap-1.5 shadow-2xs transition-colors"
            >
              <RefreshCw className="h-4 w-4 text-[#356df3]" />
              <span>Reload About</span>
            </button>
          ) : activeTab === "messages" ? (
            <button
              onClick={() => fetchTabData("messages")}
              className="px-4 py-2 bg-white hover:bg-[#f8f9fb] text-[#344054] border border-[#d0d5dd] font-medium text-sm rounded-lg flex items-center gap-1.5 shadow-2xs transition-colors"
            >
              <RefreshCw className="h-4 w-4 text-[#356df3]" />
              <span>Refresh Messages</span>
            </button>
          ) : activeTab === "skills" ? (
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => {
                  setNewSectionName("");
                  setNewSectionOrder("");
                  setIsAddSectionModalOpen(true);
                }}
                className="px-4 py-2 bg-white hover:bg-[#f8f9fb] text-[#356df3] border border-[#356df3]/40 font-medium text-sm rounded-lg flex items-center gap-1.5 shadow-2xs transition-colors active:scale-[0.98] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Add New Section</span>
              </button>
              <button
                onClick={() => openCreateModal("skills")}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm rounded-lg flex items-center gap-1.5 shadow-xs transition-colors active:scale-[0.98] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Add New skill</span>
              </button>
            </div>
          ) : (
            <button
              onClick={() => openCreateModal(activeTab)}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm rounded-lg flex items-center gap-1.5 shadow-xs transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Add New {activeTab === "experience" ? "Experience" : activeTab.slice(0, -1)}</span>
            </button>
          )}
        </div>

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

        {/* Tab Content Display */}
        {loading ? (
          <div className="py-16 text-center text-[#667085] text-sm">
            <RefreshCw className="h-6 w-6 animate-spin mx-auto text-[#356df3] mb-2" />
            Loading entries from database...
          </div>
        ) : (
          <div className="space-y-4">
            {/* DASHBOARD OVERVIEW TAB */}
            {activeTab === "dashboard" && (
              <div className="space-y-6">
                {/* Summary Stat Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <button
                    onClick={() => setActiveTab("projects")}
                    className="bg-white border border-[#e4e7ec] hover:border-[#356df3] rounded-xl p-5 text-left transition-all shadow-2xs group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="p-2 rounded-lg bg-blue-50 text-[#356df3]">
                        <FolderKanban className="h-5 w-5" />
                      </span>
                      <ArrowRight className="h-4 w-4 text-[#98a2b3] group-hover:text-[#356df3] transition-colors" />
                    </div>
                    <p className="text-2xl font-bold text-[#101828] mt-3">{projects.length}</p>
                    <p className="text-xs font-medium text-[#667085] mt-0.5">Total Projects</p>
                  </button>

                  <button
                    onClick={() => setActiveTab("experience")}
                    className="bg-white border border-[#e4e7ec] hover:border-[#356df3] rounded-xl p-5 text-left transition-all shadow-2xs group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
                        <Briefcase className="h-5 w-5" />
                      </span>
                      <ArrowRight className="h-4 w-4 text-[#98a2b3] group-hover:text-[#356df3] transition-colors" />
                    </div>
                    <p className="text-2xl font-bold text-[#101828] mt-3">{experiences.length}</p>
                    <p className="text-xs font-medium text-[#667085] mt-0.5">Experience Roles</p>
                  </button>

                  <button
                    onClick={() => setActiveTab("academics")}
                    className="bg-white border border-[#e4e7ec] hover:border-[#356df3] rounded-xl p-5 text-left transition-all shadow-2xs group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="p-2 rounded-lg bg-amber-50 text-amber-600">
                        <GraduationCap className="h-5 w-5" />
                      </span>
                      <ArrowRight className="h-4 w-4 text-[#98a2b3] group-hover:text-[#356df3] transition-colors" />
                    </div>
                    <p className="text-2xl font-bold text-[#101828] mt-3">{academics.length}</p>
                    <p className="text-xs font-medium text-[#667085] mt-0.5">Academic Records</p>
                  </button>

                  <button
                    onClick={() => setActiveTab("skills")}
                    className="bg-white border border-[#e4e7ec] hover:border-[#356df3] rounded-xl p-5 text-left transition-all shadow-2xs group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="p-2 rounded-lg bg-purple-50 text-purple-600">
                        <Sparkles className="h-5 w-5" />
                      </span>
                      <ArrowRight className="h-4 w-4 text-[#98a2b3] group-hover:text-[#356df3] transition-colors" />
                    </div>
                    <p className="text-2xl font-bold text-[#101828] mt-3">{skills.length}</p>
                    <p className="text-xs font-medium text-[#667085] mt-0.5">Total Skills</p>
                  </button>
                </div>

                {/* All Sections Overview Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Projects Summary */}
                  <div className="bg-white border border-[#e4e7ec] rounded-2xl p-5 shadow-2xs">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#f2f4f7]">
                      <h3 className="text-sm font-bold text-[#101828] flex items-center gap-2">
                        <FolderKanban className="h-4 w-4 text-[#356df3]" />
                        Projects ({projects.length})
                      </h3>
                      <button
                        onClick={() => openCreateModal("projects")}
                        className="text-xs font-semibold text-[#356df3] hover:underline flex items-center gap-1"
                      >
                        <Plus className="h-3.5 w-3.5" /> Add
                      </button>
                    </div>
                    {projects.length === 0 ? (
                      <p className="text-xs text-[#667085] py-4 text-center">No projects added yet.</p>
                    ) : (
                      <div className="space-y-3">
                        {projects.map((proj) => (
                          <div
                            key={proj._id || proj.title}
                            className="flex items-start justify-between gap-3 p-3 rounded-xl bg-[#f8f9fb] border border-[#e4e7ec]"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-bold text-[#101828] truncate">{proj.title}</span>
                                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-blue-50 text-[#356df3] shrink-0">
                                  {proj.category}
                                </span>
                              </div>
                              <p className="text-xs text-[#475467] truncate mt-0.5">{proj.subtitle}</p>
                            </div>
                            <button
                              onClick={() => openEditModal("projects", proj)}
                              className="p-1.5 text-xs text-[#475467] hover:text-[#101828] bg-white border border-[#e4e7ec] rounded-lg shrink-0"
                              title="Edit project"
                            >
                              <Edit2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Experience Summary */}
                  <div className="bg-white border border-[#e4e7ec] rounded-2xl p-5 shadow-2xs">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#f2f4f7]">
                      <h3 className="text-sm font-bold text-[#101828] flex items-center gap-2">
                        <Briefcase className="h-4 w-4 text-emerald-600" />
                        Experience ({experiences.length})
                      </h3>
                      <button
                        onClick={() => openCreateModal("experience")}
                        className="text-xs font-semibold text-[#356df3] hover:underline flex items-center gap-1"
                      >
                        <Plus className="h-3.5 w-3.5" /> Add
                      </button>
                    </div>
                    {experiences.length === 0 ? (
                      <p className="text-xs text-[#667085] py-4 text-center">No experience entries added yet.</p>
                    ) : (
                      <div className="space-y-3">
                        {experiences.map((exp) => (
                          <div
                            key={exp._id || exp.role}
                            className="flex items-start justify-between gap-3 p-3 rounded-xl bg-[#f8f9fb] border border-[#e4e7ec]"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-bold text-[#101828] truncate">{exp.role}</span>
                                <span className="text-[10px] font-mono text-[#667085] shrink-0">{exp.period}</span>
                              </div>
                              <p className="text-xs text-[#475467] truncate mt-0.5">
                                {exp.organization} · {exp.workMode}
                              </p>
                            </div>
                            <button
                              onClick={() => openEditModal("experience", exp)}
                              className="p-1.5 text-xs text-[#475467] hover:text-[#101828] bg-white border border-[#e4e7ec] rounded-lg shrink-0"
                              title="Edit experience"
                            >
                              <Edit2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Academics Summary */}
                  <div className="bg-white border border-[#e4e7ec] rounded-2xl p-5 shadow-2xs">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#f2f4f7]">
                      <h3 className="text-sm font-bold text-[#101828] flex items-center gap-2">
                        <GraduationCap className="h-4 w-4 text-amber-600" />
                        Academics ({academics.length})
                      </h3>
                      <button
                        onClick={() => openCreateModal("academics")}
                        className="text-xs font-semibold text-[#356df3] hover:underline flex items-center gap-1"
                      >
                        <Plus className="h-3.5 w-3.5" /> Add
                      </button>
                    </div>
                    {academics.length === 0 ? (
                      <p className="text-xs text-[#667085] py-4 text-center">No academic records added yet.</p>
                    ) : (
                      <div className="space-y-3">
                        {academics.map((acad) => (
                          <div
                            key={acad._id || acad.qualification}
                            className="flex items-start justify-between gap-3 p-3 rounded-xl bg-[#f8f9fb] border border-[#e4e7ec]"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-bold text-[#101828] truncate">{acad.qualification}</span>
                                <span className="text-[10px] font-mono text-[#356df3] shrink-0">{acad.duration}</span>
                              </div>
                              <p className="text-xs text-[#475467] truncate mt-0.5">{acad.institution}</p>
                            </div>
                            <button
                              onClick={() => openEditModal("academics", acad)}
                              className="p-1.5 text-xs text-[#475467] hover:text-[#101828] bg-white border border-[#e4e7ec] rounded-lg shrink-0"
                              title="Edit academic record"
                            >
                              <Edit2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Skills Summary */}
                  <div className="bg-white border border-[#e4e7ec] rounded-2xl p-5 shadow-2xs">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#f2f4f7]">
                      <h3 className="text-sm font-bold text-[#101828] flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-purple-600" />
                        Skills ({skills.length})
                      </h3>
                      <button
                        onClick={() => openCreateModal("skills")}
                        className="text-xs font-semibold text-[#356df3] hover:underline flex items-center gap-1"
                      >
                        <Plus className="h-3.5 w-3.5" /> Add
                      </button>
                    </div>
                    {skills.length === 0 ? (
                      <p className="text-xs text-[#667085] py-4 text-center">No skills added yet.</p>
                    ) : (
                      <div className="space-y-3">
                        {skills.map((sk, i) => (
                          <div
                            key={sk._id || i}
                            className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#f8f9fb] border border-[#e4e7ec]"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-bold text-[#101828] truncate">{sk.name}</span>
                                {sk.area && (
                                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-blue-50 text-[#356df3] shrink-0">
                                    {sk.area}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs font-mono text-[#667085] truncate mt-0.5">
                                Logo: {sk.logo?.startsWith("data:image/") ? "Custom uploaded image" : sk.logo}
                              </p>
                            </div>
                            <button
                              onClick={() => openEditModal("skills", sk)}
                              className="p-1.5 text-xs text-[#475467] hover:text-[#101828] bg-white border border-[#e4e7ec] rounded-lg shrink-0"
                              title="Edit skill"
                            >
                              <Edit2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ABOUT TAB */}
            {activeTab === "about" && (
              <form onSubmit={handleSaveAbout} className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left: Paragraphs Only */}
                  <div className="lg:col-span-6 bg-white border border-[#e4e7ec] rounded-2xl p-5 shadow-2xs space-y-4">
                    <h3 className="text-sm font-bold text-[#101828] pb-2 border-b border-[#f2f4f7]">
                      About Me Paragraphs
                    </h3>

                    <div>
                      <label className="block text-xs font-bold font-mono text-[#344054] mb-1">
                        Paragraphs (One paragraph per line)
                      </label>
                      <textarea
                        rows={12}
                        value={aboutData.paragraphsText}
                        onChange={(e) => setAboutData({ ...aboutData, paragraphsText: e.target.value })}
                        placeholder="Leave empty to display the default hardcoded paragraphs..."
                        className="w-full px-3.5 py-2.5 text-sm border border-[#d0d5dd] rounded-xl leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#356df3]/20 focus:border-[#356df3] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Right: Summary Table Fields */}
                  <div className="lg:col-span-6 bg-white border border-[#e4e7ec] rounded-2xl p-5 shadow-2xs space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-[#f2f4f7]">
                      <h3 className="text-sm font-bold text-[#101828]">Summary Table</h3>
                      <button
                        type="button"
                        onClick={() =>
                          setAboutData({
                            ...aboutData,
                            summaryItems: [...aboutData.summaryItems, { label: "", value: "" }],
                          })
                        }
                        className="px-2.5 py-1 rounded-lg text-xs font-semibold text-[#356df3] bg-blue-50/70 hover:bg-blue-50 border border-blue-100 flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" /> Add Cell
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[420px] overflow-y-auto pr-1">
                      {aboutData.summaryItems.map((item, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-xl bg-[#f8f9fb] border border-[#e4e7ec] hover:border-[#d0d5dd] space-y-2 relative transition-colors"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-mono font-semibold text-[#667085] tabular-nums">
                              Cell #{idx + 1}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  setEditingSummaryCell({
                                    index: idx,
                                    label: item.label,
                                    value: item.value,
                                  })
                                }
                                className="p-1 text-[#475467] hover:text-[#356df3] hover:bg-blue-50 rounded-md transition-colors cursor-pointer"
                                title="Edit cell"
                                aria-label={`Edit cell ${idx + 1}`}
                              >
                                <Edit2 className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setAboutData({
                                    ...aboutData,
                                    summaryItems: aboutData.summaryItems.filter((_, i) => i !== idx),
                                  })
                                }
                                className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                                title="Remove cell"
                                aria-label={`Remove cell ${idx + 1}`}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                          <input
                            type="text"
                            value={item.label}
                            onChange={(e) => {
                              const updated = [...aboutData.summaryItems];
                              updated[idx] = { ...updated[idx], label: e.target.value };
                              setAboutData({ ...aboutData, summaryItems: updated });
                            }}
                            placeholder="Title (e.g. Location)"
                            className="w-full px-2.5 py-1.5 text-xs font-semibold border border-[#d0d5dd] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#356df3]/20 focus:border-[#356df3]"
                          />
                          <input
                            type="text"
                            value={item.value}
                            onChange={(e) => {
                              const updated = [...aboutData.summaryItems];
                              updated[idx] = { ...updated[idx], value: e.target.value };
                              setAboutData({ ...aboutData, summaryItems: updated });
                            }}
                            placeholder="Value (e.g. Mumbai, India)"
                            className="w-full px-2.5 py-1.5 text-xs border border-[#d0d5dd] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#356df3]/20 focus:border-[#356df3]"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isSavingAbout}
                    className="w-full sm:w-auto px-5 py-2.5 text-sm font-semibold bg-[#356df3] text-white rounded-xl hover:bg-[#2754c5] flex items-center justify-center gap-2 disabled:opacity-50 shadow-xs active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <Save className="h-4 w-4" />
                    <span>{isSavingAbout ? "Saving..." : "Save About Section"}</span>
                  </button>
                </div>
              </form>
            )}

            {/* PROJECTS TAB */}
            {activeTab === "projects" && (
              <>
                {projects.length === 0 ? (
                  <div className="p-12 text-center bg-white border border-dashed border-[#d0d5dd] rounded-2xl">
                    <p className="text-[#667085] text-sm mb-3">No projects found in database.</p>
                    <button
                      onClick={() => openCreateModal("projects")}
                      className="px-4 py-2 text-xs font-medium bg-[#356df3] text-white rounded-lg hover:bg-[#2754c5]"
                    >
                      Add First Project
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {projects.map((proj) => (
                      <div
                        key={proj._id || proj.title}
                        className="bg-white border border-[#e4e7ec] rounded-xl p-4 shadow-xs flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-blue-50 text-[#356df3]">
                              {proj.category}
                            </span>
                          </div>
                          <h3 className="text-base font-bold text-[#101828] leading-snug truncate">{proj.title}</h3>
                          <p className="text-xs text-[#475467] line-clamp-2">{proj.description || proj.subtitle}</p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {proj.technologies?.map((tech: string) => (
                              <span
                                key={tech}
                                className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#f8f9fb] border border-[#e4e7ec] text-[#344054]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 pt-3 border-t border-[#f2f4f7]">
                          <button
                            onClick={() => openEditModal("projects", proj)}
                            className="flex-1 px-2.5 py-1.5 text-xs text-[#344054] border border-[#d0d5dd] rounded-lg hover:bg-[#f8f9fb] flex items-center justify-center gap-1"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => handleDelete("projects", proj._id)}
                            className="flex-1 px-2.5 py-1.5 text-xs text-red-600 border border-red-200 rounded-lg hover:bg-red-50 flex items-center justify-center gap-1"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Delete</span>
                          </button>
                          <button
                            onClick={() => setPreviewProject(proj)}
                            className="p-1.5 text-xs text-[#356df3] border border-blue-200 rounded-lg hover:bg-blue-50 flex items-center justify-center shrink-0"
                            title="Preview project"
                            aria-label="Preview project"
                          >
                            <Eye className="h-3.5 w-3.5" />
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
                      onClick={() => openCreateModal("experience")}
                      className="px-4 py-2 text-xs font-medium bg-[#356df3] text-white rounded-lg hover:bg-[#2754c5]"
                    >
                      Add First Experience
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {experiences.map((exp) => (
                      <div
                        key={exp._id || exp.role}
                        className="bg-white border border-[#e4e7ec] rounded-xl p-4 shadow-xs flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-blue-50 text-[#356df3]">
                              {exp.workMode}
                            </span>
                            <span className="text-[11px] font-mono text-[#667085]">{exp.period}</span>
                          </div>
                          <h3 className="text-base font-bold text-[#101828] leading-snug">{exp.role}</h3>
                          <p className="text-xs font-semibold text-[#475467]">{exp.organization} · {exp.location}</p>
                          <ul className="text-xs text-[#344054] list-disc list-inside mt-2 space-y-1">
                            {exp.responsibilities?.slice(0, 2).map((r: string, idx: number) => (
                              <li key={idx} className="line-clamp-2">{r}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex items-center gap-2 pt-3 border-t border-[#f2f4f7]">
                          <button
                            onClick={() => openEditModal("experience", exp)}
                            className="flex-1 px-2.5 py-1.5 text-xs text-[#344054] border border-[#d0d5dd] rounded-lg hover:bg-[#f8f9fb] flex items-center justify-center gap-1"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => handleDelete("experience", exp._id)}
                            className="flex-1 px-2.5 py-1.5 text-xs text-red-600 border border-red-200 rounded-lg hover:bg-red-50 flex items-center justify-center gap-1"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Delete</span>
                          </button>
                          <button
                            onClick={() => setPreviewExperience(exp)}
                            className="p-1.5 text-xs text-[#356df3] border border-blue-200 rounded-lg hover:bg-blue-50 flex items-center justify-center shrink-0"
                            title="Preview experience"
                            aria-label="Preview experience"
                          >
                            <Eye className="h-3.5 w-3.5" />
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
                      onClick={() => openCreateModal("academics")}
                      className="px-4 py-2 text-xs font-medium bg-[#356df3] text-white rounded-lg hover:bg-[#2754c5]"
                    >
                      Add First Academic Entry
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {academics.map((acad) => (
                      <div
                        key={acad._id || acad.qualification}
                        className="bg-white border border-[#e4e7ec] rounded-xl p-4 shadow-xs flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-1.5">
                          <span className="text-[11px] font-mono text-[#356df3] block">{acad.duration}</span>
                          <h3 className="text-base font-bold text-[#101828] leading-snug">{acad.qualification}</h3>
                          <p className="text-xs font-semibold text-[#475467]">{acad.institution}</p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {acad.relevantSubjects?.map((sub: string) => (
                              <span
                                key={sub}
                                className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#f8f9fb] border border-[#e4e7ec] text-[#344054]"
                              >
                                {sub}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 pt-3 border-t border-[#f2f4f7]">
                          <button
                            onClick={() => openEditModal("academics", acad)}
                            className="flex-1 px-2.5 py-1.5 text-xs text-[#344054] border border-[#d0d5dd] rounded-lg hover:bg-[#f8f9fb] flex items-center justify-center gap-1"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => handleDelete("academics", acad._id)}
                            className="flex-1 px-2.5 py-1.5 text-xs text-red-600 border border-red-200 rounded-lg hover:bg-red-50 flex items-center justify-center gap-1"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Delete</span>
                          </button>
                          <button
                            onClick={() => setPreviewAcademic(acad)}
                            className="p-1.5 text-xs text-[#356df3] border border-blue-200 rounded-lg hover:bg-blue-50 flex items-center justify-center shrink-0"
                            title="Preview academic record"
                            aria-label="Preview academic record"
                          >
                            <Eye className="h-3.5 w-3.5" />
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
                {skillsError && (
                  <div className="mb-4 p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm rounded-xl flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 font-medium">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      {skillsError}
                    </span>
                    <button
                      type="button"
                      onClick={() => fetchTabData("skills")}
                      className="px-3 py-1 bg-white border border-red-200 rounded-lg text-xs font-semibold hover:bg-red-100 shrink-0 cursor-pointer"
                    >
                      Retry
                    </button>
                  </div>
                )}

                {skills.length === 0 && skillAreas.length === 0 && areaOptions.length === 0 ? (
                  <div className="p-12 text-center bg-white border border-dashed border-[#d0d5dd] rounded-2xl">
                    <p className="text-[#667085] text-sm mb-3">No skill categories or skills found in database.</p>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setNewSectionName("");
                          setNewSectionOrder("");
                          setIsAddSectionModalOpen(true);
                        }}
                        className="px-4 py-2 text-xs font-medium bg-white text-[#356df3] border border-[#356df3]/40 rounded-lg hover:bg-blue-50 cursor-pointer"
                      >
                        Add First Section
                      </button>
                      <button
                        type="button"
                        onClick={() => openCreateModal("skills")}
                        className="px-4 py-2 text-xs font-medium bg-[#356df3] text-white rounded-lg hover:bg-[#2754c5] cursor-pointer"
                      >
                        Add First Skill
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {(() => {
                      // Single source of truth: seed panels directly from DB skillAreas (in DB orderIndex order)
                      const groups: {
                        _id?: string;
                        area: string;
                        orderIndex: number;
                        items: any[];
                      }[] =
                        skillAreas.length > 0
                          ? skillAreas.map((areaDoc) => ({
                              _id: areaDoc._id,
                              area: areaDoc.name,
                              orderIndex: typeof areaDoc.orderIndex === "number" ? areaDoc.orderIndex : 0,
                              items: [],
                            }))
                          : areaOptions.map((areaName, idx) => ({
                              area: areaName,
                              orderIndex: idx,
                              items: [],
                            }));

                      for (const sk of skills) {
                        const areaName = (sk.area || "Tools & Design").trim();
                        const existing = groups.find(
                          (g) =>
                            (g._id && sk.areaId && String(g._id) === String(sk.areaId)) ||
                            g.area.toLowerCase() === areaName.toLowerCase()
                        );
                        if (existing) {
                          existing.items.push(sk);
                        } else {
                          groups.push({ area: areaName, orderIndex: groups.length, items: [sk] });
                        }
                      }

                      return groups.map((group) => (
                        <div
                          key={group._id || group.area}
                          className="bg-white border border-[#e4e7ec] rounded-2xl p-5 shadow-2xs space-y-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#f2f4f7]">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <h3 className="text-base font-bold text-[#101828] truncate">{group.area}</h3>
                              <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-[#f2f4f7] text-[#475467] tabular-nums shrink-0">
                                {String(group.items.length).padStart(2, "0")}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  openCreateModal("skills");
                                  setEditingItem({
                                    logo: "",
                                    name: "",
                                    area: group.area,
                                    areaId: group._id,
                                  });
                                }}
                                className="px-2.5 py-1 text-xs font-semibold text-[#356df3] bg-blue-50/70 hover:bg-blue-50 border border-blue-100 rounded-lg flex items-center gap-1 transition-colors cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" />
                                <span>Add Skill</span>
                              </button>
                              {group._id && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setEditingSection({
                                      _id: group._id!,
                                      name: group.area,
                                      orderIndex: String(group.orderIndex),
                                    })
                                  }
                                  className="p-1.5 text-[#475467] hover:text-[#356df3] hover:bg-blue-50 border border-[#e4e7ec] rounded-lg transition-colors cursor-pointer"
                                  title={`Edit ${group.area} section`}
                                  aria-label={`Edit ${group.area} section`}
                                >
                                  <Edit2 className="h-3.5 w-3.5" />
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => handleDeleteArea(group.area)}
                                className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 border border-red-200 rounded-lg transition-colors cursor-pointer"
                                title={`Delete ${group.area} section`}
                                aria-label={`Delete ${group.area} section`}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>

                          {group.items.length === 0 ? (
                            <div className="py-6 text-center rounded-xl border border-dashed border-[#d0d5dd] bg-[#f8f9fb] text-xs text-[#667085]">
                              No skills in &ldquo;{group.area}&rdquo; yet. Click &ldquo;Add Skill&rdquo; to add one.
                            </div>
                          ) : (
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {group.items.map((sk, idx) => (
                              <div
                                key={sk._id || idx}
                                className="bg-[#f8f9fb] border border-[#e4e7ec] rounded-xl p-4 flex flex-col justify-between gap-4 hover:border-[#d0d5dd] transition-colors"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <div className="h-10 w-10 rounded-xl bg-white border border-[#e4e7ec] flex items-center justify-center shrink-0">
                                    <SkillIcon logoKey={sk.logo || sk.name} name={sk.name} />
                                  </div>
                                  <div className="min-w-0">
                                    <h4 className="text-sm font-bold text-[#101828] truncate">
                                      {sk.name}
                                    </h4>
                                    <p className="text-[11px] font-mono text-[#667085] truncate">
                                      Logo:{" "}
                                      {sk.logo?.startsWith("data:image/")
                                        ? "Custom uploaded image"
                                        : sk.logo}
                                    </p>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2 pt-3 border-t border-[#e4e7ec]">
                                  <button
                                    onClick={() => openEditModal("skills", sk)}
                                    className="flex-1 px-2.5 py-1.5 text-xs text-[#344054] bg-white border border-[#d0d5dd] rounded-lg hover:bg-[#f2f4f7] flex items-center justify-center gap-1 cursor-pointer"
                                  >
                                    <Edit2 className="h-3.5 w-3.5" />
                                    <span>Edit</span>
                                  </button>
                                  <button
                                    onClick={() => handleDelete("skills", sk._id)}
                                    className="flex-1 px-2.5 py-1.5 text-xs text-red-600 bg-white border border-red-200 rounded-lg hover:bg-red-50 flex items-center justify-center gap-1 cursor-pointer"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                    <span>Delete</span>
                                  </button>
                                  <button
                                    onClick={() => setPreviewSkill(sk)}
                                    className="p-1.5 text-xs text-[#356df3] bg-white border border-blue-200 rounded-lg hover:bg-blue-50 flex items-center justify-center shrink-0 cursor-pointer"
                                    title="Preview skill"
                                    aria-label="Preview skill"
                                  >
                                    <Eye className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                          )}
                        </div>
                      ));
                    })()}
                  </div>
                )}
              </>
            )}
            {/* MESSAGES TAB */}
            {activeTab === "messages" && (
              <>
                {messages.length === 0 ? (
                  <div className="p-12 text-center bg-white border border-dashed border-[#d0d5dd] rounded-2xl">
                    <p className="text-[#667085] text-sm">No form submissions yet.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {messages.map((msg, idx) => (
                      <div
                        key={msg._id || idx}
                        className={`bg-white border rounded-xl p-4 shadow-xs flex flex-col justify-between gap-4 ${!msg.isRead ? "border-[#356df3]/50 ring-1 ring-[#356df3]/10" : "border-[#e4e7ec]"
                          }`}
                      >
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded ${!msg.isRead
                                  ? "bg-blue-50 text-[#356df3]"
                                  : "bg-[#f2f4f7] text-[#667085]"
                                }`}
                            >
                              {!msg.isRead ? "Unread" : "Read"}
                            </span>
                            <span className="text-[10px] font-mono text-[#667085]">
                              {msg.createdAt ? new Date(msg.createdAt).toLocaleDateString() : ""}
                            </span>
                          </div>
                          <h3 className="text-base font-bold text-[#101828] truncate">{msg.subject}</h3>
                          <p className="text-xs font-semibold text-[#475467] truncate">
                            {msg.name} · {msg.email}
                          </p>
                          <p className="text-xs text-[#667085] line-clamp-2 mt-1">{msg.message}</p>
                        </div>

                        <div className="flex items-center gap-2 pt-3 border-t border-[#f2f4f7]">
                          <button
                            onClick={() => openMessagePreview(msg)}
                            className="flex-1 px-2.5 py-1.5 text-xs text-[#356df3] border border-blue-200 rounded-lg hover:bg-blue-50 flex items-center justify-center gap-1"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>View</span>
                          </button>
                          <button
                            onClick={() => handleDelete("messages", msg._id)}
                            className="flex-1 px-2.5 py-1.5 text-xs text-red-600 border border-red-200 rounded-lg hover:bg-red-50 flex items-center justify-center gap-1"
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
                      <label className="block text-xs font-bold font-mono text-[#344054] mb-1">Title</label>
                      <input
                        type="text"
                        value={editingItem.title || ""}
                        onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                        required
                        placeholder="e.g. Clash of Chats"
                        className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold font-mono text-[#344054] mb-1">Img (Upload Image)</label>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 min-w-0 flex items-center justify-between gap-2 border border-[#d0d5dd] rounded-lg pl-3 pr-1.5 py-1 bg-white">
                          <span className="text-xs text-[#667085] truncate">
                            {uploadedFileName || (editingItem.image ? "Image selected" : "No file chosen")}
                          </span>
                          <label className="px-3 py-1.5 rounded-md bg-[#f8f9fb] hover:bg-[#f2f4f7] border border-[#d0d5dd] text-xs font-semibold text-[#344054] cursor-pointer inline-flex items-center gap-1.5 shrink-0 transition-colors">
                            <Upload className="h-3.5 w-3.5" />
                            <span>Upload</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (!file) return;
                                setUploadedFileName(file.name);
                                const reader = new FileReader();
                                reader.onloadend = () => {
                                  setEditingItem({ ...editingItem, image: reader.result as string });
                                };
                                reader.readAsDataURL(file);
                              }}
                            />
                          </label>
                        </div>
                        {editingItem.image && (
                          <button
                            type="button"
                            onClick={() => {
                              setEditingItem({ ...editingItem, image: "" });
                              setUploadedFileName("");
                            }}
                            className="p-2 text-red-600 border border-red-200 rounded-lg hover:bg-red-50 shrink-0 transition-colors"
                            title="Remove image"
                            aria-label="Remove image"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Category Searchable Dropdown */}
                  <div className="relative">
                    <label className="block text-xs font-bold font-mono text-[#344054] mb-1">Category</label>
                    <button
                      type="button"
                      onClick={() => setCategoryDropdownOpen((prev) => !prev)}
                      className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg bg-white flex items-center justify-between text-left"
                    >
                      <span className={editingItem.category ? "text-[#101828]" : "text-[#98a2b3]"}>
                        {editingItem.category || "Select category"}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#667085] transition-transform ${categoryDropdownOpen ? "rotate-180" : ""
                          }`}
                      />
                    </button>

                    {categoryDropdownOpen && (
                      <div className="mt-1.5 w-full bg-white border border-[#d0d5dd] rounded-xl shadow-lg p-2 z-20 relative">
                        <div className="flex items-center gap-2 px-2.5 py-1.5 border border-[#e4e7ec] rounded-lg bg-[#f8f9fb] mb-2">
                          <Search className="h-3.5 w-3.5 text-[#667085] shrink-0" />
                          <input
                            type="text"
                            value={categorySearch}
                            onChange={(e) => setCategorySearch(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                const trimmed = categorySearch.trim();
                                if (!trimmed) return;
                                const exactMatch = categoryOptions.find(
                                  (opt) => opt.toLowerCase() === trimmed.toLowerCase()
                                );
                                if (exactMatch) {
                                  setEditingItem({ ...editingItem, category: exactMatch });
                                } else {
                                  setCategoryOptions((prev) => [...prev, trimmed]);
                                  setEditingItem({ ...editingItem, category: trimmed });
                                }
                                setCategorySearch("");
                                setCategoryDropdownOpen(false);
                              }
                            }}
                            placeholder="Search or type new category..."
                            className="w-full bg-transparent text-xs text-[#101828] focus:outline-none"
                          />
                        </div>

                        <div className="max-h-40 overflow-y-auto space-y-0.5">
                          {categoryOptions
                            .filter((opt) =>
                              opt.toLowerCase().includes(categorySearch.trim().toLowerCase())
                            )
                            .map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => {
                                  setEditingItem({ ...editingItem, category: opt });
                                  setCategorySearch("");
                                  setCategoryDropdownOpen(false);
                                }}
                                className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${editingItem.category === opt
                                    ? "bg-blue-50 text-[#356df3] font-semibold"
                                    : "text-[#344054] hover:bg-[#f8f9fb]"
                                  }`}
                              >
                                <span>{opt}</span>
                                {editingItem.category === opt && <CheckCircle2 className="h-3.5 w-3.5" />}
                              </button>
                            ))}

                          {categorySearch.trim() &&
                            !categoryOptions.some(
                              (opt) => opt.toLowerCase() === categorySearch.trim().toLowerCase()
                            ) && (
                              <button
                                type="button"
                                onClick={() => {
                                  const newCat = categorySearch.trim();
                                  setCategoryOptions((prev) => [...prev, newCat]);
                                  setEditingItem({ ...editingItem, category: newCat });
                                  setCategorySearch("");
                                  setCategoryDropdownOpen(false);
                                }}
                                className="w-full text-left px-3 py-1.5 rounded-lg text-xs font-semibold text-[#356df3] bg-blue-50/60 hover:bg-blue-50 flex items-center gap-1.5 transition-colors"
                              >
                                <Plus className="h-3.5 w-3.5" />
                                <span>Create &amp; select &quot;{categorySearch.trim()}&quot;</span>
                              </button>
                            )}
                        </div>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold font-mono text-[#344054] mb-1">
                      Description (seen below title)
                    </label>
                    <textarea
                      rows={2}
                      value={editingItem.description || ""}
                      onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                      required
                      placeholder="Short description displayed below the project title..."
                      className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold font-mono text-[#344054] mb-1">Problem Solved</label>
                    <textarea
                      rows={2}
                      value={editingItem.problemSolved || ""}
                      onChange={(e) => setEditingItem({ ...editingItem, problemSolved: e.target.value })}
                      required
                      placeholder="What problem does this project solve?"
                      className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold font-mono text-[#344054] mb-1">
                      Key Features (One per line)
                    </label>
                    <textarea
                      rows={3}
                      value={editingItem.features || ""}
                      onChange={(e) => setEditingItem({ ...editingItem, features: e.target.value })}
                      placeholder={"Real-time state synchronization\nRole-based authentication\nAutomated analytics dashboard"}
                      className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold font-mono text-[#344054] mb-1">
                      Applied Techs (Comma separated)
                    </label>
                    <input
                      type="text"
                      value={editingItem.technologies || ""}
                      onChange={(e) => setEditingItem({ ...editingItem, technologies: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                      placeholder="React.js, Node.js, MongoDB"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold font-mono text-[#344054] mb-1">
                        Live Project Link
                      </label>
                      <input
                        type="url"
                        value={editingItem.liveUrl || ""}
                        onChange={(e) => setEditingItem({ ...editingItem, liveUrl: e.target.value })}
                        placeholder="https://your-live-project.com"
                        className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold font-mono text-[#344054] mb-1">
                        GitHub Repo Link
                      </label>
                      <input
                        type="url"
                        value={editingItem.githubUrl || ""}
                        onChange={(e) => setEditingItem({ ...editingItem, githubUrl: e.target.value })}
                        placeholder="https://github.com/username/repo"
                        className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                      />
                    </div>
                  </div>

                  {/* Full Project Card Preview (shown after inputs are filled) */}
                  {editingItem.title?.trim() &&
                    editingItem.description?.trim() &&
                    editingItem.problemSolved?.trim() && (
                      <div className="pt-4 border-t border-[#e4e7ec]">
                        <span className="block text-xs font-bold font-mono text-[#356df3] mb-2.5">
                          Project Card Preview
                        </span>
                        <div className="max-w-sm rounded-2xl border border-[#e4e7ec] bg-white overflow-hidden shadow-xs">
                          {editingItem.image ? (
                            <div className="h-40 w-full bg-[#f8f9fb] border-b border-[#e4e7ec] overflow-hidden">
                              <img
                                src={editingItem.image}
                                alt={editingItem.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          ) : (
                            <div className="h-40 w-full bg-[#f8f9fb] border-b border-[#e4e7ec] flex items-center justify-center text-xs font-mono text-[#98a2b3]">
                              No image uploaded
                            </div>
                          )}

                          <div className="p-4 space-y-3">
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <h4 className="text-base font-bold text-[#101828] leading-snug">
                                  {editingItem.title}
                                </h4>
                                <div className="flex items-center gap-2 shrink-0 text-xs">
                                  {editingItem.githubUrl && (
                                    <span className="font-mono text-[#667085]">GitHub</span>
                                  )}
                                  {editingItem.liveUrl && (
                                    <span className="font-medium text-[#356df3]">Link ↗</span>
                                  )}
                                </div>
                              </div>
                              {editingItem.category && (
                                <span className="inline-block mt-1 text-[10px] font-mono px-2 py-0.5 rounded bg-blue-50 text-[#356df3]">
                                  {editingItem.category}
                                </span>
                              )}
                              <p className="text-xs text-[#667085] mt-1.5 leading-normal">
                                {editingItem.description}
                              </p>
                            </div>

                            <div className="pt-2.5 border-t border-[#f2f4f7] space-y-2">
                              <div>
                                <span className="text-[11px] font-mono font-bold text-[#356df3] block mb-1">
                                  Problem Solved:
                                </span>
                                <p className="text-xs text-[#475467] leading-relaxed">
                                  {editingItem.problemSolved}
                                </p>
                              </div>

                              {editingItem.features?.trim() && (
                                <div>
                                  <span className="text-[11px] font-mono font-bold text-[#356df3] block mb-1">
                                    Key Features:
                                  </span>
                                  <ul className="space-y-1 text-xs text-[#475467] list-disc list-inside">
                                    {editingItem.features
                                      .split("\n")
                                      .map((f: string) => f.trim())
                                      .filter(Boolean)
                                      .map((feat: string, fIdx: number) => (
                                        <li key={fIdx}>{feat}</li>
                                      ))}
                                  </ul>
                                </div>
                              )}

                              {editingItem.technologies?.trim() && (
                                <div>
                                  <span className="text-[11px] font-mono font-bold text-[#356df3] block mb-1">
                                    Applied Technologies:
                                  </span>
                                  <div className="flex flex-wrap gap-1">
                                    {editingItem.technologies
                                      .split(",")
                                      .map((t: string) => t.trim())
                                      .filter(Boolean)
                                      .map((tech: string) => (
                                        <span
                                          key={tech}
                                          className="px-2 py-0.5 rounded-md bg-[#f8f9fb] border border-[#e4e7ec] text-[10px] font-mono text-[#344054]"
                                        >
                                          {tech}
                                        </span>
                                      ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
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

                  {/* Experience Card Preview (shown after inputs are filled) */}
                  {editingItem.role?.trim() &&
                    editingItem.organization?.trim() &&
                    editingItem.period?.trim() && (
                      <div className="pt-4 border-t border-[#e4e7ec]">
                        <span className="block text-xs font-bold font-mono text-[#356df3] mb-2.5">
                          Experience Card Preview
                        </span>
                        <div className="rounded-2xl border border-[#e4e7ec] bg-white p-5 shadow-xs">
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 pb-4 border-b border-[#f2f4f7]">
                            <div>
                              <h4 className="text-lg font-bold text-[#101828] tracking-tight">
                                {editingItem.role}
                              </h4>
                              <p className="text-xs font-semibold text-[#101828] mt-1">
                                {editingItem.organization}
                              </p>
                            </div>
                            <span className="text-xs font-mono font-medium text-[#475467] bg-[#f8f9fb] px-2.5 py-1 rounded-md border border-[#e4e7ec] self-start">
                              {editingItem.period}
                            </span>
                          </div>

                          {editingItem.responsibilities?.trim() && (
                            <div className="mt-4">
                              <h5 className="text-xs font-bold text-black mb-2">
                                Key Responsibilities &amp; Deliverables
                              </h5>
                              <ul className="space-y-2">
                                {editingItem.responsibilities
                                  .split("\n")
                                  .map((r: string) => r.trim())
                                  .filter(Boolean)
                                  .map((resp: string, i: number) => (
                                    <li key={i} className="flex items-start gap-2 text-xs text-[#344054] leading-relaxed">
                                      <CheckCircle2 className="h-3.5 w-3.5 text-[#356df3] shrink-0 mt-0.5" />
                                      <span>{resp}</span>
                                    </li>
                                  ))}
                              </ul>
                            </div>
                          )}

                          {editingItem.technologies?.trim() && (
                            <div className="mt-4 pt-4 border-t border-[#f2f4f7] flex flex-wrap items-center gap-1.5">
                              <span className="text-xs font-mono text-black mr-1">Technologies:</span>
                              {editingItem.technologies
                                .split(",")
                                .map((t: string) => t.trim())
                                .filter(Boolean)
                                .map((tech: string) => (
                                  <span
                                    key={tech}
                                    className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#f8f9fb] text-[#344054] border border-[#e4e7ec]"
                                  >
                                    {tech}
                                  </span>
                                ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                </>
              )}

              {modalType === "academics" && (
                <>
                  <div>
                    <label className="block text-xs font-bold font-mono text-[#344054] mb-1">
                      Title (Degree Name)
                    </label>
                    <input
                      type="text"
                      value={editingItem.qualification || ""}
                      onChange={(e) => setEditingItem({ ...editingItem, qualification: e.target.value })}
                      required
                      placeholder="e.g. B.Sc. Computer Science"
                      className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold font-mono text-[#344054] mb-1">
                        Institute Name
                      </label>
                      <input
                        type="text"
                        value={editingItem.institution || ""}
                        onChange={(e) => setEditingItem({ ...editingItem, institution: e.target.value })}
                        required
                        placeholder="e.g. Mumbai University"
                        className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold font-mono text-[#344054] mb-1">
                        Timeline
                      </label>
                      <input
                        type="text"
                        value={editingItem.duration || ""}
                        onChange={(e) => setEditingItem({ ...editingItem, duration: e.target.value })}
                        required
                        placeholder="e.g. 2024 – 2027"
                        className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold font-mono text-[#344054] mb-1">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={editingItem.description || ""}
                      onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                      placeholder="Brief overview of your degree, specialization, or focus..."
                      className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold font-mono text-[#344054] mb-1">
                      Relevance (Comma separated)
                    </label>
                    <textarea
                      rows={3}
                      value={editingItem.relevantSubjects || ""}
                      onChange={(e) => setEditingItem({ ...editingItem, relevantSubjects: e.target.value })}
                      placeholder="e.g. Data Structures & Algorithms, DBMS (SQL), Operating Systems"
                      className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                    />
                  </div>

                  {/* Academic Card Preview (shown after inputs are filled) */}
                  {editingItem.qualification?.trim() &&
                    editingItem.institution?.trim() &&
                    editingItem.duration?.trim() && (
                      <div className="pt-4 border-t border-[#e4e7ec]">
                        <span className="block text-xs font-bold font-mono text-[#356df3] mb-2.5">
                          Academic Card Preview
                        </span>
                        <div className="rounded-2xl border border-[#e4e7ec] bg-[#f8f9fb] p-5">
                          <h4 className="text-lg font-bold text-[#101828] tracking-tight">
                            {editingItem.qualification}
                          </h4>

                          <div className="flex items-center gap-2 mt-1.5 text-sm font-medium text-[#475467]">
                            <GraduationCap className="h-4 w-4 text-[#667085]" />
                            <span>{editingItem.institution}</span>
                          </div>

                          <div className="flex items-center gap-1.5 mt-2 text-xs font-mono text-[#667085]">
                            <Calendar className="h-3.5 w-3.5 text-[#356df3]" />
                            <span>{editingItem.duration}</span>
                          </div>

                          {editingItem.description?.trim() && (
                            <p className="mt-3 text-xs text-[#475467] leading-relaxed">
                              {editingItem.description}
                            </p>
                          )}

                          {editingItem.relevantSubjects?.trim() && (
                            <div className="mt-4 pt-4 border-t border-[#e4e7ec]">
                              <h5 className="text-xs font-bold text-[#667085] mb-2.5 flex items-center gap-1.5">
                                <BookOpen className="h-3.5 w-3.5 text-[#356df3]" />
                                Relevant Coursework &amp; Competencies
                              </h5>
                              <div className="flex flex-wrap gap-1.5">
                                {editingItem.relevantSubjects
                                  .split(",")
                                  .map((s: string) => s.trim())
                                  .filter(Boolean)
                                  .map((subject: string) => (
                                    <span
                                      key={subject}
                                      className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-white text-[#344054] border border-[#e4e7ec]"
                                    >
                                      {subject}
                                    </span>
                                  ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                </>
              )}

              {modalType === "skills" && (
                <>
                  <div>
                    <label className="block text-xs font-bold font-mono text-[#344054] mb-1">
                      Logo (Keyword, URL, or Upload)
                    </label>
                    <input
                      type="text"
                      value={editingItem.logo?.startsWith("data:image/") ? "" : (editingItem.logo || "")}
                      onChange={(e) => setEditingItem({ ...editingItem, logo: e.target.value })}
                      required={!editingItem.logo}
                      placeholder="e.g. HTML, React, Python, Docker (or upload below)"
                      className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                    />
                    <div className="mt-2 flex items-center gap-2">
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#344054] bg-[#f8f9fb] hover:bg-[#f2f4f7] border border-[#d0d5dd] rounded-lg cursor-pointer transition-colors">
                        <Upload className="h-3.5 w-3.5 text-[#356df3]" />
                        <span>Upload Logo Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const reader = new FileReader();
                            reader.onload = () => {
                              if (typeof reader.result === "string") {
                                setEditingItem({ ...editingItem, logo: reader.result });
                              }
                            };
                            reader.readAsDataURL(file);
                          }}
                        />
                      </label>
                      {editingItem.logo && (
                        <button
                          type="button"
                          onClick={() => setEditingItem({ ...editingItem, logo: "" })}
                          className="px-2.5 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50 border border-rose-200 rounded-lg cursor-pointer"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                    {editingItem.logo && (
                      <p className="text-xs font-mono text-[#356df3] mt-1.5 truncate">
                        {editingItem.logo.startsWith("data:image/")
                          ? "Logo: Custom uploaded image"
                          : `Logo Name: ${editingItem.logo}`}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold font-mono text-[#344054] mb-1">
                      Area
                    </label>
                    <button
                      type="button"
                      onClick={() => setAreaDropdownOpen((prev) => !prev)}
                      className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg bg-white text-left flex items-center justify-between gap-2 focus:outline-none focus:ring-2 focus:ring-[#356df3]/20 focus:border-[#356df3]"
                    >
                      <span className={editingItem.area ? "text-[#101828]" : "text-[#98a2b3]"}>
                        {editingItem.area || "Select or create area..."}
                      </span>
                      <ChevronDown className="h-4 w-4 text-[#667085] shrink-0" />
                    </button>

                    {areaDropdownOpen && (
                      <div className="mt-1.5 w-full bg-white border border-[#d0d5dd] rounded-xl shadow-lg p-2 z-20 relative">
                        <div className="flex items-center gap-2 px-2.5 py-1.5 border border-[#e4e7ec] rounded-lg bg-[#f8f9fb] mb-2">
                          <Search className="h-3.5 w-3.5 text-[#667085] shrink-0" />
                          <input
                            type="text"
                            value={areaSearch}
                            onChange={(e) => setAreaSearch(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                const trimmed = areaSearch.trim();
                                if (!trimmed) return;
                                const exactMatch = areaOptions.find(
                                  (opt) => opt.toLowerCase() === trimmed.toLowerCase()
                                );
                                if (exactMatch) {
                                  const matchedDoc = skillAreas.find(
                                    (a) => a.name.toLowerCase() === exactMatch.toLowerCase()
                                  );
                                  setEditingItem({
                                    ...editingItem,
                                    area: exactMatch,
                                    areaId: matchedDoc?._id,
                                  });
                                } else {
                                  setEditingItem({
                                    ...editingItem,
                                    area: trimmed,
                                    areaId: undefined,
                                  });
                                }
                                setAreaSearch("");
                                setAreaDropdownOpen(false);
                              }
                            }}
                            placeholder="Search or type new area (e.g. AI)..."
                            className="w-full bg-transparent text-xs text-[#101828] focus:outline-none"
                          />
                        </div>

                        <div className="max-h-40 overflow-y-auto space-y-0.5">
                          {areaOptions
                            .filter((opt) =>
                              opt.toLowerCase().includes(areaSearch.trim().toLowerCase())
                            )
                            .map((opt) => (
                              <div
                                key={opt}
                                className={`w-full px-2 py-1 rounded-lg text-xs font-medium transition-colors flex items-center justify-between gap-2 ${editingItem.area === opt
                                    ? "bg-blue-50 text-[#356df3] font-semibold"
                                    : "text-[#344054] hover:bg-[#f8f9fb]"
                                  }`}
                              >
                                <button
                                  type="button"
                                  onClick={() => {
                                    const matchedDoc = skillAreas.find(
                                      (a) => a.name.toLowerCase() === opt.toLowerCase()
                                    );
                                    setEditingItem({
                                      ...editingItem,
                                      area: opt,
                                      areaId: matchedDoc?._id,
                                    });
                                    setAreaSearch("");
                                    setAreaDropdownOpen(false);
                                  }}
                                  className="flex-1 text-left px-1 py-0.5 flex items-center justify-between gap-2 cursor-pointer"
                                >
                                  <span>{opt}</span>
                                  {editingItem.area === opt && (
                                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDeleteArea(opt);
                                  }}
                                  className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors shrink-0 cursor-pointer"
                                  title={`Delete "${opt}" section`}
                                  aria-label={`Delete ${opt} section`}
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            ))}

                          {areaSearch.trim() &&
                            !areaOptions.some(
                              (opt) => opt.toLowerCase() === areaSearch.trim().toLowerCase()
                            ) && (
                              <button
                                type="button"
                                onClick={() => {
                                  const newArea = areaSearch.trim();
                                  setEditingItem({ ...editingItem, area: newArea, areaId: undefined });
                                  setAreaSearch("");
                                  setAreaDropdownOpen(false);
                                }}
                                className="w-full text-left px-3 py-1.5 rounded-lg text-xs font-semibold text-[#356df3] bg-blue-50/60 hover:bg-blue-50 flex items-center gap-1.5 transition-colors cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" />
                                <span>Create &amp; select &quot;{areaSearch.trim()}&quot;</span>
                              </button>
                            )}
                        </div>
                      </div>
                    )}
                    {editingItem.area &&
                      !skillAreas.some(
                        (a) => a.name.trim().toLowerCase() === editingItem.area.trim().toLowerCase()
                      ) && (
                        <p className="text-[11px] font-medium text-[#356df3] mt-1">
                          New category &quot;{editingItem.area.trim()}&quot; will be created in the database when you save.
                        </p>
                      )}
                  </div>

                  {editingItem._id && areaOptions.length > 1 && (
                    <div className="p-3 rounded-xl bg-[#f8f9fb] border border-[#e4e7ec] space-y-2">
                      <label className="block text-[11px] font-bold font-mono text-[#344054]">
                        Also Add to Another Category (keeps this skill here too)
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <select
                          value={copyTargetArea}
                          onChange={(e) => setCopyTargetArea(e.target.value)}
                          className="flex-1 px-3 py-1.5 text-xs bg-white border border-[#d0d5dd] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#356df3]/20 focus:border-[#356df3]"
                        >
                          <option value="">Choose target category...</option>
                          {areaOptions
                            .filter(
                              (opt) =>
                                opt.toLowerCase() !== (editingItem.area || "").trim().toLowerCase()
                            )
                            .map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                        </select>
                        <button
                          type="button"
                          onClick={handleCopySkillToArea}
                          disabled={!copyTargetArea || isCopyingSkill}
                          className="px-3 py-1.5 text-xs font-semibold bg-white text-[#356df3] border border-[#356df3]/40 hover:bg-blue-50 rounded-lg disabled:opacity-50 cursor-pointer shrink-0"
                        >
                          {isCopyingSkill ? "Adding..." : "Copy to Category"}
                        </button>
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold font-mono text-[#344054] mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      value={editingItem.name || ""}
                      onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                      required
                      placeholder="e.g. HTML"
                      className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg"
                    />
                  </div>

                  {/* Skill Card Preview (shown after inputs are filled) */}
                  {editingItem.logo?.trim() && editingItem.name?.trim() && (
                    <div className="pt-4 border-t border-[#e4e7ec]">
                      <span className="block text-xs font-bold font-mono text-[#356df3] mb-2.5">
                        Skill Card Preview
                      </span>
                      <div className="w-40 p-4 bg-white border border-[#e4e7ec] rounded-2xl shadow-2xs flex flex-col items-center justify-center text-center gap-2">
                        <div className="h-14 w-14 rounded-2xl bg-[#f8f9fb] border border-[#e4e7ec] flex items-center justify-center shrink-0 mb-1">
                          <SkillIcon logoKey={editingItem.logo} name={editingItem.name} />
                        </div>
                        <h4 className="text-sm font-bold text-[#101828] tracking-tight">
                          {editingItem.name}
                        </h4>
                      </div>
                    </div>
                  )}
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
                  disabled={isSavingModal}
                  className="px-5 py-2 text-sm font-semibold bg-[#356df3] text-white rounded-lg hover:bg-[#2754c5] flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
                >
                  <Save className="h-4 w-4" />
                  {isSavingModal ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Project Preview Modal */}
      {previewProject && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 overscroll-contain"
          onClick={() => setPreviewProject(null)}
        >
          <div
            className="bg-white border border-[#e4e7ec] rounded-2xl shadow-xl w-full max-w-md max-h-[88vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#e4e7ec] shrink-0">
              <span className="text-xs font-bold font-mono text-[#356df3]">Project Preview</span>
              <button
                onClick={() => setPreviewProject(null)}
                className="p-1 text-[#667085] hover:text-[#101828] rounded-md cursor-pointer"
                aria-label="Close preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain">
            {previewProject.image ? (
              <div className="h-44 w-full bg-[#f8f9fb] border-b border-[#e4e7ec] overflow-hidden shrink-0">
                <img
                  src={previewProject.image}
                  alt={previewProject.title}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="h-44 w-full bg-[#f8f9fb] border-b border-[#e4e7ec] flex items-center justify-center text-xs font-mono text-[#98a2b3]">
                No image uploaded
              </div>
            )}

            <div className="p-5 space-y-3.5">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-bold text-[#101828] leading-snug">
                    {previewProject.title}
                  </h3>
                  <div className="flex items-center gap-2 shrink-0 text-xs">
                    {previewProject.githubUrl && (
                      <a
                        href={previewProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[#667085] hover:text-[#101828] hover:underline"
                      >
                        GitHub
                      </a>
                    )}
                    {previewProject.liveUrl && (
                      <a
                        href={previewProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#356df3] hover:underline"
                      >
                        Link ↗
                      </a>
                    )}
                  </div>
                </div>

                {previewProject.category && (
                  <span className="inline-block mt-1 text-[10px] font-mono px-2 py-0.5 rounded bg-blue-50 text-[#356df3]">
                    {previewProject.category}
                  </span>
                )}

                <p className="text-xs text-[#667085] mt-2 leading-normal">
                  {previewProject.description || previewProject.subtitle}
                </p>
              </div>

              {previewProject.problemSolved && (
                <div className="pt-3 border-t border-[#f2f4f7]">
                  <span className="text-[11px] font-mono font-bold text-[#356df3] block mb-1">
                    Problem Solved:
                  </span>
                  <p className="text-xs text-[#475467] leading-relaxed">
                    {previewProject.problemSolved}
                  </p>
                </div>
              )}

              {previewProject.features && previewProject.features.length > 0 && (
                <div className="pt-2 border-t border-[#f2f4f7]">
                  <span className="text-[11px] font-mono font-bold text-[#356df3] block mb-1.5">
                    Key Features:
                  </span>
                  <ul className="space-y-1 text-xs text-[#475467] list-disc list-inside">
                    {previewProject.features.map((feat: string, fIdx: number) => (
                      <li key={fIdx}>{feat}</li>
                    ))}
                  </ul>
                </div>
              )}

              {previewProject.technologies && previewProject.technologies.length > 0 && (
                <div className="pt-2 border-t border-[#f2f4f7]">
                  <span className="text-[11px] font-mono font-bold text-[#356df3] block mb-1.5">
                    Applied Technologies:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {previewProject.technologies.map((tech: string) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-[#f8f9fb] border border-[#e4e7ec] text-[10px] font-mono text-[#344054]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
            </div>
          </div>
        </div>
      )}

      {/* Academic Preview Modal */}
      {previewAcademic && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreviewAcademic(null)}
        >
          <div
            className="bg-white border border-[#e4e7ec] rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#e4e7ec]">
              <span className="text-xs font-bold font-mono text-[#356df3]">Academic Preview</span>
              <button
                onClick={() => setPreviewAcademic(null)}
                className="p-1 text-[#667085] hover:text-[#101828] rounded-md"
                aria-label="Close preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 bg-[#f8f9fb]">
              <h3 className="text-xl font-bold text-[#101828] tracking-tight">
                {previewAcademic.qualification}
              </h3>

              <div className="flex items-center gap-2 mt-1.5 text-sm font-medium text-[#475467]">
                <GraduationCap className="h-4 w-4 text-[#667085]" />
                <span>{previewAcademic.institution}</span>
              </div>

              <div className="flex items-center gap-1.5 mt-2 text-xs font-mono text-[#667085]">
                <Calendar className="h-3.5 w-3.5 text-[#356df3]" />
                <span>{previewAcademic.duration}</span>
              </div>

              {previewAcademic.description && (
                <p className="mt-3 text-sm text-[#475467] leading-relaxed">
                  {previewAcademic.description}
                </p>
              )}

              {previewAcademic.relevantSubjects && previewAcademic.relevantSubjects.length > 0 && (
                <div className="mt-5 pt-4 border-t border-[#e4e7ec]">
                  <h4 className="text-xs font-bold text-[#667085] mb-3 flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5 text-[#356df3]" />
                    Relevant Coursework &amp; Competencies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {previewAcademic.relevantSubjects.map((subject: string) => (
                      <span
                        key={subject}
                        className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-white text-[#344054] border border-[#e4e7ec]"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Skill Preview Modal */}
      {previewSkill && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreviewSkill(null)}
        >
          <div
            className="bg-white border border-[#e4e7ec] rounded-2xl shadow-xl w-full max-w-xs overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#e4e7ec]">
              <span className="text-xs font-bold font-mono text-[#356df3]">Skill Preview</span>
              <button
                onClick={() => setPreviewSkill(null)}
                className="p-1 text-[#667085] hover:text-[#101828] rounded-md"
                aria-label="Close preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-8 bg-[#f8f9fb] flex items-center justify-center">
              <div className="w-56 p-4 bg-white border border-[#e4e7ec] rounded-2xl shadow-xs flex flex-col gap-3">
                {previewSkill.area && (
                  <span className="self-start text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-blue-50 text-[#356df3]">
                    {previewSkill.area}
                  </span>
                )}
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-xl bg-[#f8f9fb] border border-[#e4e7ec] flex items-center justify-center shrink-0">
                    <SkillIcon logoKey={previewSkill.logo || previewSkill.name} name={previewSkill.name} />
                  </div>
                  <h3 className="text-sm font-bold text-[#101828] tracking-tight truncate">
                    {previewSkill.name}
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add New Skill Section Modal */}
      {isAddSectionModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsAddSectionModalOpen(false)}
        >
          <div
            className="bg-white border border-[#e4e7ec] rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#e4e7ec]">
              <span className="text-xs font-bold font-mono text-[#356df3]">
                Add New Skill Section
              </span>
              <button
                type="button"
                onClick={() => setIsAddSectionModalOpen(false)}
                className="p-1 text-[#667085] hover:text-[#101828] rounded-md cursor-pointer"
                aria-label="Close add section modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateSection} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-bold font-mono text-[#344054] mb-1">
                  Section Name
                </label>
                <input
                  type="text"
                  value={newSectionName}
                  onChange={(e) => setNewSectionName(e.target.value)}
                  placeholder="e.g. AI & Machine Learning, Cloud & DevOps"
                  required
                  autoFocus
                  className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#356df3]/20 focus:border-[#356df3]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold font-mono text-[#344054] mb-1">
                  Display Order (Optional)
                </label>
                <input
                  type="number"
                  min={0}
                  step={1}
                  value={newSectionOrder}
                  onChange={(e) => setNewSectionOrder(e.target.value)}
                  placeholder="Leave empty to place at the end"
                  className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#356df3]/20 focus:border-[#356df3]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#e4e7ec]">
                <button
                  type="button"
                  onClick={() => setIsAddSectionModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-[#344054] border border-[#d0d5dd] rounded-lg hover:bg-[#f8f9fb] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingSection}
                  className="px-4 py-2 text-xs font-semibold bg-[#356df3] text-white rounded-lg hover:bg-[#2754c5] flex items-center gap-1.5 disabled:opacity-50 cursor-pointer active:scale-[0.98]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{isSavingSection ? "Creating..." : "Create Section"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Skill Section Modal */}
      {editingSection && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setEditingSection(null)}
        >
          <div
            className="bg-white border border-[#e4e7ec] rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#e4e7ec]">
              <span className="text-xs font-bold font-mono text-[#356df3]">
                Edit Skill Section
              </span>
              <button
                type="button"
                onClick={() => setEditingSection(null)}
                className="p-1 text-[#667085] hover:text-[#101828] rounded-md cursor-pointer"
                aria-label="Close edit section modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleUpdateSection} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-bold font-mono text-[#344054] mb-1">
                  Section Name
                </label>
                <input
                  type="text"
                  value={editingSection.name}
                  onChange={(e) =>
                    setEditingSection({ ...editingSection, name: e.target.value })
                  }
                  placeholder="e.g. Artificial Intelligence"
                  required
                  autoFocus
                  className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#356df3]/20 focus:border-[#356df3]"
                />
                <p className="text-[11px] text-[#667085] mt-1">
                  Renaming this section automatically keeps all its skills attached.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold font-mono text-[#344054] mb-1">
                  Display Order
                </label>
                <input
                  type="number"
                  min={0}
                  step={1}
                  value={editingSection.orderIndex}
                  onChange={(e) =>
                    setEditingSection({ ...editingSection, orderIndex: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#356df3]/20 focus:border-[#356df3]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#e4e7ec]">
                <button
                  type="button"
                  onClick={() => setEditingSection(null)}
                  className="px-4 py-2 text-xs font-medium text-[#344054] border border-[#d0d5dd] rounded-lg hover:bg-[#f8f9fb] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingEditSection}
                  className="px-4 py-2 text-xs font-semibold bg-[#356df3] text-white rounded-lg hover:bg-[#2754c5] flex items-center gap-1.5 disabled:opacity-50 cursor-pointer active:scale-[0.98]"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>{isSavingEditSection ? "Saving..." : "Save Section"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit About Summary Cell Modal */}
      {editingSummaryCell && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setEditingSummaryCell(null)}
        >
          <div
            className="bg-white border border-[#e4e7ec] rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#e4e7ec]">
              <span className="text-xs font-bold font-mono text-[#356df3]">
                Edit Summary Cell #{editingSummaryCell.index + 1}
              </span>
              <button
                type="button"
                onClick={() => setEditingSummaryCell(null)}
                className="p-1 text-[#667085] hover:text-[#101828] rounded-md cursor-pointer"
                aria-label="Close edit cell modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const updated = [...aboutData.summaryItems];
                updated[editingSummaryCell.index] = {
                  label: editingSummaryCell.label,
                  value: editingSummaryCell.value,
                };
                setAboutData({ ...aboutData, summaryItems: updated });
                setEditingSummaryCell(null);
              }}
              className="p-5 space-y-4"
            >
              <div>
                <label className="block text-xs font-bold font-mono text-[#344054] mb-1">
                  Title
                </label>
                <input
                  type="text"
                  value={editingSummaryCell.label}
                  onChange={(e) =>
                    setEditingSummaryCell({ ...editingSummaryCell, label: e.target.value })
                  }
                  placeholder="e.g. Location"
                  required
                  className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#356df3]/20 focus:border-[#356df3]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold font-mono text-[#344054] mb-1">
                  Value
                </label>
                <input
                  type="text"
                  value={editingSummaryCell.value}
                  onChange={(e) =>
                    setEditingSummaryCell({ ...editingSummaryCell, value: e.target.value })
                  }
                  placeholder="e.g. Mumbai, India"
                  required
                  className="w-full px-3 py-2 text-sm border border-[#d0d5dd] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#356df3]/20 focus:border-[#356df3]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#e4e7ec]">
                <button
                  type="button"
                  onClick={() => setEditingSummaryCell(null)}
                  className="px-4 py-2 text-xs font-medium text-[#344054] border border-[#d0d5dd] rounded-lg hover:bg-[#f8f9fb] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold bg-[#356df3] text-white rounded-lg hover:bg-[#2754c5] flex items-center gap-1.5 cursor-pointer active:scale-[0.98]"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>Save Cell</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Experience Preview Modal */}
      {previewExperience && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreviewExperience(null)}
        >
          <div
            className="bg-white border border-[#e4e7ec] rounded-2xl shadow-xl w-full max-w-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#e4e7ec]">
              <span className="text-xs font-bold font-mono text-[#356df3]">Experience Preview</span>
              <button
                onClick={() => setPreviewExperience(null)}
                className="p-1 text-[#667085] hover:text-[#101828] rounded-md"
                aria-label="Close preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 bg-white">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 pb-4 border-b border-[#f2f4f7]">
                <div>
                  <h3 className="text-xl font-bold text-[#101828] tracking-tight">
                    {previewExperience.role}
                  </h3>
                  <p className="text-sm font-semibold text-[#101828] mt-1">
                    {previewExperience.organization}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-mono font-medium text-[#475467] bg-[#f8f9fb] px-3 py-1.5 rounded-md border border-[#e4e7ec] self-start">
                  <span>{previewExperience.period}</span>
                </div>
              </div>

              {previewExperience.responsibilities && previewExperience.responsibilities.length > 0 && (
                <div className="mt-4">
                  <h4 className="text-xs font-bold text-black mb-3">
                    Key Responsibilities &amp; Deliverables
                  </h4>
                  <ul className="space-y-2">
                    {previewExperience.responsibilities.map((resp: string, rIdx: number) => (
                      <li key={rIdx} className="flex items-start gap-2.5 text-sm text-[#344054] leading-relaxed">
                        <CheckCircle2 className="h-4 w-4 text-[#356df3] shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {previewExperience.technologies && previewExperience.technologies.length > 0 && (
                <div className="mt-5 pt-4 border-t border-[#f2f4f7] flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono text-black mr-1">Technologies:</span>
                  {previewExperience.technologies.map((tech: string) => (
                    <span
                      key={tech}
                      className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-[#f8f9fb] text-[#344054] border border-[#e4e7ec]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Message Detail Modal */}
      {previewMessage && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreviewMessage(null)}
        >
          <div
            className="bg-white border border-[#e4e7ec] rounded-2xl shadow-xl w-full max-w-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#e4e7ec]">
              <span className="text-xs font-bold font-mono text-[#356df3]">Form Submission Details</span>
              <button
                onClick={() => setPreviewMessage(null)}
                className="p-1 text-[#667085] hover:text-[#101828] rounded-md"
                aria-label="Close message preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="pb-3 border-b border-[#f2f4f7]">
                <h3 className="text-lg font-bold text-[#101828]">{previewMessage.subject}</h3>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-xs text-[#475467]">
                  <span className="font-semibold text-[#101828]">{previewMessage.name}</span>
                  <span>·</span>
                  <a href={`mailto:${previewMessage.email}`} className="text-[#356df3] hover:underline">
                    {previewMessage.email}
                  </a>
                  {previewMessage.createdAt && (
                    <>
                      <span>·</span>
                      <span className="font-mono text-[#667085]">
                        {new Date(previewMessage.createdAt).toLocaleString()}
                      </span>
                    </>
                  )}
                </div>
              </div>

              <div>
                <span className="text-[11px] font-mono font-bold text-[#667085] block mb-1.5">
                  Message
                </span>
                <p className="text-sm text-[#344054] whitespace-pre-wrap leading-relaxed bg-[#f8f9fb] p-4 rounded-xl border border-[#e4e7ec]">
                  {previewMessage.message}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

