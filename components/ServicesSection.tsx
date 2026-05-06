import { Card, CardContent } from "@/components/ui/card";
import { Activity, Briefcase, TrendingUp, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Activity,
    iconBg: "bg-blue-50",
    iconColor: "text-primary",
    accent: "bg-primary",
    title: "Demand Response",
    desc: "BESS responds to grid frequency events automatically in under 500ms. Economic dispatch schedules and IEX price-driven charge/discharge cycles managed by our EMS — no operator intervention needed.",
    link: "#demand-response",
    linkLabel: "Explore Demand Response",
  },
  {
    icon: Briefcase,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    accent: "bg-emerald-500",
    title: "B2B Energy Trading",
    desc: "Buy and sell renewable energy directly between registered businesses. BESS acts as the intermediary buffer — converting variable solar and wind into firm, bankable energy blocks with 98%+ delivery reliability.",
    link: "#b2b",
    linkLabel: "Explore B2B Trading",
  },
  {
    icon: TrendingUp,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
    accent: "bg-amber-500",
    title: "IEX Market Access",
    desc: "Participate in India's Day-Ahead and Real-Time Markets. Transparent INR pricing, live order book visibility, uniform MCP auction for DAM, and continuous bilateral matching for RTM — all in one dashboard.",
    link: "#trading",
    linkLabel: "Explore Trading Platform",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/80">
      <div className="max-w-7xl mx-auto">
        <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
          Platform capabilities
        </p>
        <h2 className="text-4xl font-extrabold tracking-tight mb-12">
          Everything you need to trade, dispatch, and settle energy
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((s) => (
            <Card
              key={s.title}
              className="relative overflow-hidden hover:-translate-y-1 transition-transform duration-200 shadow-sm hover:shadow-xl border-border"
            >
              <div className={`absolute top-0 left-0 right-0 h-0.5 ${s.accent}`} />
              <CardContent className="pt-8 pb-7 px-7">
                <div className={`w-12 h-12 rounded-xl ${s.iconBg} flex items-center justify-center mb-5`}>
                  <s.icon className={`w-5 h-5 ${s.iconColor}`} />
                </div>
                <h3 className="text-lg font-bold mb-3">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">{s.desc}</p>
                <a
                  href={s.link}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-3 transition-all duration-150"
                >
                  {s.linkLabel}
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
