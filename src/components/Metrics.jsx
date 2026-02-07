import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// STRICT User-Defined Palette
const PALETTE = {
  accent1: '#A5D8FF',        // Light Blue
  accent2: '#D0BCFF',        // Light Purple
  accent3: '#B197FC',        // Purple
  lightPrimary: '#3B82F6',   // Blue
  lightPrimaryBG: '#EFF6FF',
  darkPrimaryBG: '#000000',
  darkSecondaryBG: '#404040',
  darkSecondary: '#737373',
  white: '#FFFFFF'
};

// 7 Distinct Colors (Spectrum Gradient derived from Palette: Blue -> White -> Purple)
const SEGMENT_COLORS = [
  '#60A5FA', // Lighter Blue
  '#3B82F6', // Blue (Primary)
  '#2563EB', // Darker Blue
  '#FFFFFF', // White (Center Keystone)
  '#D8B4FE', // Light Purple
  '#C084FC', // Purple
  '#A855F7', // Deep Purple
];

const metrics = [
  {
    id: "01",
    value: "10x",
    label: "Faster Screening",
    desc: "AI parses and ranks 250+ applications per day vs 25 manually."
  },
  {
    id: "02",
    value: "70%",
    label: "Faster Time-to-Hire",
    desc: "Average hiring timeline drops from 42 days to just 12 days."
  },
  {
    id: "03",
    value: "25x",
    label: "More Interview Capacity",
    desc: "AI conducts 200+ automated screening interviews daily vs 8 manual calls."
  },
  {
    id: "04",
    value: "95%",
    label: "Application Completion",
    desc: "Smart application forms reduce candidate drop-off dramatically."
  },
  {
    id: "05",
    value: "89%",
    label: "More Qualified Applications",
    desc: "AI job description optimizer attracts higher-quality candidate pipelines."
  },
  {
    id: "06",
    value: "80%",
    label: "Lower Recruitment Costs",
    desc: "Vs traditional recruiting agencies and multiple software subscriptions."
  },
  {
    id: "07",
    value: "50%",
    label: "Reduction in Bad Hires",
    desc: "AI skills assessment and matching improves hiring accuracy dramatically."
  },
];

export default function Metrics() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section id="metrics" className="py-24 px-4 font-sans relative overflow-hidden flex flex-col items-center"
      style={{ backgroundColor: PALETTE.darkPrimaryBG }}
    >
      {/* Background Blobs (Animated) */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none z-0"
        style={{ background: `radial-gradient(circle, ${PALETTE.lightPrimary}33 0%, transparent 70%)` }}
      />
      <motion.div
        animate={{
          x: [0, -100, 0],
          y: [0, -50, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full blur-[140px] pointer-events-none z-0"
        style={{ background: `radial-gradient(circle, ${PALETTE.accent3}22 0%, transparent 70%)` }}
      />
      <motion.div
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] right-[15%] w-[300px] h-[300px] rounded-full blur-[100px] pointer-events-none z-0"
        style={{ background: `radial-gradient(circle, ${PALETTE.accent1}22 0%, transparent 70%)` }}
      />

      {/* Dot Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.2] pointer-events-none z-0"
        style={{
          backgroundImage: `radial-gradient(${PALETTE.lightPrimary} 1px, transparent 1px)`,
          backgroundSize: '30px 30px'
        }}
      ></div>

      {/* Refined 3D Grid Floor */}
      <motion.div
        animate={{
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 left-[-50%] right-[-50%] h-[500px] pointer-events-none z-0"
        style={{
          background: `
            linear-gradient(transparent, ${PALETTE.lightPrimary}66),
            repeating-linear-gradient(90deg, ${PALETTE.lightPrimary} 0px, ${PALETTE.lightPrimary} 1px, transparent 1px, transparent 50px),
            repeating-linear-gradient(0deg, ${PALETTE.lightPrimary} 0px, ${PALETTE.lightPrimary} 1px, transparent 1px, transparent 50px)
          `,
          transform: 'perspective(600px) rotateX(60deg) translateY(150px)',
        }}
      ></motion.div>

      {/* Header */}
      <div className="text-center mb-12 relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold mb-4" style={{ color: PALETTE.white }}>
          The RecruiterAI Advantage
        </h2>
        <p className="text-sm uppercase tracking-widest" style={{ color: PALETTE.darkSecondary }}>
          Hover over a segment to view details
        </p>
      </div>

      {/* Mobile View: Vertical Cards (Fallback) */}
      <div className="lg:hidden flex flex-col gap-4 w-full max-w-md relative z-10">
        {metrics.map((m, i) => (
          <div key={i} className="flex flex-col p-6 rounded-xl border border-[#333]"
            style={{ backgroundColor: PALETTE.darkSecondaryBG }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shadow-lg"
                style={{ backgroundColor: SEGMENT_COLORS[i], color: i === 3 ? '#000' : '#FFF' }}>
                {m.id}
              </div>
              <div className="text-3xl font-black text-white">{m.value}</div>
            </div>
            <div>
              <div className="text-lg font-bold text-gray-200 mb-1">{m.label}</div>
              <div className="text-sm text-gray-400">{m.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop View: Gear Infographic SVG */}
      <div className="hidden lg:block relative z-10 w-[1000px] h-[650px]">
        {/* The Gear SVG */}
        <GearInfographic
          metrics={metrics}
          hoveredIndex={hoveredIndex}
          setHoveredIndex={setHoveredIndex}
        />

      </div>

    </section>
  );
}

function GearInfographic({ metrics, hoveredIndex, setHoveredIndex }) {
  // Geometry Constants
  const CX = 500;
  const CY = 500; // Center
  const OUTER_R = 400;
  const INNER_R = 250;
  const HUB_R = 160;
  const TOTAL_ANGLE = 180; // Semi-circle
  const SEGMENT_ANGLE = TOTAL_ANGLE / 7;

  // Helper to get coordinates
  const degToRad = (deg) => deg * (Math.PI / 180);

  // Central Gear Hub (Decorative)
  const gearPath = [];
  for (let i = 0; i <= 180; i += (180 / 20)) {
    const r = (i % 20 < 10) ? HUB_R : HUB_R - 20;
    const angle = 180 + i;
    const x = CX + r * Math.cos(degToRad(angle));
    const y = CY + r * Math.sin(degToRad(angle));
    gearPath.push((i === 0 ? 'M' : 'L') + ` ${x} ${y}`);
  }
  gearPath.push(`L ${CX + (HUB_R - 20)} ${CY}`);
  gearPath.push(`L ${CX - (HUB_R - 20)} ${CY}`);
  gearPath.push('Z');

  // Semi-Circle Center Hub (The "Half Circle")
  // Inner decorative hub
  const innerHubR = HUB_R - 50;
  const innerHubPath = `
    M ${CX - innerHubR} ${CY}
    A ${innerHubR} ${innerHubR} 0 0 1 ${CX + innerHubR} ${CY}
    Z
  `;

  return (
    <div className="relative w-full h-full">
      <svg viewBox="0 0 1000 600" className="w-full h-full overflow-visible pointer-events-auto">
        <defs>
          {/* Drop Shadow Filter */}
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Central Gear Hub */}
        <path d={gearPath.join(' ')} fill="#1F2937" stroke="#374151" strokeWidth="2" />

        {/* Inner Half-Circle Hub */}
        <path d={innerHubPath} fill="#111827" stroke="none" />

        {/* Text in Center Hub */}
        <text x={CX} y={CY - 40} textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900"
          style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
          RecruiterAI
        </text>

        {/* Segments */}
        {metrics.map((m, i) => {
          const startAngle = 180 + (i * SEGMENT_ANGLE);
          const endAngle = startAngle + SEGMENT_ANGLE;
          const gap = 1;
          const sA = degToRad(startAngle + gap);
          const eA = degToRad(endAngle - gap);

          const p1Outer = { x: CX + OUTER_R * Math.cos(sA), y: CY + OUTER_R * Math.sin(sA) };
          const p2Outer = { x: CX + OUTER_R * Math.cos(eA), y: CY + OUTER_R * Math.sin(eA) };
          const p1Inner = { x: CX + INNER_R * Math.cos(sA), y: CY + INNER_R * Math.sin(sA) };
          const p2Inner = { x: CX + INNER_R * Math.cos(eA), y: CY + INNER_R * Math.sin(eA) };

          const pathData = `
          M ${p1Outer.x} ${p1Outer.y}
          A ${OUTER_R} ${OUTER_R} 0 0 1 ${p2Outer.x} ${p2Outer.y}
          L ${p2Inner.x} ${p2Inner.y}
          A ${INNER_R} ${INNER_R} 0 0 0 ${p1Inner.x} ${p1Inner.y}
          Z
        `;

          const isHovered = hoveredIndex === i;

          // Content Pos (Mid Segment)
          const midDeg = startAngle + (SEGMENT_ANGLE / 2);
          const midRad = degToRad(midDeg);
          const contentR = INNER_R + (OUTER_R - INNER_R) * 0.5;
          const contentPos = {
            x: CX + contentR * Math.cos(midRad),
            y: CY + contentR * Math.sin(midRad)
          };

          return (
            <g key={i}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="cursor-pointer transition-all duration-300"
              style={{ transformOrigin: `${CX}px ${CY}px` }}
            >
              {/* The Segment Shape */}
              <motion.path
                d={pathData}
                initial={{ scale: 1, fill: SEGMENT_COLORS[i] }}
                animate={{
                  scale: isHovered ? 1.05 : 1,
                  fill: SEGMENT_COLORS[i],
                  filter: isHovered ? 'url(#glow)' : 'none',
                  opacity: (hoveredIndex !== null && !isHovered) ? 0.3 : 1
                }}
                stroke="none"
                className="hover:opacity-100"
              />

              {/* Value Inside Segment */}
              <text
                x={contentPos.x}
                y={contentPos.y + 10}
                textAnchor="middle"
                fill={i === 3 ? '#000' : '#FFF'}
                fontWeight="black"
                fontSize="24"
                style={{ pointerEvents: 'none' }}
              >
                {m.value}
              </text>

            </g>
          );
        })}

      </svg>

      {/* Pop-up Cards OVERLAY */}
      <AnimatePresence>
        {metrics.map((m, i) => {
          // Show card if hovered
          if (hoveredIndex !== i) return null;

          const startAngle = 180 + (i * SEGMENT_ANGLE);
          const midDeg = startAngle + (SEGMENT_ANGLE / 2);
          const midRad = degToRad(midDeg);

          // Initial Position (from center of segment)
          const rBase = OUTER_R + 20;
          const xBase = CX + rBase * Math.cos(midRad);
          const yBase = CY + rBase * Math.sin(midRad);

          // Dynamic Position adjustment
          const isRight = midDeg > 270;
          const isTop = Math.abs(midDeg - 270) < 20;

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute z-50 bg-white text-black p-6 rounded-xl shadow-2xl border-l-8 w-64 pointer-events-none"
              style={{
                top: yBase,
                left: xBase,
                borderColor: i === 3 ? '#000000' : SEGMENT_COLORS[i],
                transform: 'translate(-50%, -50%)',
                marginTop: isTop ? '-180px' : '-50px',
                marginLeft: isTop ? '-160px' : (isRight ? '20px' : '-340px')
              }}
            >
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-xl font-bold uppercase text-gray-800">{m.label}</h4>
              </div>
              <div className="text-4xl font-black mb-3" style={{ color: SEGMENT_COLORS[i] }}>
                {m.value}
              </div>
              <p className="text-gray-600 leading-relaxed text-sm">
                {m.desc}
              </p>
            </motion.div>
          )
        })}
      </AnimatePresence>

    </div>
  );
}
