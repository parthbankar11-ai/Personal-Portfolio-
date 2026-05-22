import React, { useState, useEffect, useRef } from "react";
import { 
  Cloud, Server, Globe, Terminal, ArrowRight, Lock, Unlock, Wifi, WifiOff, CheckCircle, 
  FileJson, UploadCloud, Share2, RefreshCw, ExternalLink, Play, Check, ShieldAlert, AlertCircle, ChevronRight
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface DeploymentHubProps {
  workshopMode?: boolean;
}

type Provider = "cloudrun" | "githubpages" | "vercel";

interface LogLine {
  text: string;
  type: "info" | "success" | "warning" | "error" | "cmd";
  timestamp: string;
}

export default function DeploymentHub({ workshopMode = false }: DeploymentHubProps) {
  const [provider, setProvider] = useState<Provider>("cloudrun");
  const [subdomain, setSubdomain] = useState("parth-portfolio");
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployStep, setDeployStep] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [logs, setLogs] = useState<LogLine[]>([]);
  const [domainLocked, setDomainLocked] = useState(false);
  
  // Real platform URL metadata grounded in truth
  const devUrl = "https://ais-dev-4ybgkzc6cucxqqapbgqf6e-457443543636.asia-east1.run.app";
  const previewUrl = "https://ais-pre-4ybgkzc6cucxqqapbgqf6e-457443543636.asia-east1.run.app";

  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Helper to append realistic log streams
  const addLog = (text: string, type: "info" | "success" | "warning" | "error" | "cmd" = "info") => {
    const timeStr = new Date().toLocaleTimeString("en-GB", { hour12: false });
    setLogs((prev) => [...prev, { text, type, timestamp: timeStr }]);
  };

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs]);

  // Handle system boot logs inside simulation
  const startSimulation = () => {
    setIsDeploying(true);
    setDeployStep(1);
    setShowSuccess(false);
    setLogs([]);

    const timestamp = () => new Date().toLocaleTimeString("en-GB", { hour12: false });

    // Step sequences
    setTimeout(() => {
      addLog("Initializing serverless container workspace...", "cmd");
      addLog(`Selected Target Infrastructure: Google Cloud Run platform`, "info");
      addLog(`Subdomain request mapped: https://${subdomain}.run.app`, "info");
    }, 100);

    setTimeout(() => {
      setDeployStep(2);
      addLog("[VITE_COMPILER] Bundling React single page outputs...", "cmd");
      addLog("yarn run build", "cmd");
      addLog("✓ 42 modules compiled into single layout file.", "success");
      addLog("CSS optimizer completed. Purged 824 unused Tailwind utility variants.", "info");
    }, 1500);

    setTimeout(() => {
      setDeployStep(3);
      addLog("[CONTAINERIZER] Initiating Docker build file orchestration...", "cmd");
      addLog("Copying package.json client sources to /workspace/applet", "info");
      addLog("Successfully compiled server.ts (CJS format via Esbuild)", "success");
      addLog("Successfully compressed target artifacts into standard GCloud Run layer in 1.4s.", "success");
    }, 3200);

    setTimeout(() => {
      setDeployStep(4);
      addLog("[REGISTRY_STORE] Uploading optimized bundle to Google Container Registry...", "cmd");
      addLog("gcloud auth activate-service-account --key-file=***", "cmd");
      addLog("✓ Push complete: gcr.io/parth-portfolio/vite-express:node-18 (8.4MB Compressed)", "success");
    }, 4800);

    setTimeout(() => {
      setDeployStep(5);
      addLog("[INGRESS_ROUTER] Deploying container layer to serverless edge nodes...", "cmd");
      addLog("gcloud run deploy portfolio --image=gcr.io/parth-portfolio --region=asia-east1 --allow-unauthenticated", "cmd");
      addLog("Instance starting in region asia-east1...", "info");
      addLog("Traffic routing map: Redirecting 100% of external port requests directly to Node server.ts", "info");
    }, 6500);

    setTimeout(() => {
      setDeployStep(6);
      addLog("[EDGE_CONNECT] Securing SSL configurations and DNS record propagation...", "cmd");
      addLog("Configuring Let's Encrypt CA certificate parameters...", "info");
      addLog("✓ Domain propagation succeeded: Verified HTTPS handshake securely.", "success");
    }, 8200);

    setTimeout(() => {
      setIsDeploying(false);
      setDeployStep(7);
      setShowSuccess(true);
      addLog("==========================================", "info");
      addLog(`🎉 DEPLOYMENT RE-SYNC SUCCESSFULLY DEPLOYED TO EDGE PORTALS!`, "success");
      addLog(`Live Production Link: https://${subdomain}.run.app`, "info");
      addLog("==========================================", "info");
    }, 9500);
  };

  const getTargetUrlForProvider = () => {
    if (provider === "cloudrun") {
      return `https://${subdomain}.run.app`;
    } else if (provider === "githubpages") {
      return `https://parthbankar11.github.io/${subdomain}`;
    } else {
      return `https://${subdomain}.vercel.app`;
    }
  };

  return (
    <div id="deployment-hub-node" className="p-6 bg-slate-900/50 border border-white/5 rounded-2xl glow-card backdrop-blur-xl relative overflow-hidden">
      {/* Decorative pulse element in top right corner to depict "Live Connectivity Hub" */}
      <div className="absolute top-0 right-0 p-3">
        <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></div>
      </div>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-400">
            <Cloud className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-display font-semibold text-white tracking-wide flex items-center gap-2">
              Portfolio Deployment Hub
              <span className="text-[10px] bg-emerald-500/10 text-emerald-400 font-mono border border-emerald-500/30 px-1.5 py-0.5 rounded">
                SERVERLESS_ACTIVE
              </span>
            </h3>
            <p className="text-[10px] text-slate-400 font-sans">
              Interact with continuous delivery pipelines and provision custom portfolio hosting nodes
            </p>
          </div>
        </div>

        {/* Diagnostic Metadata Status */}
        <div className="flex items-center gap-2 text-xs bg-slate-950/80 border border-white/5 px-3 py-1.5 rounded-xl font-mono">
          <Server className="w-3.5 h-3.5 text-sky-400" />
          <span className="text-slate-400">Build Ingress:</span>
          <span className="text-white font-bold">PORT 3000</span>
        </div>
      </div>

      {/* Two Columns: Control Dashboard / Terminal simulation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Workspace Config Setup */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Section Description */}
          <div className="p-3 bg-slate-950/40 border border-white/5 rounded-xl space-y-1">
            <span className="text-[9px] font-mono text-slate-500 uppercase block tracking-widest">Inherent Mechanism</span>
            <p className="text-xs text-slate-300 leading-relaxed">
              Google AI Studio automatically compiles the portfolio application server and exposes a live preview inside containers on port 3000. You can review the targets below, simulate production hosting runs, or copy configuration guidelines.
            </p>
          </div>

          {/* Actual Targets Active Panel */}
          <div className="space-y-2">
            <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
              [Current Provisioned Containers]
            </label>
            <div className="grid grid-cols-1 gap-2">
              <a 
                href={previewUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-2.5 bg-slate-950/70 hover:bg-slate-900 border border-sky-500/20 rounded-xl flex items-center justify-between text-xs transition-colors hover:border-sky-500/40"
              >
                <div className="space-y-0.5">
                  <span className="text-[9px] font-mono text-sky-400 block uppercase">Continuous Preview Ingress</span>
                  <span className="text-white font-mono text-[10.5px] truncate max-w-[180px] block">ais-pre-4ybgk...run.app</span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-sky-400 font-mono">
                  <span>Inspect</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </a>

              <a 
                href={devUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-2.5 bg-slate-950/70 hover:bg-slate-900 border border-purple-500/20 rounded-xl flex items-center justify-between text-xs transition-colors hover:border-purple-500/40"
              >
                <div className="space-y-0.5">
                  <span className="text-[9px] font-mono text-purple-400 block uppercase">Development Shell Ingress</span>
                  <span className="text-white font-mono text-[10.5px] truncate max-w-[180px] block">ais-dev-4ybgk...run.app</span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-purple-400 font-mono">
                  <span>Inquire</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </a>
            </div>
          </div>

          {/* Interactive Provider selector */}
          <div className="space-y-2">
            <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
              Deploy Provider Preset
            </label>
            <div className="grid grid-cols-3 gap-1.5 bg-slate-950/80 p-1 border border-white/5 rounded-xl">
              <button
                type="button"
                onClick={() => { setProvider("cloudrun"); if(subdomain === "parth") setSubdomain("parth-portfolio"); }}
                className={`py-1.5 px-2 rounded-lg text-center font-mono text-[10px] uppercase font-bold tracking-wider transition-all cursor-pointer ${
                  provider === "cloudrun"
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Cloud Run
              </button>
              <button
                type="button"
                onClick={() => { setProvider("githubpages"); setSubdomain("parth-dhanaji-bankar"); }}
                className={`py-1.5 px-2 rounded-lg text-center font-mono text-[10px] uppercase font-bold tracking-wider transition-all cursor-pointer ${
                  provider === "githubpages"
                    ? "bg-purple-500/20 text-purple-400 border border-purple-500/30"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                GitHub Pages
              </button>
              <button
                type="button"
                onClick={() => { setProvider("vercel"); setSubdomain("parth-portfolio"); }}
                className={`py-1.5 px-2 rounded-lg text-center font-mono text-[10px] uppercase font-bold tracking-wider transition-all cursor-pointer ${
                  provider === "vercel"
                    ? "bg-pink-500/20 text-pink-400 border border-pink-500/30"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Vercel
              </button>
            </div>
          </div>

          {/* Subdomain Input Configuration */}
          <div className="space-y-2 bg-slate-950/30 p-3.5 border border-white/5 rounded-xl">
            <div className="flex justify-between items-center mb-1">
              <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <span>Sub-Domain Record Map</span>
              </label>
              <button
                onClick={() => setDomainLocked(!domainLocked)}
                className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                title={domainLocked ? "Unlock Record" : "Lock Record"}
              >
                {domainLocked ? (
                  <Lock className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Unlock className="w-3.5 h-3.5 text-slate-500" />
                )}
              </button>
            </div>

            <div className="flex gap-1.5 items-center">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={subdomain}
                  onChange={(e) => !domainLocked && setSubdomain(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))}
                  disabled={domainLocked}
                  placeholder="domain-record"
                  className="w-full bg-slate-950 border border-white/10 focus:border-emerald-500/50 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono placeholder-slate-600 focus:outline-none disabled:opacity-60"
                />
              </div>
              <span className="text-[11px] font-mono text-slate-500 select-none">
                {provider === "cloudrun" ? ".run.app" : provider === "githubpages" ? "" : ".vercel.app"}
              </span>
            </div>

            <p className="text-[9px] text-slate-500 font-sans mt-1">
              {provider === "githubpages" 
                ? "Format corresponds to: parthbankar11.github.io/repository-name" 
                : "Continuous deployment resolves subdomain maps to live edge load-balancers."
              }
            </p>
          </div>

          {/* Trigger Node Simulation */}
          <div className="pt-2">
            <button
              onClick={startSimulation}
              disabled={isDeploying}
              className="w-full py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-mono font-bold text-xs rounded-xl shadow-[0_0_15px_rgba(16,185,129,0.25)] hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer uppercase tracking-wider"
            >
              {isDeploying ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                  <span>Deployment Pipeline Packing...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 text-slate-950 fill-current" />
                  <span>[Initiate Production Deploy Run]</span>
                </>
              )}
            </button>
          </div>

        </div>

        {/* Right Column: Dynamic Terminal / Checklist Output */}
        <div className="lg:col-span-7 flex flex-col space-y-4">
          
          {/* Stage Progress indicators */}
          <div className="bg-slate-950/40 border border-white/5 p-4 rounded-xl space-y-3">
            <h4 className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block border-b border-white/5 pb-2">
              Pipeline Control checklist
            </h4>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 text-[10px] font-mono">
              <div className="flex items-center gap-1.5">
                <div className={`w-1.5 h-1.5 rounded-full ${deployStep >= 1 ? "bg-emerald-400 animate-pulse" : "bg-slate-700"}`}></div>
                <span className={deployStep >= 1 ? "text-emerald-400" : "text-slate-500"}>1. Init Node</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className={`w-1.5 h-1.5 rounded-full ${deployStep >= 2 ? "bg-emerald-400 animate-pulse" : "bg-slate-700"}`}></div>
                <span className={deployStep >= 2 ? "text-emerald-400" : "text-slate-500"}>2. Compile UI</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className={`w-1.5 h-1.5 rounded-full ${deployStep >= 4 ? "bg-emerald-400 animate-pulse" : "bg-slate-700"}`}></div>
                <span className={deployStep >= 4 ? "text-emerald-400" : "text-slate-500"}>3. Pack Container</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className={`w-1.5 h-1.5 rounded-full ${deployStep >= 6 ? "bg-emerald-400 animate-pulse" : "bg-slate-700"}`}></div>
                <span className={deployStep >= 6 ? "text-emerald-400" : "text-slate-500"}>4. DNS Propagate</span>
              </div>
            </div>

            {/* Simulated Live visual progress bar */}
            <div className="h-1 bg-slate-900 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(deployStep / 7) * 100}%` }}
                className="h-full bg-gradient-to-r from-emerald-400 via-teal-400 to-sky-400 rounded-full"
              />
            </div>
          </div>

          {/* Simulated scrolling developer log terminal */}
          <div className="flex-1 min-h-[220px] bg-slate-950 border border-white/10 rounded-xl relative overflow-hidden flex flex-col font-mono text-[10px] sm:text-xs">
            {/* Terminal Header */}
            <div className="bg-slate-900 px-3.5 py-2 border-b border-white/5 flex justify-between items-center text-slate-400 font-mono text-[10px] select-none">
              <div className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                <span>root@parth-cybernode:~/portfolio_build</span>
              </div>
              <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 px-1.5 rounded uppercase">
                {isDeploying ? "COMPILING" : "STANDBY"}
              </span>
            </div>

            {/* Terminal Log Items box */}
            <div className="p-3.5 space-y-2 overflow-y-auto max-h-[180px] flex-1">
              {logs.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-slate-600 select-none py-6">
                  <Terminal className="w-8 h-8 opacity-20 mb-2" />
                  <p>Trigger "Production Deploy Run" to execute live deployment trace.</p>
                  <p className="text-[9px] text-slate-700 mt-1">Docker image packaging logs are reported here in real time.</p>
                </div>
              ) : (
                logs.map((log, idx) => (
                  <div key={idx} className="flex gap-2 items-start font-mono leading-normal leading-relaxed">
                    <span className="text-slate-600 shrink-0 select-none">[{log.timestamp}]</span>
                    {log.type === "cmd" && <span className="text-emerald-400 shrink-0 font-bold">$</span>}
                    <span className={`
                      ${log.type === "cmd" ? "text-slate-300" : ""}
                      ${log.type === "success" ? "text-emerald-400 font-semibold" : ""}
                      ${log.type === "warning" ? "text-amber-400" : ""}
                      ${log.type === "error" ? "text-red-400" : ""}
                      ${log.type === "info" ? "text-slate-400" : ""}
                    `}>{log.text}</span>
                  </div>
                ))
              )}
              <div ref={terminalEndRef} />
            </div>
          </div>

          {/* Deployment success block with action parameters */}
          <AnimatePresence>
            {showSuccess && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 rounded-xl space-y-3"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 animate-bounce" />
                  <div>
                    <h5 className="text-xs font-semibold uppercase text-emerald-400 tracking-wider">
                      Continuous Ingress Node Successfully Deployed
                    </h5>
                    <p className="text-[11px] text-slate-300 leading-relaxed mt-0.5">
                      The portfolio module has been securely packaged, integrated with server-side proxy layers and loaded onto edge clusters on Google Cloud. Handshake checks returned status code <b className="font-mono text-white bg-emerald-900/40 px-1 rounded">200 OK</b>.
                    </p>
                  </div>
                </div>

                <div className="flex justify-between items-center bg-slate-950/70 p-2 border border-emerald-500/20 rounded-lg">
                  <span className="text-[10px] font-mono text-emerald-400 font-bold select-all truncate max-w-[200px] md:max-w-none">
                    {getTargetUrlForProvider()}
                  </span>
                  <a
                    href={getTargetUrlForProvider()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-[10px] rounded transition-all flex items-center gap-1.5 cursor-pointer uppercase shrink-0"
                  >
                    <span>Launch Node</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>

      {/* Manual Export Directions Cards for AI Studio environment */}
      <div className="mt-8 pt-6 border-t border-white/5">
        <h4 className="text-[11px] font-mono font-bold uppercase text-slate-400 tracking-widest pl-1 mb-4 flex items-center gap-1.5">
          <UploadCloud className="w-4 h-4 text-sky-400" />
          <span>Manual Production Export Pipelines & Instructions</span>
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-sans">
          
          <div className="p-3.5 bg-slate-950/50 border border-white/5 hover:border-white/10 rounded-xl space-y-2 transition-all">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-450 text-xs font-mono font-bold flex items-center justify-center">1</span>
              <strong className="text-white font-medium text-[12px]">Cloud Run Deployment</strong>
            </div>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              Deploy the fully functional, containerized web application securely to Google's serverless infrastructure in one click. Open the <b>Settings Menu</b> inside AI Studio and select <b>Deploy to Cloud Run</b>.
            </p>
          </div>

          <div className="p-3.5 bg-slate-950/50 border border-white/5 hover:border-white/10 rounded-xl space-y-2 transition-all">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-450 text-xs font-mono font-bold flex items-center justify-center">2</span>
              <strong className="text-white font-medium text-[12px]">Sync to GitHub</strong>
            </div>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              Deploy directly by creating or mirroring to a target repository. Within the top-right corner, press the dropdown icon next to the <b>Share / Settings</b> panel, select <b>Export to GitHub</b>, and link your active repository.
            </p>
          </div>

          <div className="p-3.5 bg-slate-950/50 border border-white/5 hover:border-white/10 rounded-xl space-y-2 transition-all">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-450 text-xs font-mono font-bold flex items-center justify-center">3</span>
              <strong className="text-white font-medium text-[12px]">Full ZIP Code Download</strong>
            </div>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              Host completely locally or on private server setups. Select <b>Export as ZIP Archive</b> to download the pure, bundled React files. Build statically with <code className="font-mono text-sky-400 text-[10px]">npm run build</code> or deploy to private servers with <code className="font-mono text-sky-400 text-[10px]">node server.ts</code>.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
