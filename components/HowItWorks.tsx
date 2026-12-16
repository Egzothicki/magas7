"use client";

import { motion } from "framer-motion";
import { Section } from "./Section";

const STEPS = [
  {
    n: "01",
    title: "Wire up your stack",
    body: "Connect your CMS, ad accounts, analytics, CRM, email, design tool, or anything with an API. Agents inherit your auth, never the other way around.",
    aside: "10 min setup · OAuth or token · everything stays in your accounts",
  },
  {
    n: "02",
    title: "Train your brand",
    body: "Drop in your past work. Sentinel ingests every page, ad, post, and deck to build a voice + tone + claim model that every agent obeys.",
    aside: "Versioned brand profile · revertable · diff-able",
  },
  {
    n: "03",
    title: "Give MAGAS7 a goal",
    body: "Type or paste a brief. The Director scopes it, picks agents, builds the plan, and pings you with anything that needs a call.",
    aside: "Goals: launch, test, ship, audit, fix, monitor",
  },
  {
    n: "04",
    title: "Review and ship",
    body: "Watch the thread. Approve key gates. Sentinel blocks anything risky. Conductor pushes the rest live. Oracle measures and re-routes.",
    aside: "Always-in-the-loop · roll back any move with one command",
  },
];

const GLOW = ["bg-cyan/10", "bg-violet/15", "bg-signal/10", "bg-amber/10"];
const FILE = ["settings / connections", "brand / voice.v4", "thread / new brief", "thread / review"];

function Row({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex items-center justify-between gap-3 rounded-lg border border-edge bg-void/50 px-3 py-2.5 ${className}`}>
      {children}
    </div>
  );
}

function Chip({ tone, children }: { tone: "signal" | "cyan" | "violet" | "amber" | "quiet"; children: React.ReactNode }) {
  const t = {
    signal: "border-signal/30 bg-signal/10 text-signal",
    cyan: "border-cyan/30 bg-cyan/10 text-cyan",
    violet: "border-violet/30 bg-violet/10 text-violet",
    amber: "border-amber/30 bg-amber/10 text-amber",
    quiet: "border-edge bg-surface-2 text-mute",
  }[tone];
  return <span className={`shrink-0 rounded-md border px-1.5 py-0.5 font-mono text-[10.5px] ${t}`}>{children}</span>;
}

const CONNECTIONS = [
  { k: "M", name: "Meta Ads", scope: "ads.read · ads.write", ok: true },
  { k: "G", name: "Google Ads", scope: "campaigns · reports", ok: true },
  { k: "H", name: "HubSpot", scope: "contacts · email", ok: true },
  { k: "W", name: "Webflow", scope: "cms.write", ok: false },
];

const VISUALS: React.ReactNode[] = [
  <div key="stack" className="space-y-2">
    {CONNECTIONS.map((c) => (
      <Row key={c.name}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-md border border-edge-2 bg-surface-2 font-mono text-xs text-bone">{c.k}</span>
          <div className="min-w-0">
            <div className="text-sm text-bone">{c.name}</div>
            <div className="truncate font-mono text-[11px] text-quiet">{c.scope}</div>
          </div>
        </div>
        {c.ok ? <Chip tone="signal">connected</Chip> : <Chip tone="amber">authorizing…</Chip>}
      </Row>
    ))}
    <div className="pt-1 font-mono text-[11px] text-quiet">+ add any tool with an API</div>
  </div>,

  <div key="brand" className="space-y-3">
    {[
      { l: "Confident", v: 82 },
      { l: "Plain-spoken", v: 74 },
      { l: "Playful", v: 38 },
    ].map((t) => (
      <div key={t.l}>
        <div className="mb-1.5 flex justify-between text-xs"><span className="text-ash">{t.l}</span><span className="font-mono text-quiet">{t.v}</span></div>
        <div className="h-1.5 overflow-hidden rounded-full bg-edge">
          <div className="h-full rounded-full bg-gradient-to-r from-violet to-cyan" style={{ width: `${t.v}%` }} />
        </div>
      </div>
    ))}
    <div className="rounded-lg border border-edge bg-void/50 p-3 font-mono text-[11.5px] leading-relaxed">
      <div className="text-quiet">claims.rules</div>
      <div className="text-signal">+ cite a source for every number</div>
      <div className="text-signal">+ say &ldquo;teams&rdquo;, never &ldquo;users&rdquo;</div>
      <div className="text-[#ff7a7a]">- &ldquo;guaranteed results&rdquo;</div>
    </div>
  </div>,

  <div key="goal" className="space-y-3">
    <div className="rounded-lg border border-edge-2 bg-void/60 p-3">
      <div className="mb-1 font-mono text-[10.5px] uppercase tracking-widest text-quiet">Brief</div>
      <p className="text-sm text-bone">Launch the annual plan to existing customers. Two angles, test for a week, keep spend under $4k.</p>
    </div>
    <div className="font-mono text-[11px] text-quiet">Director · plan</div>
    {[
      { a: "Scout", tone: "cyan" as const, t: "Pull what competitors run this month" },
      { a: "Scribe", tone: "signal" as const, t: "Draft 2 angles × 3 variants" },
      { a: "Studio", tone: "violet" as const, t: "Visuals in 4 ratios" },
    ].map((x) => (
      <Row key={x.a} className="py-2">
        <span className="min-w-0 truncate text-[13px] text-ash">{x.t}</span>
        <Chip tone={x.tone}>{x.a}</Chip>
      </Row>
    ))}
  </div>,

  <div key="ship" className="space-y-3">
    <div className="rounded-lg border border-amber/30 bg-amber/[0.06] p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm text-bone">Landing page B · headline</span>
        <Chip tone="amber">1 flag</Chip>
      </div>
      <p className="mt-1.5 text-[13px] text-ash">Sentinel: &ldquo;2× faster&rdquo; needs a source before it ships.</p>
      <div className="mt-3 flex gap-2">
        <span className="rounded-full bg-signal px-3 py-1 text-xs font-medium text-void">Approve with fix</span>
        <span className="rounded-full border border-edge-2 px-3 py-1 text-xs text-ash">Send back</span>
      </div>
    </div>
    {[
      { a: "Conductor", tone: "cyan" as const, t: "5 posts scheduled · UTMs set" },
      { a: "Oracle", tone: "signal" as const, t: "Watching cost per signup" },
    ].map((x) => (
      <Row key={x.a} className="py-2">
        <span className="min-w-0 truncate text-[13px] text-ash">{x.t}</span>
        <Chip tone={x.tone}>{x.a}</Chip>
      </Row>
    ))}
  </div>,
];

export function HowItWorks() {
  return (
    <Section
      id="how"
      eyebrow="How it works"
      title={<>From brief to live <span className="gradient-text-brand">in hours, not weeks.</span></>}
      subtitle="MAGAS7 is built around four loops: setup, training, direction, and review. After the first two you barely touch them. Direction and review become the whole job."
    >
      <div className="relative mt-16">
        {/* Vertical connector */}
        <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-edge to-transparent lg:block" />

        <ol className="space-y-12 lg:space-y-20">
          {STEPS.map((step, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.li
                key={step.n}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className={`relative grid grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-12 ${isLeft ? "" : "lg:[&>*:first-child]:order-2"}`}
              >
                <div className={isLeft ? "lg:pr-10" : "lg:pl-10"}>
                  <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs text-quiet">
                    <span className="text-signal">{step.n}</span>
                    <span className="h-px w-8 bg-edge" />
                    <span>step {i + 1} of 4</span>
                  </div>
                  <h3 className="text-2xl font-medium tracking-tight text-bone lg:text-3xl">{step.title}</h3>
                  <p className="mt-3 text-pretty text-ash">{step.body}</p>
                  <p className="mt-3 font-mono text-xs text-quiet">{step.aside}</p>
                </div>

                {/* Step visual */}
                <div className={isLeft ? "lg:pl-10" : "lg:pr-10"}>
                  <div className="relative overflow-hidden rounded-2xl border border-edge bg-surface/70 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] backdrop-blur-sm">
                    <div className="absolute inset-0 grid-bg-fine opacity-40" />
                    <div className={`pointer-events-none absolute -top-24 size-56 rounded-full blur-3xl ${GLOW[i]} ${isLeft ? "-right-16" : "-left-16"}`} />
                    <div className="relative flex items-center justify-between border-b border-edge/80 px-4 py-2.5">
                      <div className="flex items-center gap-1.5">
                        <span className="size-2 rounded-full bg-edge-2" />
                        <span className="size-2 rounded-full bg-edge-2" />
                        <span className="size-2 rounded-full bg-edge-2" />
                      </div>
                      <div className="font-mono text-[11px] text-quiet">{FILE[i]}</div>
                    </div>
                    <div className="relative p-4 sm:p-5">{VISUALS[i]}</div>
                  </div>
                </div>

                {/* Node dot on the central rail */}
                <span className="absolute left-1/2 top-1/2 hidden size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal border-glow-signal lg:block" />
              </motion.li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
