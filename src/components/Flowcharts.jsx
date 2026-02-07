import React from 'react';
import { motion } from 'framer-motion';

// STRICT User-Defined Palette
const PALETTE = {
  accent1: '#A5D8FF',        // Accent #1
  accent2: '#D0BCFF',        // Accent #2
  accent3: '#B197FC',        // Accent #3
  lightPrimary: '#3B82F6',   // Light Primary
  lightPrimaryBG: '#EFF6FF', // Light Primary BG
  lightSecondaryBG: '#FFFFFF', // Light Secondary BG
  lightSecondary: '#F3F4F6', // Light Secondary
  darkPrimary: '#3B82F6',    // Dark Primary
  darkPrimaryBG: '#000000',  // Dark Primary BG
  darkSecondaryBG: '#404040', // Dark Secondary BG
  darkSecondary: '#737373'   // Dark Secondary
};

const FLOWS = [
  {
    title: "Screening & Scheduling",
    icon: "⚡",
    nodes: [
      { text: "New Application", type: "trigger" },
      { text: "AI Resume Screening", type: "action" },
      { text: "Score > 75%?", type: "decision" },
      {
        branches: [
          { label: "YES", text: "Auto-Schedule Interview", type: "success" },
          { label: "NO", text: "Add to Talent Pool", type: "end" }
        ]
      },
      { text: "Send 24h Reminder", type: "action" }
    ],
    benefit: "Screen 250+ apps in minutes"
  },
  {
    title: "Multi-Stage Interview",
    icon: "🎥",
    nodes: [
      { text: "Invite Accepted", type: "trigger" },
      { text: "AI Video Interview", type: "action" },
      { text: "Score > 80%?", type: "decision" },
      {
        branches: [
          { label: "YES", text: "Manager Round", type: "success" },
          { label: "NO", text: "Auto-Reject", type: "end" }
        ]
      },
      { text: "Send Offer Letter", type: "highlight" }
    ],
    benefit: "Hire in 12 days (vs 42)"
  },
  {
    title: "Passive Re-engagement",
    icon: "🔄",
    nodes: [
      { text: "Silver Medalist", type: "trigger" },
      { text: "Wait 3 Months", type: "delay" },
      { text: "New Role Opens?", type: "decision" },
      {
        branches: [
          { label: "YES", text: "AI Email Outreach", type: "action" },
          { label: "NO", text: "Check Next Qtr", type: "end" }
        ]
      },
      { text: "Fast-Track Interview", type: "success" }
    ],
    benefit: "Talent pipeline on autopilot"
  }
];

export default function Flowcharts() {
  return (
    <section id="features" className="py-24 relative overflow-hidden" style={{ backgroundColor: PALETTE.lightPrimaryBG }}>

      {/* Background with Grid (Strict Colors) - Light Mode */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: `linear-gradient(${PALETTE.accent1} 1px, transparent 1px), linear-gradient(90deg, ${PALETTE.accent1} 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">

        {/* Header (Strict Colors) - Dark Text for Light Page */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: PALETTE.darkPrimaryBG }}>
            AI Recruiting Software That Works Like Your Own HR Team
          </h2>
          <p className="text-xl" style={{ color: PALETTE.darkSecondary }}>
            Build custom hiring workflows in minutes. No coding required.
          </p>
        </div>

        {/* 3 Side-by-Side Flowcharts */}
        <div className="grid lg:grid-cols-3 gap-8">
          {FLOWS.map((flow, idx) => (
            <FlowBuilderCard key={idx} flow={flow} index={idx} />
          ))}
        </div>

      </div>
    </section>
  );
}

function FlowBuilderCard({ flow, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2 }}
      className="rounded-2xl overflow-hidden flex flex-col shadow-2xl relative"
      style={{
        backgroundColor: PALETTE.darkPrimaryBG, // BACK TO DARK BG
        border: `1px solid ${PALETTE.darkSecondaryBG}` // Dark Border
      }}
    >
      {/* Window Header (Strict Colors) - Dark */}
      <div className="px-4 py-3 border-b flex items-center justify-between"
        style={{
          backgroundColor: PALETTE.darkSecondaryBG, // Dark Frame
          borderColor: PALETTE.darkSecondary
        }}
      >
        <div className="flex items-center gap-3">
          {/* UI Dots */}
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: PALETTE.darkSecondary }}></div>
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: PALETTE.darkSecondary }}></div>
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: PALETTE.darkSecondary }}></div>
          </div>
          <span className="text-sm px-2 border-l ml-2 font-mono"
            style={{
              color: PALETTE.lightSecondary,
              borderColor: PALETTE.darkSecondary
            }}
          >
            {flow.title}
          </span>
        </div>
      </div>

      {/* Canvas Area (Strict Colors) - Dark */}
      <div className="flex-1 p-6 relative flex flex-col items-center space-y-4 min-h-[500px]"
        style={{ backgroundColor: PALETTE.darkPrimaryBG }}
      >
        {/* Dotted Grid BG for Canvas - Dark */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(${PALETTE.darkSecondary} 1px, transparent 1px)`,
            backgroundSize: '20px 20px'
          }}>
        </div>

        {flow.nodes.map((node, i) => (
          <React.Fragment key={i}>

            {/* Connector Line (except first) */}
            {i > 0 && <ConnectorLine />}

            {/* Node Render */}
            <NodeItem node={node} />

          </React.Fragment>
        ))}
      </div>

      {/* Footer Benefit (Strict Colors) - Dark */}
      <div className="p-4 border-t text-center"
        style={{
          backgroundColor: PALETTE.darkSecondaryBG,
          borderColor: PALETTE.darkSecondary
        }}
      >
        <p className="text-sm font-semibold" style={{ color: PALETTE.accent1 }}>
          {flow.benefit}
        </p>
      </div>

    </motion.div>
  )
}

function NodeItem({ node }) {
  // Styles based on types mapped to STRICT palette - DARK Mode Nodes
  let bg = PALETTE.darkSecondaryBG;
  let border = PALETTE.darkSecondary;
  let text = PALETTE.lightSecondaryBG;

  if (node.type === 'trigger') {
    // Blue for Trigger
    bg = `${PALETTE.lightPrimary}10`; // Low opacity primary
    border = PALETTE.lightPrimary;
    text = PALETTE.lightSecondaryBG;
  } else if (node.type === 'action') {
    // Gray/Dark for Action
    bg = PALETTE.darkSecondaryBG;
    border = PALETTE.darkSecondary;
    text = PALETTE.lightSecondary;
  } else if (node.type === 'decision') {
    // Purple for Decision
    bg = `${PALETTE.accent3}10`;
    border = PALETTE.accent3;
    text = PALETTE.accent3;
  } else if (node.type === 'success') {
    // Light Blue (Accent 1)
    bg = `${PALETTE.accent1}10`;
    border = PALETTE.accent1;
    text = PALETTE.accent1;
  } else if (node.type === 'end') {
    // Gray
    bg = PALETTE.darkPrimaryBG;
    border = PALETTE.darkSecondary;
    text = PALETTE.darkSecondary;
  } else if (node.type === 'highlight') {
    // Gradient
    bg = `linear-gradient(135deg, ${PALETTE.lightPrimary}, ${PALETTE.accent3})`;
    border = 'transparent';
    text = '#FFF';
  }

  // Branch Handling
  if (node.branches) {
    return (
      <div className="w-full flex justify-between gap-2 relative">
        {node.branches.map((branch, i) => (
          <div key={i} className="flex-1 flex flex-col items-center">

            {/* Branch Label */}
            <div className="text-[10px] uppercase font-bold px-2 py-0.5 rounded border mb-2 z-10"
              style={{
                backgroundColor: PALETTE.darkPrimaryBG,
                color: PALETTE.darkSecondary,
                borderColor: PALETTE.darkSecondary
              }}
            >
              {branch.label}
            </div>

            {/* Branch Line */}
            <div className="w-px h-4 mb-1" style={{ backgroundColor: PALETTE.darkSecondary }}></div>

            {/* Branch Node */}
            <NodeItem node={branch} />
          </div>
        ))}
      </div>
    )
  }

  // Standard Node
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      className={`relative z-10 w-full max-w-[200px] border rounded-lg px-3 py-3 flex items-center gap-3 shadow-lg`}
      style={{
        background: bg,
        borderColor: border,
        borderWidth: node.type === 'highlight' ? 0 : 1
      }}
    >
      <span className="text-xs font-semibold leading-tight" style={{ color: text }}>
        {node.text}
      </span>

      {/* Decision Diamond Visual using Strict Color */}
      {node.type === 'decision' && (
        <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 border rotate-45 z-[-1]"
          style={{
            backgroundColor: PALETTE.darkPrimaryBG,
            borderColor: PALETTE.accent3
          }}
        ></div>
      )}
    </motion.div>
  )
}

function ConnectorLine() {
  return (
    <div className="w-px h-6 relative overflow-hidden"
      style={{ backgroundColor: PALETTE.darkSecondary }}>
      <motion.div
        className="w-full h-1/2 absolute top-0"
        style={{ backgroundColor: PALETTE.accent1 }}
        animate={{ top: ['-50%', '100%'] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
      ></motion.div>
    </div>
  )
}
