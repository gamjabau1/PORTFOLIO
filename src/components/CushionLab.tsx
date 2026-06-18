import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, ArrowRight, Check, Send, AlertTriangle, FileText, Smartphone } from "lucide-react";

interface PresetMessage {
  id: string;
  source: string;
  situation: string;
  target: string;
  fearPoint: string;
  parentTone: string;
  colleagueTone: string;
  draftTone: string;
  explanation: string;
}

const presetMessages: PresetMessage[] = [
  {
    id: "medication-request",
    source: "아이가 천식인데 약은 알아서 먹여주세요. 학교 보건실에 맡깁니다.",
    situation: "학부모의 과도한 상비약 복용 대리 요청",
    target: "보호자 (안내 및 동의서 징구)",
    fearPoint: "소아 복용 지침 누락 및 임의 복용 시 약물 오남용/과민반응 책임 소재",
    parentTone: "학부모님, 안녕하십니까. 청덕초 보건교사 유선주입니다. 소중한 자녀의 안전한 학교 생활과 천식 완화를 위해 보건실에서는 세심하게 약품 보완 조치를 시행하고 있습니다. 다만 아동의 연령과 컨디션에 따른 임의 복용 위험을 예방하기 위해, 번거로우시겠지만 처방전 사본과 함께 동봉된 '상비약 위탁 보관 및 대복 동의서' 양식을 작성하셔서 송부해 주시면, 적법한 안전 지침에 따라 보건교사의 의학적 관리 하에 가장 안전이 보장된 복용을 집행하여 보살피겠습니다. 늘 협조해 주셔서 감사드립니다.",
    colleagueTone: "[보건실 수탁 의약품 배포 지침 협조 안내]\n\n선생님, 늘 학급 안전관리에 온 힘을 다해 주셔서 깊이 감사드립니다. 보건실 위탁 의약품 복용과 관련하여 교실 내 안전 사고 예방을 위한 기준을 송부해 드립니다. 처방전이 없는 소아 임의 복용 약물(천식 상비약, 정밀 진통제 등) 투약은 반드시 학부모 안심 동의서를 수취한 후 보건교사 지도 하에 보건실에서 투약됨이 원칙입니다. 학급 내 관련 학생이 있는 경우, 첨부된 동의안을 보호자께 안내해 회신을 도출해 주시길 가볍게 요청 기원합니다.",
    draftTone: "[기안 품의 서안: 교내 요보호 학생 수탁 의약품 안전 관리체계 수립 계획]\n\n1. 추진 목적: 학교보건법에 의거한 요보호 학생(천식, 소아당뇨 등)의 관리 공란 해소 및 의약품 대리 투약에 따른 일차 보건 오결재 리스크 소거\n2. 주요 발의 사안:\n  가. 보호자 명의 의약품 보관 위탁동의서 징구 프로세스 제도화\n  나. 보건실 내 전용 안심 수납고 설치 및 상치 보건 비축\n3. 행정 요청 사항: 담임 및 관리자 연계 비상 연락망 연동 승인 요청",
    explanation: "의학적 책임을 규정에 근거해 따뜻하지만 엄격하게 설명(쿠션 표현)하여 동의서 수취율을 높입니다."
  },
  {
    id: "fever-notice",
    source: "애가 열나는데 일단 교실에 보낼게요. 보건실에서 재우던가 열 나면 전화주세요.",
    situation: "유행성 감염병 의심 아동의 무방비 등교 통보",
    target: "보호자 (등교 중지 권고)",
    fearPoint: "학급 내 대규모 감염 확산 및 학부모 민원 폭주",
    parentTone: "지환 어머님, 안녕하세요. 청덕초 보건교사 유선주입니다. 오늘 지환이가 아침부터 미열과 컨디션 저하가 있어 어머님께서 직장에서 일하시면서도 마음이 정말 많이 조마조마하고 걱정스러우셨을 거라 헤아려집니다. 아동의 회복과 학급 친구들의 유행성 감염병 예방(학교 안전 보건법 적용)을 위해 발열 증상이 있는 상태에서는 가정 내 편안한 가료와 안정이 최우선 권장됩니다. 등교 대신 가정 안정을 취하시는 경우에도 '병가 결석 안심 소명 증빙서류'를 구비하시면 정규 출석 카드로 꼼꼼히 인정받으실 수 있도록 담임 선생님과 제가 연계 조치하겠습니다. 지환이가 안심하고 쉴 수 있게 조력해 주시면 대단히 경청해 모시겠습니다.",
    colleagueTone: "[학급 내 고열 및 의심 독감 증상 아동 발생 관련 보건 지원 요청]\n\n선생님, 고된 학급 운영에 늘 헌신해 주셔서 고개 숙여 감사 모십니다. 현재 학급 아동 중 기침 및 열 보균 증상자가 있을 시 바로 보건 마스크를 착용시킨 후, 보건교사 사정 진단을 위해 보건실로 즉각 이동 지도 협조를 앙망합니다. 등교 가료를 위한 출석 인정 관련 가정통신문 양식을 하단 링크로 배부하오니 조회 시간 중 공유 부탁드립니다.",
    draftTone: "[기안안: 교내 전염 감염 질환 신속 감지 및 안도 등교 중단 가이드 보급]\n\n1. 제안 이유: 코로나 및 계절성 인플루엔자 이중 유행에 의거 교실 방역 리스크 조기 봉쇄\n2. 조치 계획:\n  가. 전 세대 가정 연동 스마트 비접촉 발열 실태 보고망 기획\n  나. 출석 조치 인정 가정통신문 워딩 쿠션화 및 자동 서류 수집 링크 배포\n3. 기대 효과: 불만 보호자 상담 리스크의 행정 완화 작용 및 전사적 안도 장막 구축",
    explanation: "등교 가료 시 출석 인정을 위한 소명 절차 등의 혜택을 함께 명시하여 보호자의 자발적 동참을 끌어냅니다."
  },
  {
    id: "shirk-check",
    source: "결핵 검진 서명하라는 종이 바쁜데 왜 자꾸 내라고 하나요.",
    situation: "바쁜 교직원의 보건 감사 서류 작성 거부 및 독촉 불만",
    target: "동료 교직원 (독려 연락)",
    fearPoint: "법정 검진 누락 시 정기 보건 감사 지적 및 학교 과태료 처분",
    parentTone: "선생님, 늘 산더미 같은 학급 행정과 수업 개발에 얼마나 노고가 많으십니까. 하루에도 수십 번씩 쏟아지는 안내 공문 와중에 보건실의 잠복결핵 검진 서명까지 겹쳐 피로도가 가중되셨을 거라 송구스럽고 정말 분주하신 사정을 온전히 깊이 이해합니다. 본 검진은 교육청 감사와 학교보건법에 따른 필수 법정 의무 수렴 규정이어서, 다소 성가시더라도 선생님을 위해 꼭 확보되어야 하는 안전 서명입니다. 교무 지원 포털 내 서명란에 3초만 클릭 점유해 주시면 영수증 정리는 제가 일절 대행해 행정실로 투명 이송하겠습니다. 늘 보건실을 도와주셔서 마음 깊이 든든합니다.",
    colleagueTone: "[교직원 결핵 검진 결과 및 증빙 서명부 최종 취합 최종 리마인드]\n\n선생님, 과중한 교무로 노고가 깊으십니다. 교육청 정기 점검에 대비해 아직 검사 증빙서 및 서명란 작성이 어려우셨던 선생님께서는 내부 협업 메신저의 '잠복결핵 원클릭 동의 시트'를 확인해 주시어 이번 주 금요일까지 회신 완수 지원을 앙망합니다. 기한 누락 시 감사 상환에 무거운 소명이 수반되오니 세심히 귀중한 점검 부탁드립니다.",
    draftTone: "[기안안: 교직원 법정 결핵 검진 실적 수집 효율화 및 예산 집행 완결 건]\n\n1. 관련 근거: 학교보건법 제12조의 3 (교직원의 건강검사 등)\n2. 처리 실적:\n  가. 대상 교직원 기한 내 100% 검사 제출 완료\n  나. 수기 서명 마감 수취 프로세스를 전산 링크로 대체하여 업무 점유율 1.5MD 절감\n3. 예산 처리: 자격 유선 지증 영수 지출 정합 여부 판정 완수 및 행정 정비 종결",
    explanation: "상대의 바쁜 사정을 격하게 공감해 주는 쿠션어로 분노를 정화한 뒤, 3초 클릭 등 행동 장벽을 낮추어 줍니다."
  }
];

export default function CushionLab() {
  const [selectedPreset, setSelectedPreset] = useState<PresetMessage>(presetMessages[0]);
  const [customText, setCustomText] = useState("");
  const [activeTone, setActiveTone] = useState<"parent" | "colleague" | "draft">("parent");
  const [isTranslating, setIsTranslating] = useState(false);
  const [currentResult, setCurrentResult] = useState(presetMessages[0].parentTone);
  const [showCopied, setShowCopied] = useState(false);

  const handleSelectPreset = (preset: PresetMessage) => {
    setSelectedPreset(preset);
    setCustomText("");
    setIsTranslating(true);
    setTimeout(() => {
      setIsTranslating(false);
      const toneMap = {
        parent: preset.parentTone,
        colleague: preset.colleagueTone,
        draft: preset.draftTone
      };
      setCurrentResult(toneMap[activeTone]);
    }, 600);
  };

  const handleToneChange = (tone: "parent" | "colleague" | "draft") => {
    setActiveTone(tone);
    setIsTranslating(true);
    setTimeout(() => {
      setIsTranslating(false);
      const toneMap = {
        parent: selectedPreset.parentTone,
        colleague: selectedPreset.colleagueTone,
        draft: selectedPreset.draftTone
      };
      setCurrentResult(toneMap[tone]);
    }, 500);
  };

  const handleCustomTranslate = () => {
    if (!customText.trim()) return;
    setIsTranslating(true);
    setTimeout(() => {
      setIsTranslating(false);
      // Generative simulation for custom text using smart cushion patterns
      const customOutput = transformToCustomCushion(customText, activeTone);
      setCurrentResult(customOutput);
    }, 800);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(currentResult);
    setShowCopied(true);
    setTimeout(() => setShowCopied(false), 2000);
  };

  // Helper simulated translator for custom texts
  const transformToCustomCushion = (text: string, tone: string) => {
    if (tone === "parent") {
      return `어머님(아버님), 안녕하세요. 청덕초 보건교사 유선주입니다. 오늘 소중한 자녀의 소식에 깜짝 놀라 시고 마음이 많이 쓰이셨을 것 같습니다. 다치거나 아픈 부분에 대해 보건실에서 가장 안심할 수 있는 청정 지침에 의거 정성껏 응급처치와 다독임을 진행하였습니다. 가정 복귀 후에도 엄마, 아빠의 세심한 눈길과 다정한 안도가 있다면 아이의 회복 속도가 한층 더 가속화될 것으로 믿습니다. 혹시 복용할 서식이나 추후 요보호 공제 관련 문의는 언제나 보건실(내선 102)로 편하게 문의해주십시오. 정성을 다해 조력하겠습니다. 늘 보건 협력에 앞장서 주셔서 감사드립니다.`;
    } else if (tone === "colleague") {
      return `선생님, 환절기 과중한 학급 관리와 학생 교육 지도로 얼마나 고단함이 크시겠습니까. 바쁜 행정 공문 일과 중에 보건실 건까지 번거로움을 보태어 무거운 리마인드를 드리게 되어 송구스럽고 깊은 배려를 실감합니다. 학교 안전 점검과 법정 보건 준수 지침 적용을 위한 서류 확인 관련해 번거로우시겠지만 이번 금요일 일과 내에 가볍게 체크해 주시길 안심 부탁드립니다. 교직원 안전을 위한 3초 전산 서식 작성이오니, 바쁜 손길 잠시만 귀하게 나누어 주시면 깊이 사정 정리하여 신기루처럼 완성하겠습니다. 늘 따뜻한 협조에 감사드립니다.`;
    } else {
      return `[기안안: 교내 보건 행정 소통 간소화 및 스마트 안심 전산망 완성 계획]\n\n1. 제안 개요: 수기 장부 대인 수취 리스크 소거 및 학교보건 규정 부합 가치 정비\n2. 세부 지표:\n  가. 의학 처치 전례 정밀 기록의 디지털 클라우드 보안 연동화\n  나. 교직원-학부모 긴밀 대조 쿠션 가이드북 배포 및 민원 발생 우려 제로화 유치\n3. 기대 효과: 교무 만족도 기조 도모 및 아동의 골든타임 관리 안전 기강 확보`;
    }
  };

  return (
    <div id="cushion-lab" className="w-full bg-white border border-slate-200 shadow-sm p-6 md:p-8 rounded-2xl relative overflow-hidden">
      {/* Decorative Blueprint grid in background */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row gap-8">
        
        {/* Left Interactive Control column */}
        <div className="flex-1 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-indigo-600 text-white rounded-full text-[10px] tracking-widest uppercase font-mono font-bold">
              <Sparkles className="w-3 h-3 text-yellow-300 animate-pulse fill-yellow-300" /> AI & Digital Automation
            </div>
            <h3 className="font-display font-bold text-2xl text-slate-900 tracking-tight">
              AI 보건 소통 쿠션어 및 서식 다듬기 연구실
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed font-sans font-medium">
              유선주 보건교사의 특기인 **상황 안심 조절 소통(쿠션어)**과 **학교 보건 행정서식의 공문식 정비**를 눈으로 체감하는 실시간 스마트 변환 시뮬레이터입니다.
            </p>
          </div>

          {/* Preset Picker */}
          <div className="space-y-2">
            <label className="text-xs font-mono text-slate-400 font-extrabold block uppercase tracking-wider">
              [ 1단계 ] 실제로 발생하는 예기치 못한 원문의 거친 사안 선택
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {presetMessages.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => handleSelectPreset(preset)}
                  className={`p-3 text-left rounded-xl transition-all border text-xs flex flex-col justify-between h-20 cursor-pointer ${
                    selectedPreset.id === preset.id
                      ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-100"
                      : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300"
                  }`}
                  id={`preset-${preset.id}`}
                >
                  <span className={`font-mono scale-95 origin-left tracking-wider font-bold ${selectedPreset.id === preset.id ? "text-indigo-200" : "text-slate-400"}`}>
                    {preset.id === "medication-request" ? "Case 01. 위탁 약제" : preset.id === "fever-notice" ? "Case 02. 유행성 발열" : "Case 03. 검진 독촉"}
                  </span>
                  <span className="font-sans font-bold line-clamp-2 leading-snug mt-1 text-[11px]">
                    "{preset.source}"
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Custom rough text area */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-mono text-slate-400 font-extrabold block uppercase tracking-wider">
                혹은 직접 거친 상황의 원문 일방 텍스트 기입하기
              </label>
              {customText && (
                <button 
                  onClick={() => setCustomText("")}
                  className="text-[10px] font-mono hover:underline text-rose-500 font-bold"
                >
                  Clear
                </button>
              )}
            </div>
            <div className="relative">
              <textarea
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="예: '열나는데 약 먹여서 교실 보내둡니다.', '일 바쁜데 보건 감사 엑셀 꼭 채워내야 하나요?'"
                className="w-full h-24 bg-white border border-slate-200 rounded-xl p-3 text-xs placeholder-slate-300 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors resize-none font-sans font-medium"
              />
              {customText.trim() && (
                <button
                  onClick={handleCustomTranslate}
                  className="absolute bottom-2.5 right-2.5 bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-lg flex items-center gap-1 text-[10px] uppercase font-mono tracking-wider transition-all font-bold cursor-pointer"
                >
                  <Send className="w-3 h-3" /> Transform
                </button>
              )}
            </div>
          </div>

          {/* Prompt Variable Diagnostics Box */}
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 font-mono text-[11px] leading-relaxed text-slate-500 space-y-1">
            <div className="text-xs text-slate-800 font-extrabold mb-1.5 flex items-center gap-1">
              <Check className="w-3.5 h-3.5 text-indigo-600 stroke-[3px]" /> You Sun-ju's Custom Multi-Prompt Parameters
            </div>
            <div><span className="text-amber-600 font-bold">SET</span> situation = "{selectedPreset.situation}"</div>
            <div><span className="text-rose-600 font-bold">SET</span> target_recipient = "{selectedPreset.target}"</div>
            <div><span className="text-indigo-600 font-bold">SET</span> primary_fear_point = "{selectedPreset.fearPoint}"</div>
            <div className="pt-1.5 border-t border-slate-200 mt-1.5 text-[10px] leading-relaxed italic text-emerald-600 font-bold">
              * 정밀 분석: {selectedPreset.explanation}
            </div>
          </div>
        </div>

        {/* Right Output column */}
        <div className="flex-1 flex flex-col bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm min-h-[380px]">
          
          {/* Header tabs */}
          <div className="flex border-b border-slate-200 bg-slate-50/70">
            <button
              onClick={() => handleToneChange("parent")}
              className={`flex-1 py-3.5 text-center text-xs font-mono font-bold border-r border-slate-200 flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                activeTone === "parent" ? "bg-white text-indigo-600 border-b-2 border-b-indigo-600" : "text-slate-400 hover:text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" /> 안심 학부모 톤
            </button>
            <button
              onClick={() => handleToneChange("colleague")}
              className={`flex-1 py-3.5 text-center text-xs font-mono font-bold border-r border-slate-200 flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                activeTone === "colleague" ? "bg-white text-indigo-600 border-b-2 border-b-indigo-600" : "text-slate-400 hover:text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" /> 격식 교직원 톤
            </button>
            <button
              onClick={() => handleToneChange("draft")}
              className={`flex-1 py-3.5 text-center text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                activeTone === "draft" ? "bg-white text-indigo-600 border-b-2 border-b-indigo-600" : "text-slate-400 hover:text-slate-600 hover:bg-slate-50"
              }`}
            >
              <FileText className="w-3.5 h-3.5" /> 교육청 기안 톤
            </button>
          </div>

          {/* Simulated Raw input contrast display */}
          <div className="px-4 py-2.5 border-b border-dashed border-rose-100 bg-rose-50/50 text-[11px] text-rose-600 font-sans flex items-center gap-1.5 shrink-0 select-none">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-500" /> 
            <span className="font-extrabold font-mono">DANGER RAW:</span> 
            <span className="truncate italic font-medium">"{customText ? customText : selectedPreset.source}"</span>
          </div>

          {/* Live Output content area */}
          <div className="flex-1 p-5 relative overflow-y-auto max-h-[290px] min-h-[180px] font-sans text-xs md:text-sm leading-relaxed text-slate-800 bg-slate-50/30">
            <AnimatePresence mode="wait">
              {isTranslating ? (
                <motion.div
                  key="loader"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-slate-50/80 flex flex-col justify-center items-center gap-2"
                >
                  <div className="w-6 h-6 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin" />
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold">
                    Applying Cushion-Matrix...
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="whitespace-pre-line font-medium text-slate-700"
                >
                  {currentResult}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Tools panel */}
          <div className="p-4 border-t border-slate-200 bg-slate-50/70 flex justify-between items-center shrink-0">
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400 font-bold">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> COMPREHENSION OK
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={copyToClipboard}
                className="px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold font-mono uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-md active:scale-95 cursor-pointer border-0"
              >
                {showCopied ? "Copied!" : "Copy Styled Text"} <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
