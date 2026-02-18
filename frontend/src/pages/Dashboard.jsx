import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, MessageSquare, Briefcase, Zap, 
  CheckCircle, AlertTriangle, LogOut, Upload, 
  FileText, Loader2, Menu, X, Lightbulb, GraduationCap, ChevronRight, Target, Rocket, Cpu, ExternalLink
} from 'lucide-react';

export default function ProDashboard() {
  const [currentView, setCurrentView] = useState('scan'); 
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [file, setFile] = useState(null);
  const [jd, setJd] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const fileInputRef = useRef(null);

  const handleRunScan = async () => {
    if (!file || !jd) return alert("System requires both a Resume PDF and Job Description.");
    setLoading(true);
    const formData = new FormData();
    formData.append("resume", file);
    formData.append("job_description", jd);

    try {
      const response = await fetch("http://127.0.0.1:8000/match", { method: "POST", body: formData });
      const data = await response.json();
      setResult(data);
      setCurrentView('scan'); 
    } catch (error) {
      alert("AI Engine Offline. Check backend status.");
    } finally {
      setLoading(false);
    }
  };

  // Helper to open learning resources
  const openResource = (query) => {
    const url = `https://www.coursera.org/courses?query=${encodeURIComponent(query)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="flex h-screen bg-[#020617] text-slate-100 overflow-hidden font-sans relative">
      
      {/* MOBILE SIDEBAR OVERLAY */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* SIDEBAR */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-slate-950 border-r border-slate-800 p-6 flex flex-col transition-transform duration-300
        lg:relative lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        <div className="flex items-center justify-between mb-10 px-2">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-600/20"><Zap size={20} fill="white"/></div>
            <span className="text-xl font-black tracking-tighter">VETTER.PRO</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400"><X /></button>
        </div>
        
        <nav className="flex-1 space-y-2">
          <SidebarBtn active={currentView === 'scan'} onClick={() => {setCurrentView('scan'); setSidebarOpen(false);}} icon={<LayoutDashboard size={18}/>} label="Neural Scan" />
          <SidebarBtn active={currentView === 'assistant'} onClick={() => {setCurrentView('assistant'); setSidebarOpen(false);}} icon={<MessageSquare size={18}/>} label="AI Coach" badge="LIVE" />
          <SidebarBtn active={currentView === 'jobs'} onClick={() => {setCurrentView('jobs'); setSidebarOpen(false);}} icon={<Briefcase size={18}/>} label="Job Matcher" />
        </nav>

        <div className="mt-auto border-t border-slate-800 pt-6">
          <button onClick={() => window.location.href = "/"} className="flex items-center gap-3 text-slate-500 hover:text-red-400 transition-colors w-full px-4 text-sm font-bold">
            <LogOut size={18}/> Exit System
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12 relative bg-[radial-gradient(circle_at_50%_0%,_#1e293b_0%,_transparent_50%)]">
        
        {/* TOP NAVBAR */}
        <header className="flex justify-between items-center mb-8 lg:mb-12">
           <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 bg-slate-900 border border-slate-800 rounded-xl shadow-xl"><Menu /></button>
           <div className="hidden lg:block">
              <h2 className="text-3xl font-black tracking-tight capitalize">{currentView} Mode</h2>
              <p className="text-slate-500 text-sm font-medium italic">Neural Processing: Online</p>
           </div>
           <div className="flex items-center gap-3 bg-slate-900/80 px-4 py-2 rounded-2xl border border-slate-800 shadow-sm">
              <div className="h-2 w-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-black tracking-[0.2em] text-slate-400">NVIDIA_NIM_ACTIVE</span>
           </div>
        </header>

        <AnimatePresence mode="wait">
          {/* VIEW: SCANNER */}
          {currentView === 'scan' && (
            <motion.div key="scan" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-slate-900/40 border border-slate-800 rounded-[2.5rem] p-6 md:p-8 backdrop-blur-3xl">
                  <h3 className="text-[10px] font-black text-blue-500 uppercase tracking-[0.3em] mb-6">Data Acquisition</h3>
                  <div className="space-y-6">
                    <div onClick={() => fileInputRef.current.click()} className={`group border-2 border-dashed rounded-3xl p-8 text-center transition-all cursor-pointer ${file ? 'border-blue-500 bg-blue-500/5' : 'border-slate-800 hover:border-slate-600 bg-slate-950/50'}`}>
                      <input type="file" ref={fileInputRef} className="hidden" accept=".pdf" onChange={(e) => setFile(e.target.files[0])} />
                      <Upload className={`mx-auto mb-3 ${file ? 'text-blue-400' : 'text-slate-600'}`} size={28}/>
                      <p className="text-sm font-bold truncate px-2">{file ? file.name : "Tap to Upload PDF"}</p>
                    </div>
                    <textarea value={jd} onChange={(e) => setJd(e.target.value)} className="w-full h-40 bg-slate-950/80 border border-slate-800 rounded-3xl p-5 text-sm focus:border-blue-400 outline-none transition-all resize-none font-mono" placeholder="Paste target requirements..."/>
                    <button onClick={handleRunScan} disabled={loading} className="w-full bg-blue-600 hover:bg-blue-500 py-4 rounded-2xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-blue-900/20 active:scale-95 transition-all">
                      {loading ? <Loader2 className="animate-spin" /> : <Zap size={18} fill="white"/>}
                      {loading ? "Neural Mapping..." : "Initialize Analysis"}
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                {!result ? (
                   <div className="h-full min-h-[300px] border border-slate-800 border-dashed rounded-[2.5rem] flex flex-col items-center justify-center p-10 opacity-30 text-center">
                      <Target size={60} className="mb-4 text-slate-500"/>
                      <p className="text-xs font-black uppercase tracking-widest text-slate-400">Awaiting Data injection</p>
                   </div>
                ) : (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                    {/* MOTIVATION BANNER */}
                    <div className="bg-gradient-to-r from-blue-600/20 to-indigo-600/20 border border-blue-500/30 p-6 rounded-3xl flex items-center gap-5 shadow-2xl">
                        <div className="bg-blue-500 p-3 rounded-2xl shadow-lg shadow-blue-500/40"><Rocket size={24}/></div>
                        <div>
                            <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">AI Feedback</p>
                            <p className="text-sm font-bold text-slate-200">{result.motivation_pitch || "Your profile has been analyzed. Great foundation detected!"}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <StatBox label="Fit Score" value={`${result.overall_score}%`} color="text-blue-400" />
                        <StatBox label="Skill Match" value={result?.breakdown?.skills_match + "%" || "0%"} color="text-emerald-400" />
                        <StatBox label="Tech Gaps" value={result?.missing_keywords?.length || 0} color="text-amber-400" />
                    </div>
                    
                    <div className="bg-slate-900/40 border border-slate-800 rounded-[2.5rem] p-8">
                        <h4 className="text-[10px] font-black text-slate-500 uppercase mb-8 tracking-widest">Neural Breakdown</h4>
                        <SkillBar label="Semantic Alignment" value={result?.breakdown?.skills_match || result.overall_score} />
                        <SkillBar label="Experience Depth" value={result?.breakdown?.experience_relevance || result.overall_score - 5} />
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {/* VIEW: COACH */}
          {currentView === 'assistant' && (
            <motion.div key="coach" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="max-w-4xl mx-auto space-y-8">
               <div className="bg-gradient-to-br from-indigo-600/20 to-blue-600/20 border border-blue-500/30 p-8 rounded-[2.5rem] backdrop-blur-xl">
                  <div className="flex items-center gap-4 mb-6">
                    <Cpu className="text-blue-400" size={32} />
                    <div>
                        <h3 className="text-2xl font-black">Neural Roadmap</h3>
                        <p className="text-slate-400 text-sm">Targeted learning to bypass ATS and impress recruiters.</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
                    {result?.career_roadmap?.map((item, i) => (
                      <div key={i} className="bg-slate-950/60 border border-slate-800 p-6 rounded-3xl hover:border-blue-500 transition-all group relative overflow-hidden">
                        <div className="absolute top-0 right-0 bg-blue-500/10 px-3 py-1 rounded-bl-xl text-[9px] font-black text-blue-400 uppercase tracking-tighter">Strategic Gap</div>
                        <div className="text-blue-500 mb-4 group-hover:scale-110 transition-transform"><GraduationCap size={24}/></div>
                        <h5 className="font-bold mb-2">{item.step}</h5>
                        <p className="text-xs text-slate-500 leading-relaxed mb-4">{item.reason}</p>
                        <button 
                          onClick={() => openResource(item.step)}
                          className="flex items-center gap-2 text-[10px] font-black text-blue-400 uppercase tracking-widest hover:text-blue-300 transition-colors"
                        >
                            Find Learning Materials <ChevronRight size={12}/>
                        </button>
                      </div>
                    ))}
                    {!result && (
                      <div className="col-span-2 text-center py-20 bg-slate-900/20 rounded-[2rem] border border-dashed border-slate-800">
                        <Lightbulb className="mx-auto mb-4 text-slate-700" size={40}/>
                        <p className="text-slate-500 italic font-medium">Please execute a Neural Scan to generate your personalized learning roadmap.</p>
                      </div>
                    )}
                  </div>
               </div>

               {/* TECH SUGGESTIONS PANEL */}
               {result && (
                  <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-[2.5rem]">
                      <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6">Identified Missing Keywords</h4>
                      <div className="flex flex-wrap gap-3">
                         {result.missing_keywords?.length > 0 ? result.missing_keywords.map(tech => (
                            <div key={tech} className="bg-slate-950 border border-slate-800 px-4 py-3 rounded-2xl flex items-center gap-3 group hover:border-blue-500/50 transition-all cursor-default">
                               <div className="h-2 w-2 bg-blue-500 rounded-full group-hover:animate-ping" />
                               <span className="text-xs font-bold">{tech}</span>
                            </div>
                         )) : <p className="text-xs text-slate-500">No major technical gaps detected!</p>}
                      </div>
                  </div>
               )}
            </motion.div>
          )}

          {/* VIEW: JOBS */}
          {currentView === 'jobs' && (
            <motion.div key="jobs" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="max-w-4xl mx-auto space-y-6">
               <div className="flex justify-between items-center mb-6 px-2">
                  <h3 className="text-xl font-bold flex items-center gap-2"><Briefcase size={20} className="text-blue-500"/> Market Intelligence</h3>
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/20 font-black tracking-widest uppercase">Live Matching</span>
               </div>

               {result?.job_matches ? result.job_matches.map((job, i) => (
                  <div key={i} className="bg-slate-900/40 border border-slate-800 p-6 rounded-[2.5rem] flex flex-col md:flex-row justify-between items-center gap-6 hover:bg-slate-900 transition-all group border-l-4 border-l-transparent hover:border-l-blue-500">
                    <div className="flex items-center gap-5 w-full md:w-auto">
                      <div className="w-14 h-14 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-500 font-black border border-blue-500/20 text-xl">{job.company[0]}</div>
                      <div>
                        <h5 className="font-bold group-hover:text-blue-400 transition-colors text-lg">{job.title}</h5>
                        <p className="text-xs text-slate-500">{job.company} • {job.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between w-full md:w-auto gap-10">
                      <div className="text-right">
                        <p className="text-[10px] font-black text-slate-600 uppercase">Neural Match</p>
                        <p className="text-2xl font-black text-emerald-400 tracking-tighter">{job.match}</p>
                      </div>
                      <button 
                        onClick={() => window.open(`https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(job.title)}`, '_blank')}
                        className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest shadow-lg shadow-blue-900/40 transition-all active:scale-95 flex items-center gap-2"
                      >
                        Apply <ExternalLink size={14}/>
                      </button>
                    </div>
                  </div>
               )) : (
                <div className="text-center py-24 border-2 border-dashed border-slate-800 rounded-[3rem] text-slate-600">
                    <Target size={48} className="mx-auto mb-4 opacity-20 animate-pulse"/>
                    <p className="font-black uppercase tracking-widest text-xs">Unlock Market Intelligence by Scanning your CV</p>
                </div>
               )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

// --- HELPER COMPONENTS ---

const SidebarBtn = ({ icon, label, active, onClick, badge }) => (
  <button onClick={onClick} className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl transition-all ${active ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/30' : 'text-slate-500 hover:bg-slate-900 hover:text-white'}`}>
    <div className="flex items-center gap-4">
      {icon} <span className="text-sm font-bold tracking-tight">{label}</span>
    </div>
    {badge && <span className="text-[9px] bg-white/20 px-2 py-0.5 rounded-md font-black">{badge}</span>}
  </button>
);

const StatBox = ({ label, value, color }) => (
  <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-3xl backdrop-blur-md">
    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{label}</p>
    <p className={`text-3xl font-black ${color} tracking-tighter`}>{value}</p>
  </div>
);

const SkillBar = ({ label, value }) => (
  <div className="mb-6 last:mb-0">
    <div className="flex justify-between text-[10px] font-black uppercase text-slate-500 mb-2">
      <span>{label}</span>
      <span className="text-blue-400">{value}%</span>
    </div>
    <div className="h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
      <motion.div initial={{ width: 0 }} animate={{ width: `${value}%` }} transition={{duration: 1.5}} className="h-full bg-blue-600" />
    </div>
  </div>
);