import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight, ChevronRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="introduction" className="pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left content */}
        <div>
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-semibold px-3 py-1.5 rounded-full border border-primary/20 mb-6 uppercase tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            India&apos;s IEX-Integrated VPP Platform
          </div>

          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight leading-[1.1] text-foreground mb-6">
            The <span className="text-primary">B2B Energy Trading</span>{" "}
            Platform Powered by BESS
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg">
            Buy, sell, and dispatch renewable energy across India&apos;s grid
            with battery storage as your intelligent intermediary. Sub-second
            response. INR settlement. CERC compliant.
          </p>

          <div className="flex flex-wrap gap-4 items-center">
            <a href="#trading" className={cn(buttonVariants({ size: "lg" }), "shadow-lg shadow-primary/25 inline-flex items-center")}>
              Explore Platform
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
            <a
              href="#why-bess"
              className="flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-3 transition-all duration-200"
            >
              Why BESS?
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Right — VPP Network Animation */}
        <div className="relative bg-gradient-to-br from-slate-50 to-blue-50/50 rounded-2xl border border-border p-7 shadow-xl overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_40%,rgba(59,130,246,0.07)_0%,transparent_70%)]" />

          <svg
            viewBox="0 0 480 340"
            className="w-full h-[320px] relative z-10"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <marker
                id="arr"
                markerWidth="6"
                markerHeight="6"
                refX="3"
                refY="3"
                orient="auto"
              >
                <path d="M0,0 L0,6 L6,3 z" fill="#94a3b8" />
              </marker>
            </defs>

            {/* Grid lines */}
            <line x1="80" y1="170" x2="240" y2="170" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="4,4" />
            <line x1="400" y1="170" x2="240" y2="170" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="4,4" />
            <line x1="240" y1="60" x2="240" y2="170" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="4,4" />
            <line x1="240" y1="280" x2="240" y2="170" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="4,4" />
            <line x1="130" y1="80" x2="240" y2="170" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="4,4" />
            <line x1="360" y1="260" x2="240" y2="170" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="4,4" />

            {/* Paths */}
            <path id="path-solar" d="M80,170 Q160,140 240,170" fill="none" />
            <path id="path-wind" d="M130,80 Q185,125 240,170" fill="none" />
            <path id="path-ev" d="M240,170 Q320,215 400,170" fill="none" />
            <path id="path-grid" d="M240,170 Q300,225 360,260" fill="none" />
            <path id="path-bess" d="M240,280 Q240,225 240,170" fill="none" />

            {/* Solar dot */}
            <circle r="5" fill="#f59e0b" opacity="0">
              <animateMotion dur="2.2s" repeatCount="indefinite" begin="0s">
                <mpath href="#path-solar" />
              </animateMotion>
              <animate attributeName="opacity" values="0;1;1;0" dur="2.2s" repeatCount="indefinite" begin="0s" />
            </circle>
            {/* Wind dot */}
            <circle r="5" fill="#3b82f6" opacity="0">
              <animateMotion dur="2.8s" repeatCount="indefinite" begin="0.4s">
                <mpath href="#path-wind" />
              </animateMotion>
              <animate attributeName="opacity" values="0;1;1;0" dur="2.8s" repeatCount="indefinite" begin="0.4s" />
            </circle>
            {/* EV dot */}
            <circle r="5" fill="#059669" opacity="0">
              <animateMotion dur="2.4s" repeatCount="indefinite" begin="1s">
                <mpath href="#path-ev" />
              </animateMotion>
              <animate attributeName="opacity" values="0;1;1;0" dur="2.4s" repeatCount="indefinite" begin="1s" />
            </circle>
            {/* Grid dot */}
            <circle r="5" fill="#8b5cf6" opacity="0">
              <animateMotion dur="3s" repeatCount="indefinite" begin="0.7s">
                <mpath href="#path-grid" />
              </animateMotion>
              <animate attributeName="opacity" values="0;1;1;0" dur="3s" repeatCount="indefinite" begin="0.7s" />
            </circle>
            {/* BESS dot */}
            <circle r="5" fill="#10b981" opacity="0">
              <animateMotion dur="2s" repeatCount="indefinite" begin="1.5s">
                <mpath href="#path-bess" />
              </animateMotion>
              <animate attributeName="opacity" values="0;1;1;0" dur="2s" repeatCount="indefinite" begin="1.5s" />
            </circle>

            {/* Solar node */}
            <circle cx="80" cy="170" r="30" fill="#fffbeb" stroke="#fbbf24" strokeWidth="2" />
            <text x="80" y="176" textAnchor="middle" fontSize="20">☀️</text>
            <text x="80" y="210" textAnchor="middle" fontSize="10" fill="#92400e" fontWeight="700">Solar Farm</text>
            <text x="80" y="222" textAnchor="middle" fontSize="9" fill="#b45309">Rajasthan</text>

            {/* Wind node */}
            <circle cx="130" cy="80" r="30" fill="#eff6ff" stroke="#60a5fa" strokeWidth="2" />
            <text x="130" y="86" textAnchor="middle" fontSize="20">🌬️</text>
            <text x="130" y="120" textAnchor="middle" fontSize="10" fill="#1e40af" fontWeight="700">Wind Farm</text>
            <text x="130" y="132" textAnchor="middle" fontSize="9" fill="#2563eb">Tamil Nadu</text>

            {/* BESS node */}
            <circle cx="240" cy="280" r="30" fill="#ecfdf5" stroke="#34d399" strokeWidth="2" />
            <text x="240" y="286" textAnchor="middle" fontSize="20">🔋</text>
            <text x="240" y="320" textAnchor="middle" fontSize="10" fill="#065f46" fontWeight="700">BESS</text>

            {/* EV node */}
            <circle cx="400" cy="170" r="30" fill="#f0fdf4" stroke="#6ee7b7" strokeWidth="2" />
            <text x="400" y="176" textAnchor="middle" fontSize="20">⚡</text>
            <text x="400" y="210" textAnchor="middle" fontSize="10" fill="#065f46" fontWeight="700">EV Chargers</text>

            {/* IEX Grid node */}
            <circle cx="360" cy="260" r="26" fill="#f5f3ff" stroke="#a78bfa" strokeWidth="2" />
            <text x="360" y="266" textAnchor="middle" fontSize="16">🏭</text>
            <text x="360" y="296" textAnchor="middle" fontSize="9" fill="#5b21b6" fontWeight="700">IEX Grid</text>

            {/* Central hub */}
            <circle cx="240" cy="170" r="38" fill="#1e40af" stroke="#3b82f6" strokeWidth="3">
              <animate attributeName="r" values="38;41;38" dur="3s" repeatCount="indefinite" />
            </circle>
            <text x="240" y="165" textAnchor="middle" fontSize="11" fill="white" fontWeight="800">VPP</text>
            <text x="240" y="179" textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.75)">Controller</text>

            {/* Price label */}
            <rect x="308" y="126" width="72" height="24" rx="12" fill="#1e40af" opacity="0.92" />
            <text x="344" y="143" textAnchor="middle" fontSize="10" fill="white" fontWeight="700">₹5,400/MWh</text>
          </svg>

          {/* Live indicator */}
          <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-white/80 backdrop-blur-sm px-2.5 py-1 rounded-full border border-border text-xs font-semibold text-muted-foreground">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live
          </div>
        </div>
      </div>
    </section>
  );
}
