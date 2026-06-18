import { motion } from "motion/react";

interface GeometricalIconProps {
  type: "spiral" | "burst" | "bento";
}

export default function GeometricalIcon({ type }: GeometricalIconProps) {
  if (type === "spiral") {
    // Elegant line rings/spiral drawing from the image
    return (
      <div className="relative w-24 h-24 flex items-center justify-center text-neutral-800">
        <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.2">
          {/* Symmetrical spiral arcs */}
          <motion.path 
            d="M 50,55 A 25,25 0 0,1 25,30 A 25,25 0 0,1 50,5 A 25,25 0 0,1 75,30" 
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
          <motion.path 
            d="M 50,45 A 25,25 0 0,0 75,70 A 25,25 0 0,0 50,95 A 25,25 0 0,0 25,70" 
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
          />
          <motion.circle 
            cx="50" 
            cy="50" 
            r="12" 
            strokeDasharray="2 2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.5 }}
            transition={{ duration: 1 }}
          />
          {/* Extra intersecting design lines matching the screenshot */}
          <line x1="10" y1="50" x2="90" y2="50" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.3" />
          <line x1="50" y1="10" x2="50" y2="90" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.3" />
        </svg>
      </div>
    );
  }

  if (type === "burst") {
    // Sharp radiating lines structure from the image
    const linesCount = 18;
    return (
      <div className="relative w-24 h-24 flex items-center justify-center text-neutral-800">
        <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="1">
          {Array.from({ length: linesCount }).map((_, i) => {
            const angle = (i * 180) / linesCount;
            // Draw neat converging lines matching design-system icon in mockup
            const rad = (angle * Math.PI) / 180;
            const x1 = 50 - 35 * Math.cos(rad);
            const y1 = 50 - 35 * Math.sin(rad);
            const x2 = 50 + 35 * Math.cos(rad);
            const y2 = 50 + 35 * Math.sin(rad);
            return (
              <motion.line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease: "easeOut", delay: i * 0.04 }}
              />
            );
          })}
          {/* Thin concentric guiding circle */}
          <circle cx="50" cy="50" r="20" strokeWidth="0.5" strokeDasharray="2 3" opacity="0.4" />
        </svg>
      </div>
    );
  }

  // Nested high-end bento line boxes from the image
  return (
    <div className="relative w-24 h-24 flex items-center justify-center text-neutral-800">
      <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.2">
        {/* Outer Rect */}
        <motion.rect 
          x="15" 
          y="15" 
          width="50" 
          height="50" 
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 1 }}
        />
        {/* Mid Overlapping Rect */}
        <motion.rect 
          x="40" 
          y="40" 
          width="45" 
          height="45" 
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        />
        {/* Inner Rect */}
        <motion.rect 
          x="60" 
          y="60" 
          width="20" 
          height="20" 
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        />
        <line x1="15" y1="15" x2="85" y2="85" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.3" />
      </svg>
    </div>
  );
}
