"use client";

import { motion } from "framer-motion";
import { Section } from "./Section";
import {
  Search, FileText, Megaphone, Mail, BarChart3, Calendar, Image as ImageIcon,
  GitBranch, Globe, Brain, Tag, MessageSquare, Sparkles, Workflow,
} from "lucide-react";

const TOOLS = [
  { icon: Search, name: "Audience & keyword research", desc: "ICP scoring · intent clustering · keyword maps with volume + difficulty." },
  { icon: FileText, name: "Copy lab", desc: "Ads, landing pages, emails, scripts, posts. Voice-locked. Source-cited. Version-controlled." },
  { icon: ImageIcon, name: "Creative studio", desc: "Image gen, brand-tokenized visuals, Figma frames, every ratio exported." },
  { icon: Megaphone, name: "Paid ads operator", desc: "Meta · Google · LinkedIn · X · TikTok · Reddit. Plans, launches, optimizes, reports." },
  { icon: Calendar, name: "Content calendar", desc: "Cross-channel publishing queue, approval flows, drift detection, time-zone aware." },
  { icon: Mail, name: "Email & lifecycle", desc: "Sequences, broadcasts, segmentation, trigger maps. Sync with Klaviyo, HubSpot, Mailchimp." },
  { icon: BarChart3, name: "Attribution & dashboards", desc: "Live KPIs, multi-touch attribution, winner detection, weekly auto-briefs." },
  { icon: Brain, name: "Brand voice engine", desc: "Train on your past output. Locks voice across every agent. Versioned and revertable." },
  { icon: GitBranch, name: "Campaign branching", desc: "Fork a campaign, test 3 variants, merge the winner. Git-style for marketing." },
  { icon: Globe, name: "SEO command", desc: "Site audits, content briefs, internal-link planning, schema generation, rank tracking." },
  { icon: Tag, name: "Pricing & offer lab", desc: "Test price points, packaging, offer copy. Scout pulls comps, Oracle scores outcomes." },
  { icon: MessageSquare, name: "Community ops", desc: "Reddit · Discord · X · LinkedIn. Engages, monitors brand mentions, escalates issues." },
  { icon: Sparkles, name: "Launch sequencer", desc: "Multi-week launches choreographed across PR, paid, organic, email, and partnerships." },
  { icon: Workflow, name: "Marketing CI/CD", desc: "Every asset versioned. Every change reviewed. Push live with one approval." },
];

const FEATURED: Record<string, { span: string; ui: React.ReactNode }> = {
  "Paid ads operator": { span: "col-span-2", ui: <AdsBars /> },
  "Content calendar": { span: "col-span-2", ui: <CalendarChip /> },
  "Attribution & dashboards": { span: "col-span-2 lg:row-span-2", ui: <LineChart /> },
  "Copy lab": { span: "col-span-2", ui: <CopyVariants /> },
};

const ORDER = ["Paid ads operator", "Attribution & dashboards", "Content calendar", "Copy lab"];

function AdsBars() {
  const rows = [
    { k: "Meta", w: 78, c: "from-cyan to-violet" },
    { k: "Google", w: 62, c: "from-signal to-cyan" },
    { k: "LinkedIn", w: 41, c: "from-violet to-cyan" },
    { k: "TikTok", w: 29, c: "from-amber to-signal" },
  ];
  return (
    <div className="mt-5 space-y-2.5">
      {rows.map((r, i) => (
        <div key={r.k} className="flex items-center gap-3">
          <span className="w-16 shrink-0 font-mono text-[11px] text-quiet">{r.k}</span>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-edge/80">
            <div className={`mini-grow h-full rounded-full bg-gradient-to-r ${r.c}`} style={{ width: `${r.w}%`, animationDelay: `${i * 0.25}s` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function CalendarChip() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  return (
    <div className="relative mt-5">
      <div className="grid grid-cols-5 gap-1.5">
        {days.map((d) => (
          <div key={d} className="rounded-md border border-edge bg-void/50 px-1.5 pb-6 pt-1.5 font-mono text-[10.5px] text-quiet">{d}</div>
        ))}
      </div>
      <div className="mini-slide absolute bottom-1.5 left-0 w-1/5 px-1">
        <div className="truncate rounded border border-signal/40 bg-signal/15 px-1.5 py-0.5 font-mono text-[10px] text-signal">09:00<span className="hidden sm:inline"> post</span></div>
      </div>
    </div>
  );
}

function LineChart() {
  return (
    <div className="mt-5 rounded-lg border border-edge bg-void/50 p-3">
      <div className="mb-2 flex items-baseline justify-between">
        <span className="font-mono text-[10.5px] uppercase tracking-widest text-quiet">Signups · 14 days</span>
        <span className="font-mono text-[10.5px] text-signal">variant B leading</span>
      </div>
      <svg viewBox="0 0 300 120" className="h-auto w-full" aria-hidden="true">
        <defs>
          <linearGradient id="lcFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#b1ff5a" stopOpacity="0.25" />
            <stop offset="1" stopColor="#b1ff5a" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[30, 60, 90].map((y) => <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#1c1f2b" strokeWidth="1" />)}
        <path d="M0 98 L25 92 L50 95 L75 84 L100 86 L125 74 L150 70 L175 62 L200 55 L225 48 L250 36 L275 30 L300 20 L300 120 L0 120 Z" fill="url(#lcFill)" />
        <path className="mini-draw" d="M0 98 L25 92 L50 95 L75 84 L100 86 L125 74 L150 70 L175 62 L200 55 L225 48 L250 36 L275 30 L300 20" fill="none" stroke="#b1ff5a" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
        <path className="mini-draw" style={{ animationDelay: "0.4s" }} d="M0 100 L25 99 L50 96 L75 97 L100 92 L125 91 L150 88 L175 86 L200 84 L225 80 L250 79 L275 76 L300 72" fill="none" stroke="#9d6cff" strokeWidth="2" strokeDasharray="0" strokeLinejoin="round" strokeLinecap="round" opacity="0.8" />
      </svg>
      <div className="mt-2 flex gap-4 font-mono text-[10.5px]">
        <span className="text-signal">● variant B</span>
        <span className="text-violet">● variant A</span>
      </div>
    </div>
  );
}

function CopyVariants() {
  return (
    <div className="mt-5 space-y-1.5 font-mono text-[11.5px]">
      {["Ship campaigns, not status updates.", "Your marketing team, now seven deep.", "Brief at 9. Live by lunch."].map((t, i) => (
        <div key={t} className="mini-fade flex items-center gap-2 rounded-md border border-edge bg-void/50 px-2.5 py-1.5 text-ash" style={{ animationDelay: `${i * 0.6}s` }}>
          <span className="text-quiet">v{i + 1}</span>
          <span className="truncate">{t}</span>
        </div>
      ))}
    </div>
  );
}

export function ToolsGrid() {
  return (
    <Section
      id="tools"
      eyebrow="The toolset"
      title={<>The full marketing stack, <span className="gradient-text-brand">agent-operable.</span></>}
      subtitle="MAGAS7 gives every agent a deep, real-world toolset. No toy demos. These are the surfaces your team actually works in, wired up so agents can use them safely."
    >
      <div className="mt-14 grid grid-flow-row-dense grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
        {[...TOOLS].sort((a, b) => (ORDER.indexOf(a.name) + 1 || 99) - (ORDER.indexOf(b.name) + 1 || 99)).map((tool, i) => {
          const Icon = tool.icon;
          const f = FEATURED[tool.name];
          return (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.04 }}
              className={`spot group relative overflow-hidden rounded-xl border border-edge bg-surface/60 transition-colors hover:border-edge-2 hover:bg-surface ${f ? f.span + " p-5" : "p-4 sm:p-5"}`}
            >
              <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-edge-2 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="mb-3 inline-flex size-9 items-center justify-center rounded-lg border border-edge bg-void/60 text-signal">
                <Icon className="size-4" />
              </div>
              <h3 className="text-[14px] font-medium leading-snug text-bone sm:text-[15px]">{tool.name}</h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-ash sm:text-[13.5px]">{tool.desc}</p>
              {f?.ui}
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
