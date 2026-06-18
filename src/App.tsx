import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  FileText, 
  Mail, 
  MapPin, 
  Calendar, 
  ArrowUpRight, 
  ArrowRight, 
  BookOpen, 
  Plus, 
  Check, 
  Copy, 
  Printer, 
  Heart, 
  Wrench, 
  MessageCircle,
  Clock
} from "lucide-react";

import { 
  contactInfo, 
  careers, 
  expertises, 
  caseStudies, 
  insights 
} from "./data";
import { CaseStudy, InsightItem } from "./types";

import GeometricalIcon from "./components/GeometricalIcon";
import CushionLab from "./components/CushionLab";
import CaseStudyDetailModal from "./components/CaseStudyDetailModal";
import InsightDetailModal from "./components/InsightDetailModal";

export default function App() {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);
  const [selectedInsight, setSelectedInsight] = useState<InsightItem | null>(null);
  const [showEmailToast, setShowEmailToast] = useState(false);
  const [printCvMode, setPrintCvMode] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(contactInfo.email);
    setShowEmailToast(true);
    setTimeout(() => setShowEmailToast(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  if (printCvMode) {
    // Elegant, print-optimized document view
    return (
      <div className="min-h-screen bg-white text-neutral-900 p-8 md:p-16 max-w-4xl mx-auto font-sans">
        {/* Floating print banner for online view */}
        <div className="mb-8 p-4 bg-neutral-100 rounded-xl border border-neutral-200 flex flex-col sm:flex-row justify-between items-center gap-4 print:hidden">
          <div className="text-xs text-neutral-600">
            <span className="font-bold">인쇄 및 PDF 다운로드 모드입니다.</span> 브라우저 인쇄(Ctrl+P / Cmd+P) 기능을 이용해 보관하세요.
          </div>
          <div className="flex gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4" /> 인쇄하기 (PDF 저장)
            </button>
            <button
              onClick={() => setPrintCvMode(false)}
              className="px-4 py-2 border border-neutral-300 hover:bg-neutral-50 text-neutral-700 rounded-lg text-xs font-bold cursor-pointer"
            >
              포트폴리오 화면으로 돌아가기
            </button>
          </div>
        </div>

        {/* Print Header */}
        <div className="border-b-2 border-neutral-950 pb-6">
          <div className="flex justify-between items-baseline">
            <h1 className="text-4xl font-bold tracking-tight text-neutral-900">{contactInfo.name}</h1>
            <span className="text-sm font-mono text-neutral-500">{contactInfo.title}</span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 text-xs font-mono text-neutral-600">
            <div className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-neutral-400" /> {contactInfo.email}</div>
            <div className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-neutral-400" /> {contactInfo.location}</div>
            <div className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-neutral-400" /> 가톨릭대학교 간호학과 졸업</div>
            <div className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-neutral-400" /> 간호사 면허 • 보건교육사 3급 고유 보유</div>
          </div>
          <p className="mt-4 text-xs font-sans text-neutral-600 leading-relaxed pr-8">
            {contactInfo.roleDescription}
          </p>
        </div>

        {/* Section: Experience */}
        <div className="py-6 border-b border-neutral-200 space-y-4">
          <h2 className="text-lg font-bold uppercase tracking-wider text-neutral-900 font-mono border-l-2 border-neutral-900 pl-2">
            Career Experience
          </h2>
          <div className="space-y-6">
            {careers.map((c) => (
              <div key={c.id} className="space-y-2">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-sm font-bold text-neutral-900">{c.role} ({c.organization})</h3>
                  <span className="text-xs font-mono text-neutral-500">{c.period}</span>
                </div>
                <ul className="list-disc list-inside text-xs text-neutral-600 space-y-1 pl-2 font-sans">
                  {c.highlights.map((h, idx) => (
                    <li key={idx} className="leading-relaxed">{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Section: Core Competencies */}
        <div className="py-6 border-b border-neutral-200 space-y-4">
          <h2 className="text-lg font-bold uppercase tracking-wider text-neutral-900 font-mono border-l-2 border-neutral-900 pl-2">
            Core Competencies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {expertises.map((exp) => (
              <div key={exp.id} className="border border-neutral-200 p-4 rounded-xl space-y-2 bg-neutral-50/50">
                <h3 className="text-xs font-bold text-neutral-900 font-mono">{exp.title}</h3>
                <ul className="text-[11px] text-neutral-600 space-y-1.5 list-none">
                  <li><strong>• {exp.bulletTitle1}:</strong> {exp.bulletDesc1}</li>
                  <li><strong>• {exp.bulletTitle2}:</strong> {exp.bulletDesc2}</li>
                  <li><strong>• {exp.bulletTitle3}:</strong> {exp.bulletDesc3}</li>
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Section: Achievements Detailed */}
        <div className="py-6 space-y-4">
          <h2 className="text-lg font-bold uppercase tracking-wider text-neutral-900 font-mono border-l-2 border-neutral-900 pl-2">
            Major Performance & Projects
          </h2>
          <div className="space-y-6">
            {caseStudies.map((cs) => (
              <div key={cs.id} className="space-y-2 border-b border-dotted border-neutral-200 pb-4 last:border-0 last:pb-0">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-xs font-bold text-neutral-900">{cs.title}</h3>
                  <span className="text-[10px] font-mono text-neutral-400">{cs.period}</span>
                </div>
                <p className="text-xs text-neutral-600 leading-relaxed italic">
                  {cs.description}
                </p>
                <div className="grid grid-cols-3 gap-2 text-[10px] text-neutral-500 mt-1 font-mono">
                  <div><strong>Challenge:</strong> {cs.challenge.substring(0, 60)}...</div>
                  <div><strong>Solution:</strong> {cs.solution.substring(0, 60)}...</div>
                  <div><strong>Result:</strong> {cs.result.substring(0, 60)}...</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer print note */}
        <div className="text-center text-[10px] text-neutral-400 font-mono pt-8 border-t border-neutral-200">
          © 2026 You Sun-ju Portfolio Document. Printed from digital cloud.
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative font-sans text-slate-900 pb-16 selection:bg-indigo-600 selection:text-white bg-slate-50/50">
      
      {/* 1. Header Swiss Layout */}
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur-md sticky top-0 z-40 transition-colors shadow-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-100 shrink-0">
              <span className="text-white font-extrabold text-lg">Y</span>
            </div>
            <a href="#about" className="text-xl font-display font-black tracking-widest text-slate-900 hover:text-indigo-600 transition-colors uppercase">
              YOU SUN JU
            </a>
          </div>
          
          <nav className="hidden lg:flex items-center gap-8 text-xs font-mono uppercase tracking-widest text-slate-500 font-bold">
            <a href="#about" className="hover:text-indigo-600 transition-colors flex flex-col items-center">
              <span className="text-[9px] text-slate-300">01</span> ABOUT
            </a>
            <a href="#expertise" className="hover:text-indigo-600 transition-colors flex flex-col items-center">
              <span className="text-[9px] text-slate-300">02</span> EXPERTISE
            </a>
            <a href="#works" className="hover:text-indigo-600 transition-colors flex flex-col items-center">
              <span className="text-[9px] text-slate-300">03</span> SELECTED WORKS
            </a>
            <a href="#cushion-lab" className="hover:text-indigo-600 transition-colors flex flex-col items-center">
              <span className="text-[9px] text-slate-300">04</span> LAB
            </a>
            <a href="#insights" className="hover:text-indigo-600 transition-colors flex flex-col items-center">
              <span className="text-[9px] text-slate-300">05</span> INSIGHTS
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => setPrintCvMode(true)}
              className="px-4 py-2 border border-slate-200 bg-white hover:bg-slate-950 hover:text-white hover:border-slate-950 text-xs font-mono font-bold uppercase tracking-wider rounded-lg transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <FileText className="w-4 h-4 text-indigo-500" /> PDF CV
            </button>
          </div>
        </div>
      </header>

      {/* 2. Hero Section (Inspiration: KAELI bold display with Professional Polish styling) */}
      <section id="about" className="max-w-7xl mx-auto px-6 md:px-12 pt-12 md:pt-20 pb-16">
        <div className="border-b border-slate-200 pb-16">
          
          {/* Big Typography Brand Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <h1 className="text-7xl sm:text-8xl md:text-9xl font-display font-black tracking-tighter text-slate-900 leading-none select-none">
                Sunju
              </h1>
              <p className="text-xl md:text-2xl font-display font-medium text-slate-500 tracking-tight leading-snug">
                초등 보건교사 · 학교보건, 응급관리, 안전 교육의 체계화
              </p>
            </div>

            {/* Profile circular graphic avatar with custom healthcare SVG */}
            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <div className="relative w-44 h-44 rounded-full border-4 border-white p-2 bg-slate-100/80 shadow-md flex items-center justify-center overflow-hidden">
                <svg viewBox="0 0 100 100" className="w-full h-full text-slate-800 opacity-95">
                  <circle cx="50" cy="38" r="16" fill="currentColor" opacity="0.1" />
                  <path d="M50,18 C40,18 36,24 36,34 C36,44 42,48 50,48 C58,48 64,44 64,34 C64,24 60,18 50,18 Z" fill="currentColor" />
                  <path d="M50,54 C32,54 22,64 22,78 L78,78 C78,64 68,54 50,54 Z" fill="currentColor" />
                  {/* Clean nursing cross in indigo-500 to match the theme accent */}
                  <rect x="42" y="32" width="16" height="4" fill="#6366f1" transform="rotate(90, 50, 34)" />
                  <rect x="42" y="32" width="16" height="4" fill="#6366f1" />
                </svg>
                <div className="absolute bottom-2 bg-indigo-600 text-white text-[9px] font-mono px-2 py-0.5 rounded-full uppercase tracking-widest font-bold shadow-sm">
                  YOU SUN JU
                </div>
              </div>
            </div>
          </div>

          {/* Intro status badges and quick content grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-12 border-t border-slate-200/50">
            <div className="space-y-1 bg-white border border-slate-100 p-4 rounded-xl shadow-sm">
              <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-widest block">[ 소속학교 ]</span>
              <p className="text-sm font-sans font-semibold text-slate-800">서울청덕초등학교</p>
            </div>
            <div className="space-y-1 bg-white border border-slate-100 p-4 rounded-xl shadow-sm">
              <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-widest block">[ 활동가능 ]</span>
              <div className="flex items-center gap-1.5 pt-0.5">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                <p className="text-sm font-sans font-semibold text-slate-800">Active Duty 2026</p>
              </div>
            </div>
            <div className="space-y-1 bg-white border border-slate-100 p-4 rounded-xl shadow-sm">
              <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-widest block">[ 학력 및 면허 ]</span>
              <p className="text-sm font-sans font-semibold text-slate-800">가톨릭대 간호학 • 간호사 면허</p>
            </div>
            <div className="space-y-1 bg-white border border-slate-100 p-4 rounded-xl shadow-sm">
              <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-widest block">[ 연락방법 ]</span>
              <button 
                onClick={copyEmail}
                className="text-xs font-mono font-bold text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1.5 text-left cursor-pointer pt-0.5 transition-colors"
                id="copy-email-hero"
              >
                a39367162@gmail.com <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Elegant short description paragraph */}
          <div className="mt-12 max-w-4xl text-slate-600 font-sans text-sm md:text-base leading-relaxed tracking-tight space-y-4 font-medium">
            <p>
              서울청덕초등학교에서 근무 중인 보건교사 <strong>유선주</strong>입니다. 매일 수많은 학생들이 방문하는 보건실 현장에서 학생 건강 사정 및 즉각적인 수준별 처치로 아이들의 안전을 사수하고, 보건 수탁 예산 품의와 대단위 단체 결핵검진 등의 복잡다단한 행정을 치밀하게 정비합니다.
            </p>
            <p>
              특히, 학부모와 교직원의 오해를 풀고 안도를 더하는 고유의 <strong>쿠션어(Cushion Speech)</strong> 정서 소통을 체득화하여 불필요한 민원을 저지하고 신뢰도를 증강시키는 데 최선을 다합니다. 나아가 최신 AI 프롬프트와 Cursor 개발 스크립트 도구를 독자 탐구하며 반복 행정을 속 시원히 자동화해, 확보된 에너지를 한 명의 아동과 눈을 더 마주치는 진짜 '치료의 마중물'로 돌리겠다는 개선적 원칙을 지니고 움직입니다.
            </p>
          </div>

        </div>
      </section>

      {/* 3. "My Expertise" Grid Section (Inspiration: Geometric lines column layouts with Professional Polish styling) */}
      <section id="expertise" className="max-w-7xl mx-auto px-6 md:px-12 py-16 scroll-mt-20">
        <div className="space-y-12">
          
          <div className="space-y-3">
            <span className="text-[10px] font-mono text-indigo-600 font-bold uppercase tracking-widest block">[ CORE COMPETENCIES ]</span>
            <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight text-slate-900">
              My Expertise
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 border-t border-slate-200 pt-8">
            {expertises.map((exp) => (
              <div 
                key={exp.id} 
                className="space-y-6 flex flex-col justify-between p-8 border border-slate-200 rounded-2xl bg-white hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-50/40 transition-all duration-300"
              >
                <div className="space-y-4">
                  {/* Custom animated geometric SVG - utilizing indigo text color */}
                  <div className="flex justify-start text-indigo-600">
                    <GeometricalIcon type={exp.svgType} />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-xl md:text-2xl font-display font-bold text-slate-900 tracking-tight">
                      {exp.title}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed font-sans font-semibold">
                      {exp.subtitle}
                    </p>
                  </div>

                  <div className="border-t border-slate-100 pt-4 space-y-3 font-sans text-xs text-slate-500 leading-relaxed font-medium">
                    <p><strong className="text-slate-800">• {exp.bulletTitle1}:</strong> {exp.bulletDesc1}</p>
                    <p><strong className="text-slate-800">• {exp.bulletTitle2}:</strong> {exp.bulletDesc2}</p>
                    <p><strong className="text-slate-800">• {exp.bulletTitle3}:</strong> {exp.bulletDesc3}</p>
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    onClick={() => {
                      if (exp.id === "student-health") {
                        const target = caseStudies.find(c => c.id === "emergency-case");
                        if (target) setSelectedCaseStudy(target);
                      } else if (exp.id === "school-operations") {
                        const target = caseStudies.find(c => c.id === "ops-automation");
                        if (target) setSelectedCaseStudy(target);
                      } else {
                        const target = caseStudies.find(c => c.id === "class-teaching");
                        if (target) setSelectedCaseStudy(target);
                      }
                    }}
                    className="group inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wide text-indigo-600 hover:text-indigo-800 transition-colors cursor-pointer"
                  >
                    {exp.linkText} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. Selected Work Showcase (Inspiration: Lightspeed, Horizon clean card layout with Professional Polish styling) */}
      <section id="works" className="max-w-7xl mx-auto px-6 md:px-12 py-16 scroll-mt-20">
        <div className="space-y-12">
          
          <div className="space-y-3">
            <span className="text-[10px] font-mono text-indigo-600 font-bold uppercase tracking-widest block">[ SELECTED PROJECTS & HISTORIES ]</span>
            <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight text-slate-900">
              Selected Works
            </h2>
          </div>

          <div className="space-y-12">
            {caseStudies.map((cs) => (
              <div 
                key={cs.id}
                style={{ background: cs.backgroundGradient }}
                className="w-full rounded-2xl border border-slate-200 overflow-hidden flex flex-col md:flex-row shadow-sm hover:border-indigo-200 transition-all hover:shadow-xl hover:shadow-indigo-50/20 relative"
              >
                {/* Text Content block (Left or Right) */}
                <div className="flex-1 p-8 md:p-12 flex flex-col justify-between space-y-8 bg-white/90 backdrop-blur-md">
                  <div className="space-y-4">
                    <span className="text-[10px] font-mono font-extrabold tracking-widest text-indigo-700 bg-indigo-50 border border-indigo-100 px-3.5 py-1 rounded-full shadow-sm">
                      {cs.category}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-display font-extrabold tracking-tight text-slate-900 mt-2">
                      {cs.title}
                    </h3>
                    <p className="text-slate-500 font-sans text-xs leading-relaxed font-bold">
                      {cs.subtitle}
                    </p>
                    <p className="text-slate-600 font-sans text-xs md:text-sm leading-relaxed pt-2 font-medium">
                      {cs.description}
                    </p>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <button
                      onClick={() => setSelectedCaseStudy(cs)}
                      className="inline-flex items-center gap-1.5 px-5 py-3 rounded-lg bg-indigo-600 border border-indigo-600 text-white hover:bg-slate-950 hover:border-slate-950 text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer shadow-md shadow-indigo-100 active:scale-95 text-center"
                    >
                      View Case Study <ArrowUpRight className="w-4 h-4" />
                    </button>
                    
                    <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-widest">
                      [ Period: {cs.period} ]
                    </span>
                  </div>
                </div>

                {/* Aesthetic Graphic Side column (Right) */}
                <div className="flex-1 min-h-[220px] md:min-h-full flex items-center justify-center relative p-8 md:p-12 overflow-hidden bg-white/10 select-none">
                  {cs.imageTheme === "orange-bubbles" && (
                    <div className="relative w-full max-w-xs h-40 flex items-center justify-center">
                      <div className="w-24 h-24 rounded-full bg-orange-400/20 blur-xl absolute -top-5 -left-5 animate-pulse" />
                      <div className="w-28 h-28 rounded-full bg-amber-300/30 blur-xl absolute -bottom-5 -right-5 animate-pulse" />
                      <div className="w-20 h-20 rounded-full border border-orange-400 absolute flex items-center justify-center">
                        <div className="w-14 h-14 rounded-full border border-dashed border-orange-500 flex items-center justify-center">
                          <Check className="w-6 h-6 text-orange-600" />
                        </div>
                      </div>
                      <div className="w-32 h-32 rounded-full border border-dotted border-orange-300 absolute rotate-45" />
                      <div className="absolute top-1/2 left-12 text-[10px] font-mono bg-white border border-slate-200 px-2 py-0.5 rounded-lg shadow-sm text-orange-600 font-bold">누락율 0%</div>
                    </div>
                  )}

                  {cs.imageTheme === "blue-circles" && (
                    <div className="relative w-full max-w-xs h-40 flex items-center justify-center">
                      <div className="w-24 h-24 rounded-full bg-blue-300/35 absolute -top-4 -right-2 animate-bounce duration-1000" />
                      <div className="w-16 h-16 rounded-full bg-sky-200/40 absolute -bottom-4 -left-2" />
                      {/* Geometric intersecting rings drawing like BrightPath mockup */}
                      <svg viewBox="0 0 100 100" className="w-24 h-24 text-blue-600" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <circle cx="50" cy="50" r="30" />
                        <circle cx="50" cy="50" r="20" strokeDasharray="3 3" />
                        <circle cx="50" cy="50" r="10" />
                      </svg>
                      <div className="absolute bottom-4 right-1/4 text-[10px] font-mono bg-white border border-slate-200 px-2 py-0.5 rounded-lg shadow-sm text-blue-600 font-bold">쿠션 프로토콜</div>
                    </div>
                  )}

                  {cs.imageTheme === "blue-waves" && (
                    <div className="relative w-full max-w-xs h-40 flex items-center justify-center">
                      {/* Intersecting wave lines */}
                      <svg viewBox="0 0 100 40" className="w-full text-sky-500" fill="none" stroke="currentColor" strokeWidth="1">
                        <path d="M 0,20 Q 25,5 50,20 T 100,20" />
                        <path d="M 0,25 Q 25,10 50,25 T 100,25" opacity="0.6" />
                        <path d="M 0,15 Q 25,0 50,15 T 100,15" opacity="0.4" />
                      </svg>
                      <div className="absolute top-6 left-1/3 text-[10px] font-mono bg-white border border-slate-200 px-2 py-0.5 rounded-lg shadow-sm text-sky-600 font-bold">체험 아동 보건</div>
                    </div>
                  )}

                  {cs.imageTheme === "teal-windmills" && (
                    <div className="relative w-full max-w-xs h-40 flex items-center justify-center">
                      {/* Floating paper-plane or diamond grids */}
                      <div className="w-16 h-16 bg-teal-400/20 rotate-45 border border-teal-500 absolute flex items-center justify-center">
                        <div className="w-8 h-8 bg-teal-400/20 border border-dashed border-teal-500" />
                      </div>
                      <div className="w-20 h-20 border border-dotted border-teal-300 absolute" />
                      <div className="absolute bottom-4 left-6 text-[10px] font-mono bg-white border border-slate-200 px-2 py-0.5 rounded-lg shadow-sm text-teal-600 font-bold">텍스트 튜닝 완성</div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. Our unique Cushion Comm and AI Lab widget */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 scroll-mt-20">
        <CushionLab />
      </section>

      {/* 6. Insights & Articles (Inspiration: "Insights" big displays in screenshot with Professional Polish styling) */}
      <section id="insights" className="max-w-7xl mx-auto px-6 md:px-12 py-16 border-t border-slate-200 scroll-mt-20">
        <div className="space-y-12">
          
          <div className="space-y-3">
            <span className="text-[10px] font-mono text-indigo-600 font-bold uppercase tracking-widest block">[ HEALTHCARE REFLECTIONS ]</span>
            <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight text-slate-900">
              Insights
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {insights.map((insight) => (
              <div 
                key={insight.id} 
                className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-6 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-50/40 transition-all duration-300 relative"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 font-bold uppercase tracking-widest">
                    <span className="text-indigo-600">{insight.category}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-slate-400" /> {insight.readTime}</span>
                  </div>
                  <h3 className="text-lg font-serif font-bold text-slate-900 hover:text-indigo-600 transition-colors line-clamp-2 leading-snug">
                    {insight.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans font-medium line-clamp-3">
                    {insight.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                  <span className="text-[10px] font-mono text-slate-400 font-bold">{insight.date}</span>
                  <button
                    onClick={() => setSelectedInsight(insight)}
                    className="text-xs font-mono font-bold text-indigo-600 hover:text-indigo-800 transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    Read Essay <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>



      {/* 8. Footer Section with Huge Typography */}
      <footer className="bg-slate-950 text-white pt-20 pb-12 mt-20 relative overflow-hidden">
        
        {/* Decorative Grid vector grid in dark BG */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_0.05px,transparent_0.05px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-16">
          
          {/* Main Footer columns Info */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-slate-800 pb-16">
            
            <div className="md:col-span-12 lg:col-span-5 space-y-4">
              <span className="text-indigo-400 font-mono text-xs font-bold uppercase tracking-widest block">[ CURRENT STATUS ]</span>
              <p className="text-3xl font-display font-black tracking-tight text-white leading-tight">
                따뜻한 지혜와 스마트한 자동화로 안전한 학교를 보장합니다.
              </p>
              <div className="flex items-center gap-2 pt-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-mono text-slate-400">{contactInfo.location}</span>
              </div>
            </div>

            <div className="md:col-span-6 lg:col-span-3 space-y-3 font-sans text-xs text-slate-400">
              <span className="text-slate-500 font-mono text-xs font-bold uppercase tracking-widest block">[ 메뉴 바로가기 ]</span>
              <ul className="space-y-2 font-medium">
                <li><a href="#about" className="hover:text-indigo-400 transition-colors">01. About</a></li>
                <li><a href="#expertise" className="hover:text-indigo-400 transition-colors">02. Expertise</a></li>
                <li><a href="#works" className="hover:text-indigo-400 transition-colors">03. Selected Works</a></li>
                <li><a href="#cushion-lab" className="hover:text-indigo-400 transition-colors">04. Cushion Lab</a></li>
                <li><a href="#insights" className="hover:text-indigo-400 transition-colors">05. Insights</a></li>
              </ul>
            </div>

            <div className="md:col-span-6 lg:col-span-4 space-y-4">
              <span className="text-slate-500 font-mono text-xs font-bold uppercase tracking-widest block">[ EMAIL CONTACT ]</span>
              <p className="text-sm font-sans text-slate-300 font-medium leading-relaxed">
                의무적 보건 제휴, 자동화 협업 제안 및 질의사안 기쁜 마음으로 환영합니다.
              </p>
              <div className="pt-2">
                <button 
                  onClick={copyEmail}
                  className="w-full py-3.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white transition-all text-xs font-mono font-bold uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-indigo-900/30 active:scale-95 border-0"
                  id="copy-email-footer"
                >
                  <Mail className="w-4 h-4 text-white" /> {contactInfo.email}
                </button>
              </div>
            </div>

          </div>

          {/* Huge typography signature block matching bottom "Kaeli" */}
          <div className="text-center pt-8">
            <h2 className="text-[12vw] sm:text-[14vw] md:text-[16vw] font-display font-black tracking-tighter leading-none text-slate-900/70 select-none uppercase opacity-40">
              SUNJU
            </h2>
          </div>

          {/* Copyright system details */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-mono text-slate-500">
            <div>
              © 2026 You Sun-ju Portfolio. All rights reserved. Created for Github & Vercel deployment.
            </div>
            
            <div className="flex gap-4">
              <span>Theme: Professional Polish Indigo + Slate</span>
              <span>Built with React + Vite</span>
            </div>
          </div>

        </div>
      </footer>

      {/* Copy Email toast alert */}
      <AnimatePresence>
        {showEmailToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 bg-indigo-600 text-white px-5 py-4 rounded-lg shadow-2xl shadow-indigo-200/50 font-mono text-xs font-bold flex items-center gap-2.5 border-0"
          >
            <Check className="w-4 h-4 text-white stroke-[3px]" /> Simple & Quick! 이메일 주소가 주소창에 복사되었습니다!
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modals for Details Content */}
      <AnimatePresence>
        {selectedCaseStudy && (
          <CaseStudyDetailModal 
            caseStudy={selectedCaseStudy} 
            onClose={() => setSelectedCaseStudy(null)} 
          />
        )}
        {selectedInsight && (
          <InsightDetailModal 
            insight={selectedInsight} 
            onClose={() => setSelectedInsight(null)} 
          />
        )}
      </AnimatePresence>

    </div>
  );
}
