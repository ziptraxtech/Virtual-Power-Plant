import { Zap } from "lucide-react";

const platform = [
  { label: "Demand Response", href: "#demand-response" },
  { label: "B2B Trading", href: "#b2b" },
  { label: "DAM & RTM Markets", href: "#trading" },
  { label: "BESS Dashboard", href: "#trading" },
];
const resources = [
  { label: "API Documentation", href: "#" },
  { label: "CERC Compliance", href: "#" },
  { label: "IEX Market Rules", href: "#" },
  { label: "Grid Connection Guide", href: "#" },
];
const company = [
  { label: "About", href: "#" },
  { label: "Contact", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
];

const chips = ["IEX Integrated", "CERC Compliant", "OCPP 2.0.1", "OpenADR 2.0b"];

function LinkGroup({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h5 className="text-xs font-bold uppercase tracking-wider text-white/70 mb-4">{title}</h5>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="text-sm text-white/40 hover:text-white/80 transition-colors">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#080d1a] px-4 sm:px-6 lg:px-8 pt-14 pb-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="text-base font-bold text-white">VPP Energy</span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed max-w-[240px]">
              India&apos;s intelligent Virtual Power Plant and B2B energy trading platform. IEX-integrated, CERC-compliant, BESS-powered.
            </p>
          </div>

          <LinkGroup title="Platform" links={platform} />
          <LinkGroup title="Resources" links={resources} />
          <LinkGroup title="Company" links={company} />
        </div>

        <div className="border-t border-white/[0.07] pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <span className="text-xs text-white/35">© 2026 VPP Energy. All rights reserved. Regulated under CERC.</span>
          <div className="flex flex-wrap gap-2">
            {chips.map((c) => (
              <span key={c} className="text-[11px] text-white/40 px-2.5 py-1 rounded-full bg-white/[0.05]">
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
