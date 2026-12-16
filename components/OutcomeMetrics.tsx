"use client";

import { motion } from "framer-motion";
import { Layers, FlaskConical, ShieldCheck, UserCheck } from "lucide-react";
import { Section } from "./Section";

const OUTCOMES = [
  {
    icon: Layers,
    title: "One brief, a whole campaign",
    body: "Research, copy, visuals and the posting plan come back in one thread instead of five tools and a week of handoffs.",
    tone: "text-cyan",
  },
  {
    icon: FlaskConical,
    title: "More angles get tested",
    body: "Agents draft more variants than a team has time to write, and Oracle tells you which one actually won.",
    tone: "text-signal",
  },
  {
    icon: ShieldCheck,
    title: "Your voice, enforced",
    body: "Sentinel checks every asset against your brand and claim rules before anything leaves the building.",
    tone: "text-violet",
  },
  {
    icon: UserCheck,
    title: "You stay the approver",
    body: "Nothing public and nothing that costs money goes out without your OK. Direction and review become the job.",
    tone: "text-amber",
  },
];

export function OutcomeMetrics() {
  return (
    <Section
      eyebrow="The outcome"
      title={<>What changes when <span className="gradient-text-brand">agents do the work.</span></>}
      subtitle="Less time producing, more time deciding. We will publish measured results once early-access teams have them."
    >
      <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {OUTCOMES.map((m, i) => {
          const Icon = m.icon;
          return (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="spot group relative overflow-hidden rounded-2xl border border-edge bg-surface/60 p-6 backdrop-blur-sm transition-colors hover:border-edge-2"
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-edge-2 to-transparent" />
              <div className={`inline-flex size-10 items-center justify-center rounded-xl border border-edge bg-void/60 ${m.tone}`}>
                <Icon className="size-[18px]" />
              </div>
              <h3 className="mt-5 text-lg font-medium tracking-tight text-bone">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ash">{m.body}</p>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
