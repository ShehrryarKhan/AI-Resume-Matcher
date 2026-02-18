import React from 'react';
import { BrainCircuit, LogOut, User, Settings } from 'lucide-react';
import { Button } from "@/components/ui/button";

export default function Navbar({ userEmail, onLogout }) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-800 bg-[#030712]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="p-2 bg-blue-600 rounded-lg group-hover:rotate-12 transition-transform shadow-lg shadow-blue-500/20">
            <BrainCircuit className="text-white" size={24} />
          </div>
          <span className="text-xl font-bold tracking-tighter text-white">VETTER.AI</span>
        </div>

        {/* User Actions */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-slate-300 font-medium">{userEmail || 'User'}</span>
          </div>
          
          <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white">
            <Settings size={20} />
          </Button>
          
          <Button 
            onClick={onLogout}
            variant="ghost" 
            className="text-slate-400 hover:text-red-400 hover:bg-red-400/10 gap-2"
          >
            <LogOut size={18} />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      </div>
    </nav>
  );
}