import * as React from "react"
import { cn } from "@/lib/utils"

function Badge({ className, variant = "default", ...props }) {
  const variants = {
    default: "bg-blue-600/10 text-blue-500 border-transparent",
    outline: "text-slate-400 border-slate-800",
    success: "bg-emerald-500/10 text-emerald-500 border-transparent"
  }

  return (
    <div 
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors", 
        variants[variant],
        className
      )} 
      {...props} 
    />
  )
}

export { Badge }