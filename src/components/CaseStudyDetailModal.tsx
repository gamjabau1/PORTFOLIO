import { motion } from "motion/react";
import { X, Calendar, ArrowRight, ShieldAlert, BadgeCheck, Lightbulb, CheckCircle2 } from "lucide-react";
import { CaseStudy } from "../types";

interface CaseStudyDetailModalProps {
  caseStudy: CaseStudy;
  onClose: () => void;
}

export default function CaseStudyDetailModal({ caseStudy, onClose }: CaseStudyDetailModalProps) {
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
        className="relative bg-white border border-slate-200 w-full max-w-4xl max-h-[90vh] rounded-2xl overflow-hidden shadow-2xl flex flex-col z-10"
      >
        {/* Header/Banner with color gradient */}
        <div 
          style={{ background: caseStudy.backgroundGradient }} 
          className="p-8 md:p-12 text-slate-900 relative border-b border-slate-200"
        >
          {/* Close button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/75 hover:bg-white text-slate-800 p-2 rounded-full border border-slate-200 transition-all cursor-pointer shadow-sm"
            aria-label="Close modal"
          >
            <X className="w-5 h-5 animate-pulse" />
          </button>

          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest bg-white/95 px-3.5 py-1 rounded-full shadow-sm border border-slate-200/50 text-indigo-700">
              <Calendar className="w-3.5 h-3.5" /> {caseStudy.category} • {caseStudy.period}
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight leading-none mt-2">
              {caseStudy.title}
            </h2>
            <p className="text-slate-600 font-sans max-w-2xl text-sm md:text-base tracking-tight leading-relaxed font-bold">
              {caseStudy.subtitle}
            </p>
          </div>
        </div>

        {/* Scrollable details content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 no-scrollbar bg-slate-50/30">
          
          {/* Description summary */}
          <div className="bg-white border border-slate-200 p-6 rounded-xl">
            <h3 className="text-xs font-mono text-indigo-600 font-bold uppercase tracking-widest mb-2">[ 개요 ]</h3>
            <p className="font-sans text-slate-700 text-sm md:text-base leading-relaxed font-medium">
              {caseStudy.description}
            </p>
          </div>

          {/* Tri-stage Challenge, Solution, Result Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-slate-200 p-5 rounded-xl relative overflow-hidden flex flex-col">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-rose-500" />
              <div className="flex items-center gap-2 text-rose-600 font-bold text-sm mb-3 font-mono uppercase tracking-wider">
                <ShieldAlert className="w-4 h-4" /> Challenge (기존 난제)
              </div>
              <p className="font-sans text-slate-600 text-xs md:text-sm leading-relaxed flex-1 font-medium">
                {caseStudy.challenge}
              </p>
            </div>

            <div className="bg-white border border-slate-200 p-5 rounded-xl relative overflow-hidden flex flex-col">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-indigo-500" />
              <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm mb-3 font-mono uppercase tracking-wider">
                <Lightbulb className="w-4 h-4" /> Solution (해결 방안)
              </div>
              <p className="font-sans text-slate-600 text-xs md:text-sm leading-relaxed flex-1 font-medium">
                {caseStudy.solution}
              </p>
            </div>

            <div className="bg-white border border-slate-200 p-5 rounded-xl relative overflow-hidden flex flex-col">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-green-500" />
              <div className="flex items-center gap-2 text-green-600 font-bold text-sm mb-3 font-mono uppercase tracking-wider">
                <BadgeCheck className="w-4 h-4" /> Result (성장과 결실)
              </div>
              <p className="font-sans text-slate-600 text-xs md:text-sm leading-relaxed flex-1 font-medium">
                {caseStudy.result}
              </p>
            </div>
          </div>

          {/* Detailed achievements list */}
          <div className="bg-white border border-slate-200 p-6 rounded-xl space-y-4">
            <h4 className="font-display font-bold text-lg text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-indigo-600 stroke-[2.5px]" /> 주요 가치 실적
            </h4>
            <ul className="space-y-3 font-sans text-slate-600 text-xs md:text-sm leading-relaxed font-medium">
              {caseStudy.achievements.map((item, index) => (
                <li key={index} className="flex gap-2.5 items-start">
                  <span className="font-mono text-indigo-600 font-extrabold mt-0.5">{`[ 0${index + 1} ]`}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Beautiful Cushion Comparison Drawer Showcase */}
          {caseStudy.cushionBefore && caseStudy.cushionAfter && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h4 className="font-display font-bold text-lg text-slate-900">
                실제 소통 튜닝: 무미건조형 원문 vs 정서 안심 쿠션어
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-rose-50/50 border border-rose-100 p-4 rounded-xl space-y-1">
                  <div className="text-[10px] font-mono text-rose-500 font-bold tracking-widest uppercase">
                    [ BEFORE - 기계적 방어조 ]
                  </div>
                  <p className="text-xs text-rose-700 font-sans italic font-medium">
                    "{caseStudy.cushionBefore}"
                  </p>
                </div>
                <div className="bg-emerald-50/50 border border-emerald-100 p-4 rounded-xl space-y-1">
                  <div className="text-[10px] font-mono text-emerald-600 font-bold tracking-widest uppercase flex items-center gap-1">
                    [ AFTER - 유선주 교사 튜닝 쿠션어 ] <ArrowRight className="w-3 h-3" />
                  </div>
                  <p className="text-xs text-emerald-800 font-sans font-bold">
                    "{caseStudy.cushionAfter}"
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer controls */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-end">
          <button 
            onClick={onClose}
            className="px-5 py-3 rounded-lg bg-indigo-600 text-white font-mono hover:bg-slate-950 transition-all text-xs font-bold uppercase tracking-wider cursor-pointer border-0 shadow-md active:scale-95"
          >
            Close Case Study
          </button>
        </div>
      </motion.div>
    </div>
  );
}
