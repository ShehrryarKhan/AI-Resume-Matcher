import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function AnalysisResult({ data }) {
  if (!data) return null;

  const { match_score, resume_skills, job_skills, missing_skills } = data;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-6"
    >
      {/* Score Header */}
      <Card className="bg-slate-900/50 border-slate-800 p-8 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4">
          <Sparkles className="text-blue-500/30" size={48} />
        </div>

        <h3 className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-4">Compatibility Score</h3>
        
        {/* Animated Circle */}
        <div className="relative inline-flex items-center justify-center">
          <svg className="w-32 h-32 transform -rotate-90">
            <circle
              cx="64" cy="64" r="58"
              stroke="currentColor" strokeWidth="8"
              fill="transparent" className="text-slate-800"
            />
            <motion.circle
              cx="64" cy="64" r="58"
              stroke="currentColor" strokeWidth="8"
              fill="transparent"
              strokeDasharray="364.4"
              initial={{ strokeDashoffset: 364.4 }}
              animate={{ strokeDashoffset: 364.4 - (364.4 * match_score) / 100 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="text-blue-500"
              strokeLinecap="round"
            />
          </svg>
          <span className="absolute text-3xl font-bold text-white">{match_score}%</span>
        </div>
      </Card>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Matching Skills */}
        <Card className="bg-slate-950 border-slate-800 p-5">
          <div className="flex items-center gap-2 mb-4 text-green-400">
            <CheckCircle2 size={18} />
            <h4 className="text-sm font-bold uppercase">Matching Skills</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {resume_skills.map(skill => (
              <Badge key={skill} variant="secondary" className="bg-green-500/10 text-green-400 border-green-500/20 px-3 py-1">
                {skill}
              </Badge>
            ))}
          </div>
        </Card>

        {/* Missing Skills */}
        <Card className="bg-slate-950 border-slate-800 p-5">
          <div className="flex items-center gap-2 mb-4 text-red-400">
            <AlertCircle size={18} />
            <h4 className="text-sm font-bold uppercase">Missing Skills</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {missing_skills.map(skill => (
              <Badge key={skill} variant="outline" className="text-red-400 border-red-500/20 px-3 py-1">
                {skill}
              </Badge>
            ))}
          </div>
        </Card>
      </div>

      {/* NVIDIA AI Insight (Future Placeholder) */}
      <div className="p-4 rounded-xl bg-gradient-to-br from-blue-600/20 to-purple-600/10 border border-blue-500/20">
        <p className="text-xs text-blue-300 font-medium mb-1 flex items-center gap-1">
          <Sparkles size={12} /> AI Suggestion
        </p>
        <p className="text-sm text-slate-300">
          Your profile matches <strong>{match_score}%</strong> of the role. To increase your score, consider adding experience related to <strong>{missing_skills[0] || 'the core requirements'}</strong>.
        </p>
      </div>
    </motion.div>
  );
}