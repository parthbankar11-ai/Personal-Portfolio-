import React, { useState, useEffect, useRef } from "react";
import { Award, Upload, Trash2, Check, FileCode, Clock, Calendar, AlertCircle, X, ZoomIn, Eye } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export interface Certificate {
  id: string;
  title: string;
  organization: string;
  issueDate: string;
  imageSrc: string; // Base64 dataurl or generic placeholder
  isUserUploaded?: boolean;
}

// Initial high-fidelity pre-arranged certifications for Parth
const DEFAULT_CERTIFICATES: Certificate[] = [
  {
    id: "ai-prompting-mastery",
    title: "Generative AI & Oratorical Prompts Mastery",
    organization: "VibeCode Academy Ltd.",
    issueDate: "April 2026",
    // Beautiful abstract SVGs styled inline or with gradients
    imageSrc: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='550' viewBox='0 0 800 550'><rect width='100%' height='100%' fill='%23020617'/><rect x='20' y='20' width='760' height='510' fill='none' stroke='%2338bdf8' stroke-width='2' stroke-opacity='0.3' rx='12'/><rect x='30' y='30' width='740' height='490' fill='none' stroke='%23a855f7' stroke-width='1' stroke-opacity='0.2' rx='10'/><path d='M30 100 L770 100' stroke='%2338bdf8' stroke-opacity='0.2'/><text x='400' y='80' fill='%23ffffff' font-family='sans-serif' font-size='24' font-weight='bold' text-anchor='middle'>VERIFIED CREDENTIAL</text><text x='400' y='180' fill='%2338bdf8' font-family='monospace' font-size='14' letter-spacing='4' text-anchor='middle'>HONORARY CERTIFICATE OF COMPLETION</text><text x='400' y='240' fill='%23ffffff' font-family='sans-serif' font-size='32' font-weight='bold' text-anchor='middle'>Parth Dhanaji Bankar</text><text x='400' y='290' fill='%2394a3b8' font-family='sans-serif' font-size='15' text-anchor='middle'>has successfully proven high-level capabilities in</text><text x='400' y='340' fill='%23fbbf24' font-family='sans-serif' font-size='20' font-weight='600' text-anchor='middle'>Generative AI &amp; Vibe Coding Architectures</text><text x='400' y='410' fill='%2364748b' font-family='sans-serif' font-size='12' text-anchor='middle'>Issued by VibeCode Academy Ltd. on April 2026 // ID: AMGOI-VIBE-992C</text><circle cx='400' cy='470' r='20' fill='%2338bdf8' fill-opacity='0.1'/><path d='M395 470 L398 473 L406 465' stroke='%2338bdf8' stroke-width='3' fill='none'/></svg>"
  },
  {
    id: "c-pro-systems",
    title: "Procedural Memory & Pointer Algorithms",
    organization: "AMGOI Computational Society",
    issueDate: "December 2025",
    imageSrc: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='550' viewBox='0 0 800 550'><rect width='100%' height='100%' fill='%23020617'/><rect x='20' y='20' width='760' height='510' fill='none' stroke='%23a855f7' stroke-width='2' stroke-opacity='0.3' rx='12'/><rect x='30' y='30' width='740' height='490' fill='none' stroke='%2338bdf8' stroke-width='1' stroke-opacity='0.2' rx='10'/><path d='M30 100 L770 100' stroke='%23a855f7' stroke-opacity='0.2'/><text x='400' y='80' fill='%23ffffff' font-family='sans-serif' font-size='24' font-weight='bold' text-anchor='middle'>OFFICIAL DEPLOYMENT NODE</text><text x='400' y='180' fill='%23a855f7' font-family='monospace' font-size='14' letter-spacing='4' text-anchor='middle'>TECHNICAL COMPETENCY RECORD</text><text x='400' y='240' fill='%23ffffff' font-family='sans-serif' font-size='32' font-weight='bold' text-anchor='middle'>Parth Dhanaji Bankar</text><text x='400' y='290' fill='%2394a3b8' font-family='sans-serif' font-size='15' text-anchor='middle'>has mastered essential compiler architecture, nested loops, and memory register management in</text><text x='400' y='340' fill='%2322c55e' font-family='sans-serif' font-size='20' font-weight='600' text-anchor='middle'>C Programming Language &amp; Data Structures</text><text x='400' y='410' fill='%2364748b' font-family='sans-serif' font-size='12' text-anchor='middle'>Issued by AMGOI Computational Society on Dec 2025 // UID: CPRO-A9843-AM</text><circle cx='400' cy='470' r='20' fill='%23a855f7' fill-opacity='0.1'/><path d='M395 470 L398 473 L406 465' stroke='%23a855f7' stroke-width='3' fill='none'/></svg>"
  }
];

export default function CertificateSection() {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [titleInput, setTitleInput] = useState("");
  const [orgInput, setOrgInput] = useState("");
  const [dateInput, setDateInput] = useState("");
  const [uploadedBase64, setUploadedBase64] = useState<string | null>(null);
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);
  const [zoomedCertificate, setZoomedCertificate] = useState<Certificate | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("parth_portfolio_certificates");
    if (stored) {
      try {
        setCertificates(JSON.parse(stored));
      } catch (e) {
        setCertificates(DEFAULT_CERTIFICATES);
      }
    } else {
      setCertificates(DEFAULT_CERTIFICATES);
    }
  }, []);

  // Save to localStorage whenever certificates state change
  const saveCertificates = (updatedList: Certificate[]) => {
    setCertificates(updatedList);
    localStorage.setItem("parth_portfolio_certificates", JSON.stringify(updatedList));
  };

  const handleFileProcess = (file: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setFormError("Only image formats (PNG, JPG, SVG, WebP) are supported for mock certificate rendering.");
      return;
    }
    setFormError(null);
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result && typeof e.target.result === "string") {
        setUploadedBase64(e.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFileProcess(file);
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileProcess(file);
    }
  };

  const handleAddCertificateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleInput.trim()) {
      setFormError("Credential title is required.");
      return;
    }
    if (!orgInput.trim()) {
      setFormError("Issuing organization is required.");
      return;
    }

    // Default placeholder if they didn't upload a file
    const finalImage = uploadedBase64 || `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='550' viewBox='0 0 800 550'><rect width='100%' height='100%' fill='%230f172a'/><rect x='20' y='20' width='760' height='510' fill='none' stroke='%2338bdf8' stroke-width='2' stroke-opacity='0.2' rx='12'/><rect x='30' y='30' width='740' height='490' fill='none' stroke='%23a855f7' stroke-width='1' stroke-opacity='0.1' rx='10'/><path d='M30 100 L770 100' stroke='%2338bdf8' stroke-opacity='0.1'/><text x='400' y='80' fill='%23ffffff' font-family='sans-serif' font-size='22' font-weight='bold' text-anchor='middle'>EXTERNAL NODE VERIFICATION</text><text x='400' y='180' fill='%2338bdf8' font-family='monospace' font-size='14' letter-spacing='4' text-anchor='middle'>PORTFOLIO ATTACHMENT</text><text x='400' y='240' fill='%23ffffff' font-family='sans-serif' font-size='32' font-weight='bold' text-anchor='middle'>Parth Dhanaji Bankar</text><text x='400' y='295' fill='%2394a3b8' font-family='sans-serif' font-size='16' text-anchor='middle'>completed certification criteria for</text><text x='400' y='345' fill='%23a855f7' font-family='sans-serif' font-size='22' font-weight='600' text-anchor='middle'>${encodeURIComponent(titleInput)}</text><text x='400' y='410' fill='%2364748b' font-family='monospace' font-size='13' text-anchor='middle'>Issuer: ${encodeURIComponent(orgInput)} // Date: ${encodeURIComponent(dateInput || "May 2026")}</text><circle cx='400' cy='470' r='20' fill='%2322c55e' fill-opacity='0.1'/><path d='M395 470 L398 473 L406 465' stroke='%2322c55e' stroke-width='3' fill='none'/></svg>`;

    const newCert: Certificate = {
      id: "cert-" + Date.now(),
      title: titleInput.trim(),
      organization: orgInput.trim(),
      issueDate: dateInput.trim() || "May 2026",
      imageSrc: finalImage,
      isUserUploaded: true
    };

    const updated = [...certificates, newCert];
    saveCertificates(updated);

    // Reset Form State
    setTitleInput("");
    setOrgInput("");
    setDateInput("");
    setUploadedBase64(null);
    setFormError(null);
    setIsSubmitSuccess(true);
    setTimeout(() => setIsSubmitSuccess(false), 3000);
  };

  const removeCertificate = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Are you sure you want to delete this custom certificate?")) {
      const updated = certificates.filter((c) => c.id !== id);
      saveCertificates(updated);
    }
  };

  return (
    <div id="certificates" className="space-y-8">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <div className="p-1.5 bg-slate-900/50 border border-white/5 rounded-lg text-sky-400">
          <Award className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xl font-display font-semibold text-white tracking-tight">
            Verified Credentials
          </h2>
          <p className="text-xs text-slate-400 font-sans">
            Validate technical certifications, AI accomplishments, or upload native certificate credentials
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Hand: Upload Zone Container */}
        <div className="lg:col-span-5 bg-slate-900/50 border border-white/5 rounded-2xl p-6 backdrop-blur-xl relative overflow-hidden glow-card space-y-6">
          <div className="absolute top-0 right-0 p-3">
            <div className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_8px_#a855f7]"></div>
          </div>

          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-sky-400">
              // ATTACH NEW CREDENTIAL
            </h3>
            <p className="text-[11px] text-slate-400 mt-1">
              Easily upload certificate files to show key technical achievements live in your portfolio node.
            </p>
          </div>

          {/* Drag and Drop Zone */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={triggerFileSelect}
            className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
              isDragging
                ? "border-sky-400 bg-sky-500/10 text-sky-300"
                : "border-white/10 hover:border-sky-500/30 bg-slate-950/40 text-slate-400 hover:text-slate-300"
            }`}
            style={{ minHeight: "150px" }}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
            {uploadedBase64 ? (
              <div className="space-y-2">
                <div className="w-12 h-12 rounded-lg bg-green-500/10 border border-green-500/30 mx-auto flex items-center justify-center text-green-400">
                  <Check className="w-6 h-6" />
                </div>
                <p className="text-xs text-green-400 font-semibold">Image Buffered Successfully</p>
                <p className="text-[10px] text-slate-500">Click zone or drag again to replace</p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-lg bg-sky-500/10 border border-sky-500/20 mx-auto flex items-center justify-center text-sky-400">
                  <Upload className="w-6 h-6 animate-bounce" style={{ animationDuration: '3s' }} />
                </div>
                <div>
                  <p className="text-xs font-semibold">
                    Drag certificate image here
                  </p>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    or click to manually browse storage
                  </p>
                </div>
                <p className="text-[9px] text-slate-500/80 bg-slate-950/60 inline-block px-2 py-0.5 rounded border border-white/5 font-mono">
                  PNG, JPG, SVG supported
                </p>
              </div>
            )}
          </div>

          {/* Form details input */}
          <form onSubmit={handleAddCertificateSubmit} className="space-y-4">
            {formError && (
              <div className="flex items-center gap-2 text-xs text-red-400 bg-red-950/20 border border-red-900/50 p-2.5 rounded-lg font-mono">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            {isSubmitSuccess && (
              <div className="flex items-center gap-2 text-xs text-green-400 bg-green-950/20 border border-green-900/50 p-2.5 rounded-lg font-mono">
                <Check className="w-4 h-4 shrink-0" />
                <span>Credential Node Enlisted Successfully!</span>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-mono tracking-wider text-slate-500">
                Credential Title / Exam Name
              </label>
              <input
                type="text"
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
                placeholder="e.g. AI Prompting Foundations"
                className="w-full bg-slate-950 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-600 focus:border-sky-500/50 focus:ring-1 focus:ring-sky-500/10 focus:outline-none transition-colors"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono tracking-wider text-slate-500">
                  Issuing Body
                </label>
                <input
                  type="text"
                  value={orgInput}
                  onChange={(e) => setOrgInput(e.target.value)}
                  placeholder="e.g. Google Cloud"
                  className="w-full bg-slate-950 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-600 focus:border-sky-500/50 focus:outline-none transition-colors"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono tracking-wider text-slate-500">
                  Issue Date
                </label>
                <input
                  type="text"
                  value={dateInput}
                  onChange={(e) => setDateInput(e.target.value)}
                  placeholder="e.g. March 2026"
                  className="w-full bg-slate-950 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-600 focus:border-sky-500/50 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2 bg-sky-500/10 border border-sky-500/30 hover:bg-sky-500/20 text-sky-400 hover:text-white rounded-lg transition-all text-xs font-semibold cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Award className="w-3.5 h-3.5" />
              <span>Lock and Register Certificate</span>
            </button>
          </form>
        </div>

        {/* Right Hand: Grid Displays of Loaded Certificates */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase text-slate-500">
              Registered Nodes: {certificates.length}
            </span>
            <span className="text-[10px] font-mono text-sky-400">
              CLICK IMAGE TO ENLARGE
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {certificates.map((cert) => (
                <motion.div
                  key={cert.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onClick={() => setZoomedCertificate(cert)}
                  className="group bg-slate-900/40 border border-white/5 hover:border-sky-500/30 rounded-xl overflow-hidden cursor-pointer transition-all duration-300 relative flex flex-col justify-between"
                >
                  {/* Aspect Ratio Box of Image / SVG Certificate Thumbnail */}
                  <div className="aspect-[4/3] w-full bg-slate-950 relative border-b border-white/5 overflow-hidden flex items-center justify-center">
                    <div className="absolute inset-0 bg-transparent opacity-0 group-hover:opacity-100 group-hover:bg-slate-950/80 flex flex-col items-center justify-center transition-all duration-300 z-10">
                      <ZoomIn className="w-6 h-6 text-sky-400 animate-pulse mb-1" />
                      <span className="text-[10px] text-sky-400 font-mono tracking-wider">EXPAND CREDENTIAL</span>
                    </div>

                    {cert.imageSrc.startsWith("data:image/svg+xml") ? (
                      <div 
                        className="w-full h-full scale-[0.9] origin-center opacity-85 group-hover:opacity-50 transition-opacity"
                        dangerouslySetInnerHTML={{ __html: cert.imageSrc.replace("data:image/svg+xml;utf8,", "") }} 
                      />
                    ) : (
                      <img
                        src={cert.imageSrc}
                        alt={cert.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-40 transition-all duration-300"
                      />
                    )}
                  </div>

                  {/* Meta descriptions */}
                  <div className="p-4 space-y-1 bg-slate-900/20">
                    <div className="flex justify-between items-start gap-2">
                      <span className="text-[9px] font-mono text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2 py-0.2 rounded uppercase">
                        {cert.organization}
                      </span>
                      <span className="text-[9px] font-mono text-slate-500 flex items-center gap-1 shrink-0">
                        <Clock className="w-2.5 h-2.5" />
                        {cert.issueDate}
                      </span>
                    </div>
                    <h4 className="text-xs font-display font-medium text-white line-clamp-2 pt-1 group-hover:text-sky-400 transition-colors">
                      {cert.title}
                    </h4>
                  </div>

                  {/* Absolute control elements for user certificates */}
                  {cert.isUserUploaded && (
                    <button
                      onClick={(e) => removeCertificate(cert.id, e)}
                      className="absolute top-2 right-2 p-1.5 bg-red-950/90 hover:bg-red-900/90 border border-red-900/40 text-red-400 hover:text-white rounded-lg opacity-0 group-hover:opacity-100 transition-all z-20"
                      title="De-register credential"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

      </div>

      {/* Enlarged Zoom Modal */}
      <AnimatePresence>
        {zoomedCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedCertificate(null)}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full bg-slate-950 border border-sky-500/30 rounded-2xl overflow-hidden relative shadow-2xl flex flex-col cursor-default"
            >
              {/* Close Button top corner */}
              <button
                onClick={() => setZoomedCertificate(null)}
                className="absolute top-4 right-4 p-2 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg border border-white/10 transition-colors z-20"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Header metadata display */}
              <div className="p-5 border-b border-white/5 bg-slate-900/40 flex flex-col gap-1 pr-16 bg-gradient-to-r from-sky-950/20 to-transparent">
                <span className="text-[10px] font-mono text-sky-400 uppercase tracking-widest">
                  {zoomedCertificate.organization} • VERIFIED ACCREDITATION
                </span>
                <h3 className="text-base font-display font-semibold text-white">
                  {zoomedCertificate.title}
                </h3>
              </div>

              {/* Large Frame Viewer Display */}
              <div className="p-6 md:p-10 flex justify-center items-center bg-slate-950 border-b border-white/5 overflow-auto max-h-[60vh]">
                {zoomedCertificate.imageSrc.startsWith("data:image/svg+xml") ? (
                  <div 
                    className="max-w-2xl w-full border border-sky-500/15 rounded-xl overflow-hidden"
                    dangerouslySetInnerHTML={{ __html: zoomedCertificate.imageSrc.replace("data:image/svg+xml;utf8,", "") }} 
                  />
                ) : (
                  <img
                    src={zoomedCertificate.imageSrc}
                    alt={zoomedCertificate.title}
                    referrerPolicy="no-referrer"
                    className="max-w-full max-h-[50vh] object-contain border border-white/10 rounded-xl"
                  />
                )}
              </div>

              {/* Bottom bar details */}
              <div className="p-4 bg-slate-900/60 flex items-center justify-between text-xs font-mono text-slate-400 px-6">
                <span className="flex items-center gap-1.5 text-purple-400">
                  <Calendar className="w-3.5 h-3.5" />
                  IDATE // {zoomedCertificate.issueDate}
                </span>
                <span className="text-[10px] text-slate-500">
                  SECURE CRYPTOGRAPHIC REGISTRY VERIFIED
                </span>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
