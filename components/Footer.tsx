import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative border-t border-edge/80 bg-void/80">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-8 gap-y-10 px-5 py-14 sm:grid-cols-4 lg:px-8 lg:py-16">
        <div className="col-span-2">
          <Logo className="text-base" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-mute">
            Marketing Agents. The agentic OS for marketing teams.
          </p>
          <a
            href="https://app.magas7.com/login"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-signal px-4 py-2 text-sm font-medium text-void transition-transform hover:scale-[1.02]"
          >
            Start free
          </a>
          <p className="mt-6 text-xs text-quiet">© {new Date().getFullYear()} MAGAS7. All rights reserved.</p>
        </div>

        <FooterCol
          title="Product"
          links={[
            { href: "/#agents", label: "The 7 agents" },
            { href: "/ads", label: "Ad Engine" },
            { href: "/dreamscribe", label: "Dreamscribe" },
            { href: "/#tools", label: "Toolset" },
            { href: "/#how", label: "How it works" },
            { href: "/#pricing", label: "Pricing" },
          ]}
        />

        <FooterCol
          title="Company"
          links={[
            { href: "/#faq", label: "FAQ" },
            { href: "mailto:hello@magas7.com", label: "Contact" },
            { href: "https://app.magas7.com/login", label: "Sign in" },
          ]}
        />
      </div>

      <div className="border-t border-edge/60 py-5 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-quiet">
        Built by humans · directed via agents
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <div className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-quiet">{title}</div>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="inline-block py-0.5 text-sm text-ash transition-colors hover:text-bone">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
