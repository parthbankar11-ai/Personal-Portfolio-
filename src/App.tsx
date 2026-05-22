import React, { useState, useEffect } from "react";
import { 
  GraduationCap, Award, Brain, Laptop, Flame, MapPin, Mail, Phone, Calendar, Code, 
  ChevronRight, Github, ExternalLink, Sparkles, Settings, Plus, Trash2, Edit2, Check, 
  X, RotateCcw, Save, ShieldAlert, PlusCircle, AlertCircle, Edit, Download, Printer,
  Cloud, Server, Globe, Terminal, ArrowRight, Lock, Unlock, Wifi, WifiOff, CheckCircle, FileJson, UploadCloud, Share2,
  Linkedin, Twitter, Instagram
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Skill, EducationItem } from "./types";
import ImageGallery from "./components/ImageGallery";
import GitHubPortfolio from "./components/GitHubPortfolio";
import AICompanion from "./components/AICompanion";
import CertificateSection from "./components/CertificateSection";
import DeploymentHub from "./components/DeploymentHub";

// Defaults
const DEFAULT_SKILLS: Skill[] = [
  { name: "Vibe Coding & Prototyping", category: "Technical", level: 98, info: "Rapid application design & logic flow control via LLM prompt interfaces" },
  { name: "Generative AI & Prompt Engineering", category: "Technical", level: 92, info: "Designing robust system instructions, fine-tuning, and grounding queries" },
  { name: "C Programming Architecture", category: "Technical", level: 85, info: "Loops, data pointers, structures, memory boundaries, and algorithms" },
  { name: "Communication Skills", category: "Interpersonal", level: 90, info: "Technical writing, group leadership, presentation, and active briefing" },
  { name: "Soft Skills & Team Collaboration", category: "Interpersonal", level: 93, info: "Empathetic listening, agile alignment, adaptation, and team synergy" },
  { name: "Critical Thinking", category: "Cognitive", level: 95, info: "Deconstructing complex system constraints, debugging logic, and auditing safety" },
  { name: "Diagnostic Problem Solving", category: "Cognitive", level: 94, info: "Root-cause diagnostics, refactoring algorithmic complexity, and mathematical synthesis" }
];

const DEFAULT_EDUCATION: EducationItem[] = [
  {
    stage: "BTech in Artificial Intelligence & Data Science (AIDS)",
    institution: "Ashokrao Mane Group of Institutions, Vathar",
    achievement: "First Year (FY) Undergraduate — Active",
    year: "2025 - Present",
    details: [
      "Specializing in machine learning frameworks, predictive analytics, and algorithm synthesis.",
      "Developing micro-applications and automating development cycles via advanced Vibe Coding.",
      "Acquiring strong foundations in higher calculus, computational logic, and procedural C languages."
    ]
  },
  {
    stage: "Higher Secondary Certificate (12th)",
    institution: "State Board of Secondary & Higher Secondary Education",
    achievement: "Score: 65%",
    year: "2023 - 2024",
    details: [
      "Focused on advanced Physics, Chemistry, and higher Mathematics.",
      "Participated in competitive science seminars and computational logic hackathons."
    ]
  },
  {
    stage: "Secondary School Certificate (10th)",
    institution: "State Board of Secondary Education",
    achievement: "Score: 85%",
    year: "2021 - 2022",
    details: [
      "Secured outstanding ranks with mathematical precision (Distinction honors).",
      "Engaged in technical science fairs, state debate trials, and local programming workshops."
    ]
  }
];

const DEFAULT_PROFILE = {
  name: "Parth Dhanaji Bankar",
  college: "Ashokrao Mane Group of Institutions, Vathar",
  degree: "B.Tech in Artificial Intelligence & Data Science (AIDS)",
  tenthPercentage: "85%",
  twelfthPercentage: "65%",
  location: "Vathar, Maharashtra",
  role: "AIDS Undergrad (FY)",
  focusSphere: "Vibe Coding & AI",
  email: "parthbankar11@gmail.com",
  phone: "9527086879",
  linkedin: "https://linkedin.com/in/parthbankar11",
  twitter: "https://twitter.com/parthbankar11",
  instagram: "https://www.instagram.com/parthbankar11?igsh=NTZ4eTR0eWFiZGNp",
  paragraphs: [
    "As an enthusiastic scholar at Ashokrao Mane Group of Institutions, Vathar reading for a B.Tech in Artificial Intelligence & Data Science (AIDS), I have cultivated a deep-seated passion for advanced machine architectures and bleeding-edge software technologies. My academic journey is built on robust fundamentals, achieving an outstanding 85% in my 10th grade and a strong 65% in my 12th grade matriculation.",
    "Beyond algorithmic competence, I possess key leadership qualities and outstanding presentation skills, which enable me to articulate complex technological designs clearly and lead projects collaboratively. Combining modern AI-assisted prompt orchestration (Vibe Coding) with traditional structured programming in C, I aim to solve challenging data puzzles and present beautiful, interactive solutions to the world."
  ]
};

const getInstagramHandle = (url: string) => {
  if (!url) return "parthbankar11";
  try {
    const cleanUrl = url.trim();
    const parts = cleanUrl.split('/');
    let last = parts[parts.length - 1] || "";
    if (last.includes("?")) {
      last = last.split("?")[0];
    }
    if (!last && parts.length > 1) {
      last = parts[parts.length - 2];
      if (last.includes("?")) {
        last = last.split("?")[0];
      }
    }
    return last || "parthbankar11";
  } catch (e) {
    return "parthbankar11";
  }
};

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | "Technical" | "Interpersonal" | "Cognitive">("All");
  const [copiedContact, setCopiedContact] = useState<string | null>(null);
  const [timeString, setTimeString] = useState<string>("");

  // Workshop & Customize nodes
  const [workshopMode, setWorkshopMode] = useState(() => {
    return localStorage.getItem("parth_portfolio_workshop") === "true";
  });

  const [profile, setProfile] = useState(() => {
    const stored = localStorage.getItem("parth_portfolio_profile");
    if (stored) {
      try { return JSON.parse(stored); } catch (e) {}
    }
    return DEFAULT_PROFILE;
  });

  const [education, setEducation] = useState<EducationItem[]>(() => {
    const stored = localStorage.getItem("parth_portfolio_education");
    if (stored) {
      try { return JSON.parse(stored); } catch (e) {}
    }
    return DEFAULT_EDUCATION;
  });

  const [skills, setSkills] = useState<Skill[]>(() => {
    const stored = localStorage.getItem("parth_portfolio_skills");
    if (stored) {
      try { return JSON.parse(stored); } catch (e) {}
    }
    return DEFAULT_SKILLS;
  });

  // Inline details editors toggles
  const [isEditingAbout, setIsEditingAbout] = useState(false);
  const [editName, setEditName] = useState(profile.name);
  const [editCollege, setEditCollege] = useState(profile.college);
  const [editDegree, setEditDegree] = useState(profile.degree);
  const [editTenth, setEditTenth] = useState(profile.tenthPercentage);
  const [editTwelfth, setEditTwelfth] = useState(profile.twelfthPercentage);
  const [editLocation, setEditLocation] = useState(profile.location);
  const [editRole, setEditRole] = useState(profile.role);
  const [editFocusSphere, setEditFocusSphere] = useState(profile.focusSphere);
  const [editEmail, setEditEmail] = useState(profile.email || "parthbankar11@gmail.com");
  const [editPhone, setEditPhone] = useState(profile.phone || "9527086879");
  const [editLinkedin, setEditLinkedin] = useState(profile.linkedin || "https://linkedin.com/in/parthbankar11");
  const [editTwitter, setEditTwitter] = useState(profile.twitter || "https://twitter.com/parthbankar11");
  const [editInstagram, setEditInstagram] = useState(profile.instagram || "https://www.instagram.com/parthbankar11?igsh=NTZ4eTR0eWFiZGNp");
  const [editPara1, setEditPara1] = useState(profile.paragraphs[0]);
  const [editPara2, setEditPara2] = useState(profile.paragraphs[1]);

  // Skill Creator State
  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillCategory, setNewSkillCategory] = useState<"Technical" | "Interpersonal" | "Cognitive">("Technical");
  const [newSkillLevel, setNewSkillLevel] = useState(80);
  const [newSkillInfo, setNewSkillInfo] = useState("");

  // Education Creator State
  const [isCreatingEdu, setIsCreatingEdu] = useState(false);
  const [newEduStage, setNewEduStage] = useState("");
  const [newEduInst, setNewEduInst] = useState("");
  const [newEduAch, setNewEduAch] = useState("");
  const [newEduYear, setNewEduYear] = useState("");
  const [newEduDetailsStr, setNewEduDetailsStr] = useState("");

  const handleSaveAbout = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = {
      name: editName.trim() || profile.name,
      college: editCollege.trim() || profile.college,
      degree: editDegree.trim() || profile.degree,
      tenthPercentage: editTenth.trim() || profile.tenthPercentage,
      twelfthPercentage: editTwelfth.trim() || profile.twelfthPercentage,
      location: editLocation.trim() || profile.location,
      role: editRole.trim() || profile.role,
      focusSphere: editFocusSphere.trim() || profile.focusSphere,
      email: editEmail.trim() || profile.email || "parthbankar11@gmail.com",
      phone: editPhone.trim() || profile.phone || "9527086879",
      linkedin: editLinkedin.trim() || profile.linkedin || "https://linkedin.com/in/parthbankar11",
      twitter: editTwitter.trim() || profile.twitter || "https://twitter.com/parthbankar11",
      instagram: editInstagram.trim() || profile.instagram || "https://www.instagram.com/parthbankar11?igsh=NTZ4eTR0eWFiZGNp",
      paragraphs: [editPara1.trim(), editPara2.trim()]
    };
    setProfile(updated);
    localStorage.setItem("parth_portfolio_profile", JSON.stringify(updated));
    setIsEditingAbout(false);
  };

  const handleResetAbout = () => {
    if (confirm("Reset profile details back to the default state for Parth?")) {
      setProfile(DEFAULT_PROFILE);
      localStorage.removeItem("parth_portfolio_profile");
      setEditName(DEFAULT_PROFILE.name);
      setEditCollege(DEFAULT_PROFILE.college);
      setEditDegree(DEFAULT_PROFILE.degree);
      setEditTenth(DEFAULT_PROFILE.tenthPercentage);
      setEditTwelfth(DEFAULT_PROFILE.twelfthPercentage);
      setEditLocation(DEFAULT_PROFILE.location);
      setEditRole(DEFAULT_PROFILE.role);
      setEditFocusSphere(DEFAULT_PROFILE.focusSphere);
      setEditEmail(DEFAULT_PROFILE.email);
      setEditPhone(DEFAULT_PROFILE.phone);
      setEditLinkedin(DEFAULT_PROFILE.linkedin);
      setEditTwitter(DEFAULT_PROFILE.twitter);
      setEditInstagram(DEFAULT_PROFILE.instagram);
      setEditPara1(DEFAULT_PROFILE.paragraphs[0]);
      setEditPara2(DEFAULT_PROFILE.paragraphs[1]);
      setIsEditingAbout(false);
    }
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;
    const item: Skill = {
      name: newSkillName.trim(),
      category: newSkillCategory,
      level: Number(newSkillLevel),
      info: newSkillInfo.trim() || undefined
    };
    const updated = [...skills, item];
    setSkills(updated);
    localStorage.setItem("parth_portfolio_skills", JSON.stringify(updated));
    setNewSkillName("");
    setNewSkillInfo("");
  };

  const handleDeleteSkill = (name: string) => {
    const updated = skills.filter((s) => s.name !== name);
    setSkills(updated);
    localStorage.setItem("parth_portfolio_skills", JSON.stringify(updated));
  };

  const handleResetSkills = () => {
    if (confirm("Reset the skills matrix back to defaults?")) {
      setSkills(DEFAULT_SKILLS);
      localStorage.removeItem("parth_portfolio_skills");
    }
  };

  const handleAddEducation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEduStage.trim() || !newEduInst.trim()) return;
    const bullets = newEduDetailsStr
      .split("\n")
      .map((b) => b.trim())
      .filter((b) => b.length > 0);
    const item: EducationItem = {
      stage: newEduStage.trim(),
      institution: newEduInst.trim(),
      achievement: newEduAch.trim() || "Completed",
      year: newEduYear.trim() || "2026",
      details: bullets.length > 0 ? bullets : ["Enrolled undergraduate node course study."]
    };
    const updated = [item, ...education];
    setEducation(updated);
    localStorage.setItem("parth_portfolio_education", JSON.stringify(updated));
    setNewEduStage("");
    setNewEduInst("");
    setNewEduAch("");
    setNewEduYear("");
    setNewEduDetailsStr("");
    setIsCreatingEdu(false);
  };

  const handleDeleteEducation = (index: number) => {
    if (confirm("Delete this academic chronicle item?")) {
      const updated = education.filter((_, idx) => idx !== index);
      setEducation(updated);
      localStorage.setItem("parth_portfolio_education", JSON.stringify(updated));
    }
  };

  const handleResetEducation = () => {
    if (confirm("Reset educational items back to default?")) {
      setEducation(DEFAULT_EDUCATION);
      localStorage.removeItem("parth_portfolio_education");
    }
  };

  useEffect(() => {
    localStorage.setItem("parth_portfolio_workshop", String(workshopMode));
  }, [workshopMode]);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format to IST timezone active digital clock
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      };
      setTimeString(now.toLocaleTimeString("en-US", options) + " IST");
    };
    updateTime();
    const intervalId = setInterval(updateTime, 1000);
    return () => clearInterval(intervalId);
  }, []);

  // Dynamic resume state for print rendering
  const [printCertificates, setPrintCertificates] = useState<any[]>([]);
  const [printProjects, setPrintProjects] = useState<any[]>([]);

  useEffect(() => {
    const syncPrintData = () => {
      const storedCerts = localStorage.getItem("parth_portfolio_certificates");
      if (storedCerts) {
        try { setPrintCertificates(JSON.parse(storedCerts)); } catch (e) {}
      } else {
        setPrintCertificates([
          { title: "Generative AI & Oratorical Prompts Mastery", organization: "VibeCode Academy Ltd.", issueDate: "April 2026" },
          { title: "Procedural Memory & Pointer Algorithms", organization: "AMGOI Computational Society", issueDate: "December 2025" }
        ]);
      }
      
      const storedProjs = localStorage.getItem("parth_portfolio_custom_projects");
      if (storedProjs) {
        try { setPrintProjects(JSON.parse(storedProjs)); } catch (e) {}
      } else {
        setPrintProjects([
          { title: "VibeCode AI Orchestrator", tags: ["Vibe Coding"], description: "A conversational developer workbench created to auto-generate fully responsive interfaces using natural language command sequences." },
          { title: "Neural Sentence Synthesizer", tags: ["AI Architectures"], description: "An automated deep learning model optimized to translate complex technical specifications into concise, metrics-grounded presentation notes." },
          { title: "C-Syntax Syntax Interpreter", tags: ["C Programming"], description: "A visual memory-mapping interpreter built to compile baseline C language logic, iteration loops, and nested pointers." },
          { title: "Adaptive Presentation Synthesizer", tags: ["Speech AI"], description: "An AI tool evaluating slide deck layouts and speaker delivery cues to optimize business presentation skills." }
        ]);
      }
    };
    syncPrintData();
    window.addEventListener("beforeprint", syncPrintData);
    return () => window.removeEventListener("beforeprint", syncPrintData);
  }, [workshopMode]);

  const filteredSkills = selectedCategory === "All"
    ? skills
    : skills.filter((s) => s.category === selectedCategory);

  const triggerCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedContact(label);
    setTimeout(() => setCopiedContact(null), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans relative overflow-x-hidden selection:bg-sky-500/30 selection:text-white">
      {/* Space Background Grid lines */}
      <div className="absolute inset-0 cyber-grid opacity-[0.25] pointer-events-none z-0 print:hidden"></div>

      {/* Atmospheric Background Gradients */}
      <div className="absolute inset-0 pointer-events-none opacity-30 z-0 overflow-hidden print:hidden">
        <div className="absolute -top-1/4 -left-1/4 w-[800px] h-[800px] bg-sky-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-1/4 -right-1/4 w-[800px] h-[800px] bg-purple-600/20 rounded-full blur-[120px]"></div>
      </div>

      {/* Interactive Navigation header matching the Immersive design */}
      <nav className="border-b border-sky-500/20 bg-slate-950/80 backdrop-blur-xl sticky top-0 z-40 print:hidden">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4"
          >
            <div className="w-12 h-12 border-2 border-sky-500 rounded-lg flex items-center justify-center bg-sky-500/10 shadow-[0_0_15px_rgba(56,189,248,0.3)]">
              <span className="text-sky-400 font-bold text-xl font-mono">PB</span>
            </div>
            <div>
              <span className="text-sm font-display font-semibold tracking-wide text-white block">
                {profile.name}
              </span>
              <span className="text-[10px] text-sky-400 font-mono block uppercase max-w-[280px] sm:max-w-none truncate" title={profile.college}>
                {profile.role} • {profile.college.split(',')[0]}
              </span>
              <div className="flex items-center gap-2.5 mt-1.5">
                <a
                  href={profile.linkedin || "https://linkedin.com/in/parthbankar11"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-sky-400 transition-colors"
                  title="Visit LinkedIn Profile"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                </a>
                <a
                  href={profile.twitter || "https://twitter.com/parthbankar11"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-sky-400 transition-colors"
                  title="Visit Twitter / X Profile"
                >
                  <Twitter className="w-3.5 h-3.5" />
                </a>
                <a
                  href={profile.instagram || "https://www.instagram.com/parthbankar11?igsh=NTZ4eTR0eWFiZGNp"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-pink-400 transition-colors"
                  title="Visit Instagram Profile"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </a>
                <span className="text-slate-700 font-mono text-[10px]" aria-hidden="true">|</span>
                <a
                  href="https://github.com/parthbankar11"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-purple-400 transition-colors"
                  title="Visit GitHub Portfolio"
                >
                  <Github className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-slate-400"
          >
            <a href="#about" className="hover:text-sky-400 transition-colors uppercase">
              [About]
            </a>
            <a href="#academics" className="hover:text-sky-400 transition-colors uppercase hidden sm:inline">
              [Academics]
            </a>
            <a href="#skills" className="hover:text-sky-400 transition-colors uppercase">
              [Skills]
            </a>
            <a href="#certificates" className="hover:text-sky-400 transition-colors uppercase">
              [Certificates]
            </a>
            <a href="#projects" className="hover:text-sky-400 transition-colors uppercase">
              [Projects]
            </a>
            <a href="#deployment" className="hover:text-emerald-400 transition-colors uppercase text-emerald-400 font-bold">
              [Deploy]
            </a>
          </motion.div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            {/* Download Printable Portfolio Resume */}
            <button
              onClick={() => window.print()}
              className="px-3 py-1.5 rounded-lg border border-sky-400 bg-sky-500/10 text-sky-400 hover:bg-sky-450 hover:bg-sky-500 hover:text-slate-950 font-mono text-[11px] font-bold tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-[0_0_12px_rgba(56,189,248,0.2)]"
              title="Download print-friendly A4 portfolio report (PDF)"
            >
              <Download className="w-3.5 h-3.5" />
              <span>DOWNLOAD PORTFOLIO</span>
            </button>

            {/* Workshop Customizer Trigger */}
            <button
              onClick={() => {
                setWorkshopMode(!workshopMode);
              }}
              className={`px-3 py-1.5 rounded-lg border font-mono text-[11px] font-semibold tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                workshopMode
                  ? "bg-sky-500/10 text-sky-400 border-sky-500/50 shadow-[0_0_12px_rgba(56,189,248,0.25)]"
                  : "bg-slate-900/60 text-slate-400 border-white/10 hover:border-sky-500/30 hover:text-white"
              }`}
            >
              <Settings className={`w-3.5 h-3.5 ${workshopMode ? 'animate-spin' : ''}`} style={{ animationDuration: '6s' }} />
              <span>{workshopMode ? "DISABLE EDITORS" : "EDIT PORTFOLIO"}</span>
            </button>

            <div className="flex items-center gap-6 text-xs border-l border-white/5 pl-5 hidden md:flex">
              <div className="text-right">
                <p className="text-[9px] uppercase text-slate-500 font-bold tracking-tighter">Status</p>
                <p className="text-green-400 font-mono flex items-center gap-1.5 justify-end">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_#4ade80]"></span>
                  ONLINE // READY
                </p>
              </div>
              <div className="text-right">
                <p className="text-[9px] uppercase text-slate-500 font-bold tracking-tighter">Local Time</p>
                <p className="text-slate-300 font-mono">{timeString || "14:28:05 IST"}</p>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Body */}
      <div className="max-w-6xl mx-auto px-6 py-12 space-y-20 relative z-10 print:hidden">
        {/* 1. HERO & PRESENTATION */}
        <section id="about" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Summary Info */}
          <div className="lg:col-span-12 xl:col-span-7 space-y-6">
            
            {workshopMode && (
              <div className="flex flex-col sm:flex-row gap-2 p-3 bg-slate-900/80 border border-dashed border-sky-500/30 rounded-2xl items-center justify-between shadow-[0_0_15px_rgba(56,189,248,0.1)]">
                <div className="flex items-center gap-1.5 text-xs text-sky-400 font-mono">
                  <Flame className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
                  <span>BIOGRAPHY BUILDER ACTIVE</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setIsEditingAbout(!isEditingAbout);
                      // Pre-fill
                      setEditName(profile.name);
                      setEditCollege(profile.college);
                      setEditDegree(profile.degree);
                      setEditTenth(profile.tenthPercentage);
                      setEditTwelfth(profile.twelfthPercentage);
                      setEditLocation(profile.location);
                      setEditRole(profile.role);
                      setEditFocusSphere(profile.focusSphere);
                      setEditEmail(profile.email || "parthbankar11@gmail.com");
                      setEditPhone(profile.phone || "9527086879");
                      setEditLinkedin(profile.linkedin || "https://linkedin.com/in/parthbankar11");
                      setEditTwitter(profile.twitter || "https://twitter.com/parthbankar11");
                      setEditInstagram(profile.instagram || "https://www.instagram.com/parthbankar11?igsh=NTZ4eTR0eWFiZGNp");
                      setEditPara1(profile.paragraphs[0] || "");
                      setEditPara2(profile.paragraphs[1] || "");
                    }}
                    className="px-2.5 py-1 text-[11px] font-mono bg-sky-500/20 text-sky-400 rounded hover:bg-sky-500/30 transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <Edit className="w-3 h-3" />
                    <span>{isEditingAbout ? "CANCEL EDIT" : "CONFIGURE TEXTS"}</span>
                  </button>
                  <button
                    onClick={handleResetAbout}
                    className="px-2 py-1 text-[11px] font-mono bg-red-400/10 text-red-400 rounded hover:bg-red-400/20 transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>RESET DEFAULTS</span>
                  </button>
                </div>
              </div>
            )}

            <AnimatePresence mode="wait">
              {isEditingAbout && workshopMode ? (
                <motion.form
                  key="edit-form"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSaveAbout}
                  className="p-6 bg-slate-900/40 border border-sky-500/30 rounded-2xl space-y-4 font-sans backdrop-blur-xl relative"
                >
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-sky-400 flex items-center gap-2">
                    <span className="w-1.5 h-3 bg-sky-500 inline-block"></span> // BIOGRAPHY NODE EDITOR
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-500 block uppercase">Full Name</label>
                      <input 
                        type="text" 
                        value={editName} 
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500 font-sans"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-500 block uppercase">College / Institution</label>
                      <input 
                        type="text" 
                        value={editCollege} 
                        onChange={(e) => setEditCollege(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500 font-sans"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-slate-500 block uppercase">Degree Major</label>
                    <input 
                      type="text" 
                      value={editDegree} 
                      onChange={(e) => setEditDegree(e.target.value)}
                      className="w-full bg-slate-950 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500 font-sans"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-500 block uppercase">Location</label>
                      <input 
                        type="text" 
                        value={editLocation} 
                        onChange={(e) => setEditLocation(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500 font-sans"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-500 block uppercase">Current Role</label>
                      <input 
                        type="text" 
                        value={editRole} 
                        onChange={(e) => setEditRole(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500 font-sans"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-500 block uppercase">Focus Sphere</label>
                      <input 
                        type="text" 
                        value={editFocusSphere} 
                        onChange={(e) => setEditFocusSphere(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500 font-sans"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-500 block uppercase">10th Marks / Percentage</label>
                      <input 
                        type="text" 
                        value={editTenth} 
                        onChange={(e) => setEditTenth(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500 font-sans"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-500 block uppercase">12th Marks / Percentage</label>
                      <input 
                        type="text" 
                        value={editTwelfth} 
                        onChange={(e) => setEditTwelfth(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500 font-sans"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-500 block uppercase">Email Address</label>
                      <input 
                        type="email" 
                        value={editEmail} 
                        onChange={(e) => setEditEmail(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500 font-sans"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-500 block uppercase">Phone Number</label>
                      <input 
                        type="text" 
                        value={editPhone} 
                        onChange={(e) => setEditPhone(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500 font-sans"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-500 block uppercase">LinkedIn Profile URL</label>
                      <input 
                        type="url" 
                        value={editLinkedin} 
                        onChange={(e) => setEditLinkedin(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500 font-sans"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-500 block uppercase">Twitter / X Profile URL</label>
                      <input 
                        type="url" 
                        value={editTwitter} 
                        onChange={(e) => setEditTwitter(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500 font-sans"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-500 block uppercase">Instagram Profile URL</label>
                      <input 
                        type="url" 
                        value={editInstagram} 
                        onChange={(e) => setEditInstagram(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500 font-sans"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-slate-500 block uppercase">Biography Paragraph 1</label>
                    <textarea 
                      value={editPara1} 
                      onChange={(e) => setEditPara1(e.target.value)}
                      rows={3}
                      className="w-full bg-slate-950 border border-white/10 rounded p-2.5 text-xs text-white focus:outline-none focus:border-sky-500 resize-none font-sans leading-relaxed"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-slate-500 block uppercase">Biography Paragraph 2</label>
                    <textarea 
                      value={editPara2} 
                      onChange={(e) => setEditPara2(e.target.value)}
                      rows={3}
                      className="w-full bg-slate-950 border border-white/10 rounded p-2.5 text-xs text-white focus:outline-none focus:border-sky-500 resize-none font-sans leading-relaxed"
                    />
                  </div>

                  <div className="flex gap-2 pt-2 justify-end">
                    <button
                      type="submit"
                      className="px-4 py-2 text-xs font-semibold bg-sky-500 hover:bg-sky-400 text-slate-950 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>SAVE BIOGRAPHY CHANGELOG</span>
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="view-about"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 bg-sky-500/10 border border-sky-500/30 rounded-full px-3.5 py-1.5 text-xs text-sky-400 font-mono">
                      <Flame className="w-3.5 h-3.5 animate-pulse" />
                      <span>CYBERNETIC CODESPACE ENGAGED</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-white leading-tight">
                      {profile.name.split(" ").slice(0, 2).join(" ")}{" "}
                      <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                        {profile.name.split(" ").slice(2).join(" ") || "Bankar"}
                      </span>
                    </h1>

                    <p className="text-lg text-slate-300 font-sans leading-relaxed">
                      A highly driven freshman engineering student reading for a <strong className="text-white font-medium">{profile.degree}</strong> at {profile.college}.
                    </p>
                  </div>

                  {/* Micro details row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs bg-slate-900/50 border border-white/5 rounded-2xl p-5 backdrop-blur-xl relative overflow-hidden glow-card">
                    <div className="absolute top-0 right-0 p-2">
                      <div className="w-2 h-2 rounded-full bg-sky-500 shadow-[0_0_8px_#38bdf8]"></div>
                    </div>
                    <div className="space-y-1">
                      <span className="text-slate-500 block">LOCATION</span>
                      <span className="text-slate-200 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-sky-400" />
                        {profile.location}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <span className="text-slate-500 block">CURRENT ROLE</span>
                      <span className="text-slate-200 flex items-center gap-1 font-sans">
                        <Laptop className="w-3.5 h-3.5 text-indigo-400" />
                        {profile.role}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <span className="text-slate-500 block">PRIMARY EMAIL</span>
                      <button
                        onClick={() => triggerCopy(profile.email || "parthbankar11@gmail.com", "email")}
                        className="text-slate-200 flex items-center gap-1 hover:text-sky-400 transition-colors cursor-pointer text-left focus:outline-none"
                        title="Click to copy email address"
                      >
                        <Mail className="w-3.5 h-3.5 text-purple-400" />
                        <span className="truncate max-w-[190px]">{copiedContact === "email" ? "COPIED!" : (profile.email || "parthbankar11@gmail.com")}</span>
                      </button>
                    </div>
                    <div className="space-y-1">
                      <span className="text-slate-500 block">TELEPHONE</span>
                      <button
                        onClick={() => triggerCopy(profile.phone || "9527086879", "phone")}
                        className="text-slate-200 flex items-center gap-1 hover:text-emerald-400 transition-colors cursor-pointer text-left focus:outline-none"
                        title="Click to copy contact number"
                      >
                        <Phone className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{copiedContact === "phone" ? "COPIED!" : (profile.phone || "9527086879")}</span>
                      </button>
                    </div>
                  </div>

                  {/* Core Bio Description */}
                  <div className="p-6 bg-slate-900/40 border border-white/5 rounded-2xl space-y-4 font-sans backdrop-blur-xl relative overflow-hidden glow-card">
                    <div className="absolute top-0 right-0 p-2">
                      <div className="w-2 h-2 rounded-full bg-sky-500 shadow-[0_0_8px_#38bdf8]"></div>
                    </div>
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-sky-400 flex items-center gap-2">
                      <span className="w-1 h-3 bg-sky-500 inline-block"></span> // ABOUT ME & MISSION
                    </h3>
                    <div className="text-sm text-slate-300 space-y-4 leading-relaxed font-sans">
                      <p>{profile.paragraphs[0]}</p>
                      <p>{profile.paragraphs[1]}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Visual Stage (Interactive headshot avatar / Carousel Gallery) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="lg:col-span-12 xl:col-span-5"
          >
            <ImageGallery />
          </motion.div>
        </section>


        {/* 2. ACADEMIC HIGHLIGHTS (10th: 85%, 12th: 65%, AIDS Btech) */}
        <section id="academics" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-slate-900/50 border border-white/5 rounded-lg text-sky-400">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-display font-semibold text-white tracking-tight">
                  Academic Chronicle
                </h2>
                <p className="text-xs text-slate-400 font-sans">
                  Academic qualifications, training timeline, and institutional accomplishments
                </p>
              </div>
            </div>

            {workshopMode && (
              <button
                onClick={handleResetEducation}
                className="px-2.5 py-1 text-[11px] font-mono bg-red-400/10 text-red-400 rounded hover:bg-red-400/20 border border-red-500/20 hover:border-red-500/40 transition-colors flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
              >
                <RotateCcw className="w-3 h-3" />
                <span>RESET ACADEMICS DEFAULT</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {workshopMode && (
              <div className="p-1 bg-slate-950/20 border border-white/5 rounded-2xl flex flex-col justify-center">
                {isCreatingEdu ? (
                  <form onSubmit={handleAddEducation} className="p-5 bg-slate-900/40 border border-sky-400/20 rounded-2xl space-y-3.5">
                    <h4 className="text-[11px] font-mono font-bold uppercase text-sky-400 flex items-center gap-1">
                      <PlusCircle className="w-3.5 h-3.5 text-sky-400" />
                      <span>INSERT MILESTONE</span>
                    </h4>
                    
                    <div className="space-y-2">
                      <input 
                        type="text" 
                        placeholder="Stage/Degree (e.g. HSC)" 
                        required
                        value={newEduStage} 
                        onChange={(e) => setNewEduStage(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500 font-sans"
                      />
                      <input 
                        type="text" 
                        placeholder="Institution Board/School" 
                        required
                        value={newEduInst} 
                        onChange={(e) => setNewEduInst(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500 font-sans"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input 
                          type="text" 
                          placeholder="Grade Score" 
                          value={newEduAch} 
                          onChange={(e) => setNewEduAch(e.target.value)}
                          className="bg-slate-950 border border-white/10 rounded px-2 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500 font-sans"
                        />
                        <input 
                          type="text" 
                          placeholder="Year/Span" 
                          value={newEduYear} 
                          onChange={(e) => setNewEduYear(e.target.value)}
                          className="bg-slate-950 border border-white/10 rounded px-2 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500 font-sans"
                        />
                      </div>
                      <textarea 
                        placeholder="Bullets description details (one per line)" 
                        value={newEduDetailsStr} 
                        onChange={(e) => setNewEduDetailsStr(e.target.value)}
                        rows={3}
                        className="w-full bg-slate-950 border border-white/10 rounded p-2 text-xs text-white focus:outline-none focus:border-sky-500 resize-none font-sans"
                      />
                    </div>

                    <div className="flex gap-1.5 justify-end">
                      <button 
                        type="button" 
                        onClick={() => setIsCreatingEdu(false)}
                        className="px-2 py-1 bg-slate-800 text-slate-400 rounded text-[10px] uppercase font-mono cursor-pointer hover:bg-slate-700 hover:text-white transition-all"
                      >
                        [Cancel]
                      </button>
                      <button 
                        type="submit" 
                        className="px-3 py-1 bg-sky-500 text-slate-950 rounded text-[10px] uppercase font-mono font-bold cursor-pointer hover:bg-sky-400 transition-all"
                      >
                        [Save Node]
                      </button>
                    </div>
                  </form>
                ) : (
                  <button 
                    onClick={() => setIsCreatingEdu(true)}
                    className="w-full h-full border border-dashed border-sky-400/20 hover:border-sky-400/40 p-8 rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer bg-slate-900/10 group transition-all shrink-0 min-h-[220px]"
                  >
                    <Plus className="w-5 h-5 text-sky-400 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-mono text-slate-400 group-hover:text-white uppercase tracking-wider">[Add Academic Card]</span>
                  </button>
                )}
              </div>
            )}

            {education.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -4 }}
                className="p-6 bg-slate-900/50 border border-white/5 rounded-2xl relative overflow-hidden flex flex-col justify-between transition-all duration-300 glow-card backdrop-blur-xl"
              >
                {workshopMode && (
                  <button
                    onClick={() => handleDeleteEducation(index)}
                    className="absolute top-2 right-2 p-1 bg-red-500/10 hover:bg-red-500/30 text-red-400 hover:text-red-300 rounded border border-red-500/25 transition-all cursor-pointer z-15"
                    title="Delete Chronicle Node"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}

                <div className="absolute top-0 right-0 p-3">
                  <div className="w-2 h-2 rounded-full bg-sky-500 shadow-[0_0_8px_#38bdf8]"></div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between pr-4">
                    <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1.5">
                      <Calendar className="w-3 h-3 text-sky-400" />
                      {item.year}
                    </span>
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border max-w-[120px] truncate ${
                      index === 0
                        ? "bg-sky-500/10 text-sky-400 border-sky-500/30"
                        : index === 1
                        ? "bg-purple-500/10 text-purple-400 border-purple-500/30"
                        : "bg-slate-800 text-slate-300 border-white/5"
                    }`}>
                      {index === 0 ? "Academic Focus" : "Matriculation"}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-display font-semibold text-white leading-snug">
                      {item.stage}
                    </h3>
                    <p className="text-xs text-sky-400 font-sans mt-0.5">{item.institution}</p>
                    <div className="mt-2 flex gap-2">
                      <span className="text-[10px] bg-slate-900 border border-white/5 text-slate-300 font-semibold font-mono px-2.5 py-0.5 rounded">
                        {item.achievement}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2 text-xs text-slate-300 font-sans border-t border-white/5 pt-3">
                    {item.details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex gap-2 leading-relaxed">
                        <ChevronRight className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </section>


        {/* 3. SKILLS MATRIX BOARD (Vibe coding, AI, C Programming, soft skills, communication, problem solving, etc.) */}
        <section id="skills" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-slate-900/50 border border-white/5 rounded-lg text-sky-400">
                <Brain className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-display font-semibold text-white tracking-tight">
                  Skills Matrix
                </h2>
                <p className="text-xs text-slate-400 font-sans">
                  Comprehensive performance evaluations mapping Parth's technical and interpersonal assets
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {workshopMode && (
                <button
                  onClick={handleResetSkills}
                  className="px-2.5 py-1 text-[11px] font-mono bg-red-400/10 text-red-400 rounded hover:bg-red-400/20 border border-red-500/20 hover:border-red-500/40 transition-colors flex items-center gap-1.5 cursor-pointer mr-2"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>RESET SKILLS</span>
                </button>
              )}

              {/* Filtering toggles */}
              <div className="flex gap-1 bg-slate-900/50 border border-white/5 p-1 rounded-xl text-xs font-mono">
                {(["All", "Technical", "Interpersonal", "Cognitive"] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer text-[10px] sm:text-xs ${
                      selectedCategory === cat
                        ? "bg-sky-500/20 text-sky-400 font-bold border border-sky-400/30"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {cat.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Matrix sliders grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-900/50 border border-white/5 rounded-2xl p-6 glow-card backdrop-blur-xl relative">
            <div className="absolute top-0 right-0 p-3">
              <div className="w-2 h-2 rounded-full bg-sky-500 shadow-[0_0_8px_#38bdf8]"></div>
            </div>

            {workshopMode && (
              <form onSubmit={handleAddSkill} className="p-4 bg-slate-950/50 border border-sky-500/20 rounded-xl space-y-3 md:col-span-2">
                <h4 className="text-[11px] font-mono font-bold uppercase text-sky-400 flex items-center gap-1.5 border-b border-white/5 pb-2">
                  <PlusCircle className="w-3.5 h-3.5 text-sky-400" />
                  <span>PROVISION NEW SKILL NODE</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
                  <div className="space-y-1 sm:col-span-1">
                    <label className="text-[9px] font-mono text-slate-500 uppercase block">Skill Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. C Programming" 
                      required
                      value={newSkillName}
                      onChange={(e) => setNewSkillName(e.target.value)}
                      className="w-full bg-slate-900 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500 font-sans"
                    />
                  </div>

                  <div className="space-y-1 sm:col-span-1">
                    <label className="text-[9px] font-mono text-slate-500 uppercase block">Category</label>
                    <select
                      value={newSkillCategory}
                      onChange={(e) => setNewSkillCategory(e.target.value as any)}
                      className="w-full bg-slate-900 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500 font-mono"
                    >
                      <option value="Technical">TECHNICAL</option>
                      <option value="Interpersonal">INTERPERSONAL</option>
                      <option value="Cognitive">COGNITIVE</option>
                    </select>
                  </div>

                  <div className="space-y-1 sm:col-span-1">
                    <label className="text-[9px] font-mono text-slate-500 uppercase block">Skill Level ({newSkillLevel}%)</label>
                    <input 
                      type="range"
                      min="50"
                      max="100"
                      value={newSkillLevel}
                      onChange={(e) => setNewSkillLevel(Number(e.target.value))}
                      className="w-full accent-sky-400"
                    />
                  </div>

                  <div className="sm:col-span-1">
                    <button
                      type="submit"
                      className="w-full py-1.5 bg-sky-500 text-slate-950 font-mono font-bold text-[10px] rounded hover:bg-sky-400 transition-all uppercase cursor-pointer"
                    >
                      [Add Skill Node]
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-slate-500 uppercase block">Brief application details / projects where used</label>
                  <input 
                    type="text"
                    placeholder="e.g. Built automated shell loaders, handled data structures."
                    value={newSkillInfo}
                    onChange={(e) => setNewSkillInfo(e.target.value)}
                    className="w-full bg-slate-900 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500 font-sans"
                  />
                </div>
              </form>
            )}

            {filteredSkills.map((skill, idx) => (
              <div key={idx} className="space-y-2 relative group p-1.5 rounded-lg hover:bg-slate-900/20 transition-all">
                {workshopMode && (
                  <button
                    onClick={() => handleDeleteSkill(skill.name)}
                    className="absolute -top-1 -right-1 p-1 bg-red-500/10 hover:bg-red-500/30 text-red-400 rounded transition-all cursor-pointer opacity-0 group-hover:opacity-100"
                    title="Delete Skill"
                  >
                    <Trash2 className="w-2.5 h-2.5" />
                  </button>
                )}

                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 block uppercase tracking-wider">
                      {skill.category} / Module
                    </span>
                    <span className="text-xs font-display font-medium text-white tracking-wide">
                      {skill.name}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-sky-400 font-semibold bg-sky-500/10 border border-sky-500/30 rounded px-1.5 py-0.5">
                    {skill.level}%
                  </span>
                </div>

                {/* Progress track */}
                <div className="h-1.5 w-full bg-slate-950 border border-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-sky-400 via-indigo-600 to-purple-600 rounded-full"
                  />
                </div>

                {skill.info && (
                  <p className="text-[11px] text-slate-400 font-sans leading-relaxed pl-1.5 border-l border-sky-500/30">
                    {skill.info}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>


        {/* 4. CERTIFICATES & CREDENTIALS ZONE */}
        <section id="certificates">
          <CertificateSection />
        </section>

        {/* 5. GITHUB PORTFOLIO DASHBOARD */}
        <section id="projects">
          <GitHubPortfolio workshopMode={workshopMode} />
        </section>

        {/* 6. CLOUD DEPLOYMENT HUB */}
        <section id="deployment">
          <DeploymentHub workshopMode={workshopMode} />
        </section>


        {/* FOOTER & TELEMETRY */}
        <footer className="border-t border-white/5 pt-10 text-center space-y-6 animate-fade-in">
          <div className="flex flex-wrap justify-center gap-4 text-xs text-slate-400 font-mono">
            <button
              onClick={() => triggerCopy(profile.email || "parthbankar11@gmail.com", "email")}
              className="hover:text-sky-400 hover:border-sky-500/30 transition-all flex items-center gap-1.5 cursor-pointer bg-slate-900/40 px-3.5 py-1.5 rounded-xl border border-white/5 hover:bg-slate-900"
              title="Copy Gmail Address"
            >
              <Mail className="w-3.5 h-3.5 text-sky-400" />
              <span>{copiedContact === "email" ? "COPIED!" : (profile.email || "parthbankar11@gmail.com")}</span>
            </button>
            <button
              onClick={() => triggerCopy(profile.phone || "9527086879", "phone")}
              className="hover:text-emerald-400 hover:border-emerald-500/30 transition-all flex items-center gap-1.5 cursor-pointer bg-slate-900/40 px-3.5 py-1.5 rounded-xl border border-white/5 hover:bg-slate-900"
              title="Copy Contact Number"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>{copiedContact === "phone" ? "COPIED!" : (profile.phone || "9527086879")}</span>
            </button>
            <a
              href={profile.linkedin || "https://linkedin.com/in/parthbankar11"}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-500 hover:border-sky-500/30 transition-all flex items-center gap-1.5 bg-slate-900/40 px-3.5 py-1.5 rounded-xl border border-white/5 hover:bg-slate-900"
              title="Visit LinkedIn Profile"
            >
              <Linkedin className="w-3.5 h-3.5 text-sky-500" />
              <span>LinkedIn</span>
            </a>
            <a
              href={profile.twitter || "https://twitter.com/parthbankar11"}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-400 hover:border-sky-450/30 transition-all flex items-center gap-1.5 bg-slate-900/40 px-3.5 py-1.5 rounded-xl border border-white/5 hover:bg-slate-900"
              title="Visit Twitter / X Profile"
            >
              <Twitter className="w-3.5 h-3.5 text-sky-400" />
              <span>Twitter</span>
            </a>
            <a
              href={profile.instagram || "https://www.instagram.com/parthbankar11?igsh=NTZ4eTR0eWFiZGNp"}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-500 hover:border-pink-500/30 transition-all flex items-center gap-1.5 bg-slate-900/40 px-3.5 py-1.5 rounded-xl border border-white/5 hover:bg-slate-900"
              title="Visit Instagram Profile"
            >
              <Instagram className="w-3.5 h-3.5 text-pink-500" />
              <span>{getInstagramHandle(profile.instagram || "https://www.instagram.com/parthbankar11?igsh=NTZ4eTR0eWFiZGNp")}</span>
            </a>
            <a
              href="https://github.com/parthbankar11"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400 hover:border-purple-500/30 transition-all flex items-center gap-1.5 bg-slate-900/40 px-3.5 py-1.5 rounded-xl border border-white/5 hover:bg-slate-900"
              title="Visit GitHub Portfolio"
            >
              <Github className="w-3.5 h-3.5 text-purple-400" />
              <span>github.com/parthbankar11</span>
            </a>
          </div>

          <div className="text-[10px] text-slate-500 font-mono space-y-1">
            <p>© 2026 Parth Dhanaji Bankar. All rights reserved.</p>
            <p className="text-slate-600">Ashokrao Mane Group of Institutions — First-Year AIDS Engineering node</p>
          </div>
        </footer>

      </div>

      {/* 6. DYNAMIC HIGH-CONTRAST PROFESSIONAL RESUME FOR PRINT / PDF */}
      <div className="hidden print:block bg-white text-slate-900 min-h-screen p-10 font-sans antialiased text-xs leading-relaxed max-w-[800px] mx-auto select-all">
        {/* CV Header */}
        <div className="text-center space-y-2 border-b-2 border-slate-900 pb-5 mb-6">
          <h1 className="text-3xl font-bold tracking-tight font-display text-slate-900 uppercase">
            {profile.name}
          </h1>
          <p className="text-sm font-semibold tracking-wider text-slate-700 font-sans uppercase">
            {profile.role} • {profile.degree}
          </p>
          <div className="flex justify-center items-center gap-x-4 gap-y-1 text-[11px] text-slate-600 font-mono flex-wrap">
            <span className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-slate-500" />
              <span>{profile.email || "parthbankar11@gmail.com"}</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-slate-500" />
              <span>{profile.phone || "9527086879"}</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-slate-500" />
              <span>{profile.location}</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Linkedin className="w-3.5 h-3.5 text-slate-500" />
              <span>linkedin.com/in/parthbankar11</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Twitter className="w-3.5 h-3.5 text-slate-500" />
              <span>twitter.com/parthbankar11</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Instagram className="w-3.5 h-3.5 text-slate-500" />
              <span>@{getInstagramHandle(profile.instagram || "https://www.instagram.com/parthbankar11?igsh=NTZ4eTR0eWFiZGNp")}</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Github className="w-3.5 h-3.5 text-slate-500" />
              <span>github.com/parthbankar11</span>
            </span>
          </div>
        </div>

        {/* CV Sections Body */}
        <div className="space-y-6">
          
          {/* Executive Summary */}
          <div className="space-y-2">
            <h3 className="text-[11px] font-mono font-bold tracking-widest text-slate-900 uppercase border-b border-slate-300 pb-1 flex items-center gap-1.5">
              <span>// EXECUTIVE PROFESSIONAL SUMMARY</span>
            </h3>
            <div className="space-y-2 text-slate-800 text-[11.5px] leading-relaxed text-justify">
              <p>{profile.paragraphs[0]}</p>
              <p>{profile.paragraphs[1]}</p>
            </div>
          </div>

          {/* Academic Excellence */}
          <div className="space-y-4">
            <h3 className="text-[11px] font-mono font-bold tracking-widest text-slate-900 uppercase border-b border-slate-300 pb-1 flex items-center gap-1.5">
              <span>// ACADEMIC CHRONICLE & EDUCATION</span>
            </h3>
            <div className="space-y-4">
              {education.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between items-baseline font-semibold text-slate-900 text-xs">
                    <span>{item.stage}</span>
                    <span className="font-mono text-[11px] text-slate-600 font-medium">{item.year}</span>
                  </div>
                  <div className="flex justify-between items-baseline text-slate-700 text-[11px] italic">
                    <span>{item.institution}</span>
                    <span className="font-semibold text-slate-800">{item.achievement}</span>
                  </div>
                  <ul className="list-disc list-inside pl-1 text-slate-600 space-y-0.5 text-[11px]">
                    {item.details.map((bullet, bidx) => (
                      <li key={bidx} className="leading-snug">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Matrix */}
          <div className="space-y-3">
            <h3 className="text-[11px] font-mono font-bold tracking-widest text-slate-900 uppercase border-b border-slate-300 pb-1 flex items-center gap-1.5">
              <span>// TECHNICAL, INTERPERSONAL & COGNITIVE SKILLS MATRIX</span>
            </h3>
            <div className="grid grid-cols-3 gap-6">
              {/* Technical Column */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono font-bold text-slate-900 uppercase tracking-wider block border-b border-slate-100 pb-0.5">
                  [Technical Sphere]
                </span>
                <ul className="space-y-2 text-[11px]">
                  {skills.filter(s => s.category === "Technical").map((skill, idx) => (
                    <li key={idx} className="space-y-0.5">
                      <div className="flex justify-between items-center text-slate-900 font-medium">
                        <span>{skill.name}</span>
                        <span className="font-mono text-[10px] text-slate-500 shrink-0">{skill.level}%</span>
                      </div>
                      {skill.info && <p className="text-[9.5px] text-slate-500 leading-snug">{skill.info}</p>}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interpersonal Column */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono font-bold text-slate-900 uppercase tracking-wider block border-b border-slate-100 pb-0.5">
                  [Interpersonal Jointures]
                </span>
                <ul className="space-y-2 text-[11px]">
                  {skills.filter(s => s.category === "Interpersonal").map((skill, idx) => (
                    <li key={idx} className="space-y-0.5">
                      <div className="flex justify-between items-center text-slate-900 font-medium">
                        <span>{skill.name}</span>
                        <span className="font-mono text-[10px] text-slate-500 shrink-0">{skill.level}%</span>
                      </div>
                      {skill.info && <p className="text-[9.5px] text-slate-500 leading-snug">{skill.info}</p>}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Cognitive Column */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono font-bold text-slate-900 uppercase tracking-wider block border-b border-slate-100 pb-0.5">
                  [Cognitive Modality]
                </span>
                <ul className="space-y-2 text-[11px]">
                  {skills.filter(s => s.category === "Cognitive").map((skill, idx) => (
                    <li key={idx} className="space-y-0.5">
                      <div className="flex justify-between items-center text-slate-900 font-medium">
                        <span>{skill.name}</span>
                        <span className="font-mono text-[10px] text-slate-500 shrink-0">{skill.level}%</span>
                      </div>
                      {skill.info && <p className="text-[9.5px] text-slate-500 leading-snug">{skill.info}</p>}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Projects Column */}
          <div className="space-y-3">
            <h3 className="text-[11px] font-mono font-bold tracking-widest text-slate-900 uppercase border-b border-slate-300 pb-1 flex items-center gap-1.5">
              <span>// ACCOMPLISHED PROJECTS & CODE RESERVOIRS</span>
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {printProjects.slice(0, 4).map((project, idx) => (
                <div key={idx} className="p-2.5 border border-slate-200 rounded-lg space-y-1">
                  <div className="flex justify-between items-center font-semibold text-slate-900 text-xs">
                    <span className="font-medium text-slate-900">{project.title}</span>
                    <span className="text-[9px] font-mono px-1.5 bg-slate-100 border border-slate-200 text-slate-600 rounded">
                      {project.tags?.[0] || "Code Hub"}
                    </span>
                  </div>
                  <p className="text-[10.5px] text-slate-600 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications listing */}
          {printCertificates.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-[11px] font-mono font-bold tracking-widest text-slate-900 uppercase border-b border-slate-300 pb-1 flex items-center gap-1.5">
                <span>// PROFESSIONAL DEPLOYMENTS & CREDENTIALS</span>
              </h3>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-slate-800 text-[11px]">
                {printCertificates.map((cert, idx) => (
                  <div key={idx} className="flex justify-between items-baseline border-b border-slate-100 pb-0.5">
                    <span>
                      <strong className="text-slate-900 font-semibold">{cert.title}</strong>
                      <span className="text-slate-500"> — {cert.organization}</span>
                    </span>
                    <span className="font-mono text-[9.5px] text-slate-500 shrink-0 pl-2">{cert.issueDate}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Resume Footer */}
        <div className="mt-8 pt-4 border-t border-slate-300 text-center text-[10px] text-slate-500 font-mono">
          <p>This document is generated dynamically from Parth Dhanaji Bankar's Live Portfolio System Node on {new Date().toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' })}.</p>
        </div>
      </div>

      {/* Floating Interactive Gemini Chat Assistant */}
      <AICompanion />
    </div>
  );
}

