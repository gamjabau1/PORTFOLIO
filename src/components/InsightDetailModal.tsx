import { motion } from "motion/react";
import { X, Clock, BookOpen, Quote } from "lucide-react";
import { InsightItem } from "../types";

interface InsightDetailModalProps {
  insight: InsightItem;
  onClose: () => void;
}

export default function InsightDetailModal({ insight, onClose }: InsightDetailModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
      />

      {/* Modal Container */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 15 }}
        transition={{ type: "spring", duration: 0.4 }}
        className="relative bg-white border border-slate-200 w-full max-w-3xl max-h-[85vh] rounded-2xl overflow-hidden shadow-2xl flex flex-col z-10 font-sans"
      >
        {/* Editorial Top Border Decoration */}
        <div className="h-2 bg-indigo-600 w-full shrink-0" />

        {/* Header container */}
        <div className="p-6 md:p-8 border-b border-slate-200 bg-slate-50/50 relative shrink-0">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-white hover:bg-slate-100 text-slate-800 p-2 rounded-full border border-slate-200 transition-all cursor-pointer shadow-sm animate-pulse"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="space-y-3 pr-8">
            <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-700 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full shadow-sm">
              {insight.category}
            </span>
            <h2 className="text-xl md:text-2xl font-serif font-bold text-slate-900 tracking-tight leading-snug mt-1">
              {insight.title}
            </h2>
            <div className="flex items-center gap-4 text-xs font-mono text-slate-400 font-bold pt-1">
              <span>{insight.date}</span>
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-slate-400" /> {insight.readTime}</span>
            </div>
          </div>
        </div>

        {/* Scrollable Essay Content container */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-6 no-scrollbar">
          
          {/* Highlight Section */}
          <div className="border-l-4 border-indigo-600 pl-4 py-1.5 italic text-slate-650 text-sm md:text-base leading-relaxed bg-slate-50 rounded-r-xl font-medium">
            <Quote className="w-4 h-4 text-indigo-400 mb-1" />
            {insight.summary}
          </div>

          {/* Standard Markdown / Text paragraphs */}
          <div className="prose prose-slate max-w-none font-sans text-slate-700 text-xs md:text-sm leading-relaxed space-y-4 font-medium">
            {insight.content.split("\n\n").map((para, i) => {
              if (para.startsWith("■")) {
                return (
                  <div key={i} className="bg-slate-50/50 border border-slate-200 p-4 rounded-xl space-y-1 font-sans text-slate-800 font-bold">
                    {para}
                  </div>
                );
              }
              return (
                <p key={i} className="text-slate-650">
                  {para}
                </p>
              );
            })}
          </div>

        </div>

        {/* Footer controls */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between shrink-0">
          <span className="text-[10px] font-mono text-indigo-600 font-bold uppercase flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5 text-indigo-600" /> You Sun-ju • Educational Portfolio Essay
          </span>
          <button 
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-indigo-600 text-white font-mono hover:bg-slate-950 transition-all text-xs font-bold uppercase tracking-wider cursor-pointer border-0 shadow-md active:scale-95"
          >
            Done Reading
          </button>
        </div>
      </motion.div>
    </div>
  );
}
