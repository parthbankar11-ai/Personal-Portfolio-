import React, { useState, useEffect } from "react";
import { Project } from "../types";
import { GitBranch, Star, Activity, Search, ExternalLink, RefreshCw, Github, Trash2, PlusCircle, RotateCcw, Plus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const DEFAULT_CURATED_PROJECTS: Project[] = [
  {
    id: "vibecode-orchestrator",
    title: "VibeCode AI Orchestrator",
    description: "A conversational developer workbench created to auto-generate fully responsive interfaces using natural language command sequences. It streamlines front-end design iterations by converting abstract ideas into production-ready React modules.",
    tags: ["Vibe Coding", "React", "Gemini AI", "Tailwind CSS"],
    stars: 18,
    forks: 5,
    isLocal: true,
    link: "https://github.com/parthbankar11-ai/vibecode-orchestrator"
  },
  {
    id: "neural-sentence-synthesizer",
    title: "Neural Sentence Synthesizer",
    description: "An automated deep learning model optimized to translate complex technical specifications into concise, metrics-grounded presentation notes. This empowers technical leaders to command focus and coordinate product development blueprints effortlessly.",
    tags: ["AI Architectures", "NLP", "TypeScript", "Node.js"],
    stars: 12,
    forks: 2,
    isLocal: true,
    link: "https://github.com/parthbankar11-ai/sentence-synthesizer"
  },
  {
    id: "c-syntax-interpreter",
    title: "C-Syntax Syntax Interpreter",
    description: "A visual memory-mapping interpreter built to compile baseline C language logic, iteration loops, and nested pointers. It provides recursive graphs of register allocations to ease fundamental algorithmic diagnostics.",
    tags: ["C Programming", "Algorithms", "D3.js", "Data Structures"],
    stars: 21,
    forks: 6,
    isLocal: true,
    link: "https://github.com/parthbankar11-ai/c-syntax-interpreter"
  },
  {
    id: "presentation-synthesizer",
    title: "Adaptive Presentation Synthesizer",
    description: "An AI tool evaluating slide deck layouts and speaker delivery cues to optimize business presentation skills. It integrates audio feedback models to build outstanding corporate persuasion and technical speaking capabilities.",
    tags: ["Speech AI", "Leadership Sync", "React Flow", "Presentation"],
    stars: 14,
    forks: 3,
    isLocal: true,
    link: "https://github.com/parthbankar11-ai/presentation-synthesizer"
  }
];

interface GitHubPortfolioProps {
  workshopMode?: boolean;
}

export default function GitHubPortfolio({ workshopMode = false }: GitHubPortfolioProps) {
  const [username, setUsername] = useState("parthbankar11-ai");
  const [searchInput, setSearchInput] = useState("parthbankar11-ai");
  const [repos, setRepos] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);

  // Custom project backups persistent
  const [customProjects, setCustomProjects] = useState<Project[]>(() => {
    const stored = localStorage.getItem("parth_portfolio_custom_projects");
    if (stored) {
      try { return JSON.parse(stored); } catch (e) {}
    }
    return DEFAULT_CURATED_PROJECTS;
  });

  // Adding state
  const [isCreatingProj, setIsCreatingProj] = useState(false);
  const [newProjTitle, setNewProjTitle] = useState("");
  const [newProjDesc, setNewProjDesc] = useState("");
  const [newProjTag, setNewProjTag] = useState("AI Module");
  const [newProjLink, setNewProjLink] = useState("");

  const fetchUserRepos = async (user: string) => {
    setIsLoading(true);
    setErrorStatus(null);
    try {
      const response = await fetch(`https://api.github.com/users/${user}/repos?sort=updated&per_page=6`);
      if (!response.ok) {
        throw new Error(`Status ${response.status}: Failed to reach API`);
      }
      const data = await response.json();
      if (Array.isArray(data)) {
        const parsed: Project[] = data.map((r: any) => ({
          id: String(r.id),
          title: r.name,
          description: r.description || "No description provided for this repository.",
          tags: [r.language || "TypeScript", "Repository"],
          link: r.html_url,
          stars: r.stargazers_count,
          forks: r.forks_count,
          isLocal: false
        }));
        setRepos(parsed);
      } else {
        throw new Error("Invalid format returned");
      }
    } catch (e: any) {
      console.warn("GitHub rate-limit, falling back:", e.message);
      setErrorStatus("GitHub Limits Exceeded. Loaded Reserve Store");
      setRepos(customProjects);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (username === "parthbankar11-ai") {
      setRepos(customProjects);
      setErrorStatus(null);
    } else {
      fetchUserRepos(username);
    }
  }, [username, customProjects]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setUsername(searchInput.trim());
    }
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjTitle.trim()) return;

    const proj: Project = {
      id: "proj-" + Date.now(),
      title: newProjTitle.trim(),
      description: newProjDesc.trim() || "Dynamic portfolio deployment project node.",
      tags: [newProjTag.trim() || "Vibe Coding"],
      stars: Math.floor(Math.random() * 20) + 10,
      forks: Math.floor(Math.random() * 5) + 1,
      isLocal: true,
      link: newProjLink.trim() || "https://github.com/parthbankar11-ai"
    };

    const updated = [proj, ...customProjects];
    setCustomProjects(updated);
    localStorage.setItem("parth_portfolio_custom_projects", JSON.stringify(updated));

    // Clear inputs
    setNewProjTitle("");
    setNewProjDesc("");
    setNewProjTag("AI Module");
    setNewProjLink("");
    setIsCreatingProj(false);
  };

  const handleDeleteProject = (id: string) => {
    if (confirm("Delete this portfolio project repository node?")) {
      const updated = customProjects.filter((p) => p.id !== id);
      setCustomProjects(updated);
      localStorage.setItem("parth_portfolio_custom_projects", JSON.stringify(updated));
    }
  };

  const handleResetCurated = () => {
    if (confirm("Reset current project reservoirs to original default presets?")) {
      setCustomProjects(DEFAULT_CURATED_PROJECTS);
      localStorage.removeItem("parth_portfolio_custom_projects");
    }
  };

  return (
    <div id="github-node" className="p-6 bg-slate-900/50 border border-white/5 rounded-2xl glow-card backdrop-blur-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-3">
        <div className="w-2 h-2 rounded-full bg-sky-500 shadow-[0_0_8px_#38bdf8]"></div>
      </div>

      {/* Node Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-sky-500/10 border border-sky-500/30 rounded-lg text-sky-400">
            <Github className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-display font-semibold text-white tracking-wide flex items-center gap-2">
              GitHub Integrator
              <span className="text-[10px] bg-sky-500/10 text-sky-400 font-mono border border-sky-500/30 px-1.5 py-0.5 rounded">
                LIVE_API
              </span>
            </h3>
            <p className="text-[10px] text-slate-400 font-sans">
              Dynamic repository listing loaded via Octokit endpoint
            </p>
          </div>
        </div>

        {/* Action Button Block */}
        <div className="flex flex-wrap items-center gap-2.5">
          {workshopMode && username === "parthbankar11-ai" && (
            <button
              onClick={handleResetCurated}
              className="px-2.5 py-1.5 rounded-lg border border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500/20 text-[10px] font-mono tracking-wider transition-all flex items-center gap-1.5 cursor-pointer uppercase"
              title="Reset projects"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset RESERVES</span>
            </button>
          )}

          {/* Username Search Node */}
          <form onSubmit={handleSearchSubmit} className="flex gap-2 items-center">
            <div className="relative">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search username"
                className="bg-slate-900/80 border border-white/10 hover:border-sky-500/30 focus:border-sky-500/60 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none w-44 font-sans focus:ring-1 focus:ring-sky-500/20"
              />
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-500" />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="p-1.5 bg-sky-500/10 border border-sky-500/30 hover:bg-sky-500/20 text-sky-400 hover:text-white rounded-lg transition-all cursor-pointer text-xs flex items-center gap-1 font-sans disabled:opacity-50"
            >
              {isLoading ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <span>Query</span>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Target User Metrics Panel */}
      <div className="p-4 bg-slate-900/30 border border-white/5 rounded-xl mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse shadow-[0_0_6px_#4ade80]"></div>
          <span className="text-xs text-slate-300 font-sans">
            Active Target: <span className="text-white font-semibold font-mono">@{username}</span>
          </span>
        </div>
        {errorStatus && (
          <span className="text-[10px] font-mono bg-amber-950/70 border border-amber-900/50 text-amber-400 px-2.5 py-1 rounded">
            {errorStatus}
          </span>
        )}
      </div>

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AnimatePresence mode="popLayout">
          {workshopMode && username === "parthbankar11-ai" && (
            <motion.div
              layout
              className="p-1 border border-dashed border-sky-400/20 bg-slate-900/10 rounded-xl min-h-[175px] flex flex-col justify-center overflow-hidden"
            >
              {isCreatingProj ? (
                <form onSubmit={handleAddProject} className="p-4 bg-slate-900/50 rounded-xl space-y-2.5 text-xs font-sans">
                  <h4 className="text-[11px] font-mono font-bold uppercase text-sky-450 flex items-center gap-1">
                    <PlusCircle className="w-3.5 h-3.5 text-sky-400" />
                    <span>PROVISION PROJECT RECORD</span>
                  </h4>
                  <div className="space-y-1.5">
                    <input
                      type="text"
                      placeholder="Project Title"
                      required
                      value={newProjTitle}
                      onChange={(e) => setNewProjTitle(e.target.value)}
                      className="w-full bg-slate-950 border border-white/10 rounded px-2 py-1.5 text-white text-[11px] focus:outline-none focus:border-sky-500"
                    />
                    <input
                      type="text"
                      placeholder="Repository Code Link (GitHub)"
                      value={newProjLink}
                      onChange={(e) => setNewProjLink(e.target.value)}
                      className="w-full bg-slate-950 border border-white/10 rounded px-2 py-1.5 text-white text-[11px] focus:outline-none focus:border-sky-500 font-mono"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Tags/Tech (e.g. C Prog)"
                        value={newProjTag}
                        onChange={(e) => setNewProjTag(e.target.value)}
                        className="bg-slate-950 border border-white/10 rounded px-2 py-1 text-white text-[11px] focus:outline-none"
                      />
                      <div className="text-[9px] text-slate-500 font-mono flex items-center justify-end">
                        Metrics Auto Seeded
                      </div>
                    </div>
                    <textarea
                      placeholder="Brief description (2-3 sentences max)"
                      value={newProjDesc}
                      onChange={(e) => setNewProjDesc(e.target.value)}
                      rows={2}
                      className="w-full bg-slate-950 border border-white/10 rounded px-2 py-1 text-slate-300 text-[11px] focus:outline-none resize-none leading-normal"
                    />
                  </div>
                  <div className="flex gap-1.5 justify-end">
                    <button
                      type="button"
                      onClick={() => setIsCreatingProj(false)}
                      className="px-2.5 py-1 bg-slate-850 text-slate-400 hover:bg-slate-800 hover:text-white rounded uppercase text-[10px] font-mono transition-all cursor-pointer"
                    >
                      [Cancel]
                    </button>
                    <button
                      type="submit"
                      className="px-3 py-1 bg-sky-550 text-slate-950 bg-sky-500 hover:bg-sky-400 rounded uppercase text-[10px] font-mono font-bold transition-all cursor-pointer"
                    >
                      [Inject Project]
                    </button>
                  </div>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsCreatingProj(true)}
                  className="w-full h-full p-6 flex flex-col items-center justify-center gap-2 text-center text-slate-400 hover:text-white transition-all group cursor-pointer"
                >
                  <Plus className="w-5 h-5 text-sky-400 group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] font-mono uppercase tracking-widest">[Inject Custom Project]</span>
                </button>
              )}
            </motion.div>
          )}

          {repos.map((project, idx) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: idx * 0.05 }}
              className="p-4 bg-slate-950 border border-white/10 hover:border-sky-500/50 rounded-xl flex flex-col justify-between group/card relative overflow-hidden transition-all duration-300 glow-card"
            >
              {workshopMode && username === "parthbankar11-ai" && project.isLocal && (
                <button
                  onClick={() => handleDeleteProject(project.id)}
                  className="absolute top-2 right-2 p-1 bg-red-500/10 hover:bg-red-500/20 text-red-450 hover:text-red-300 border border-red-500/20 rounded opacity-0 group-hover/card:opacity-100 transition-all cursor-pointer z-20"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              )}

              {/* Highlight card tags */}
              <div>
                <div className="flex items-center justify-between gap-2.5 mb-2.5">
                  <span className="text-[9px] font-mono font-bold tracking-wider text-sky-400 uppercase bg-sky-500/10 border border-sky-500/30 rounded px-2 py-0.5">
                    {project.tags[0] || "AI System"}
                  </span>
                  <div className="flex items-center gap-3 text-[11px] font-mono text-slate-500">
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-500/70 animate-pulse" />
                      {project.stars ?? 0}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitBranch className="w-3 h-3 text-purple-500/70" />
                      {project.forks ?? 0}
                    </span>
                  </div>
                </div>

                <h4 className="text-sm font-display font-medium text-white tracking-wide group-hover/card:text-sky-400 transition-colors">
                  {project.title}
                </h4>
                <p className="text-xs text-slate-400 font-sans mt-1.5 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Footer action links */}
              <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center">
                <span className="text-[9px] font-mono text-slate-600">
                  {project.isLocal ? "CURATED SYSTEM NODE" : "OCTOKIT_REPOSITORY"}
                </span>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-sans text-sky-400 hover:text-sky-300 transition-colors"
                  >
                    <span>Inspect</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
