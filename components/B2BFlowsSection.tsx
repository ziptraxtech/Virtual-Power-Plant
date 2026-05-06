import { Card, CardContent } from "@/components/ui/card";

const flows = [
  {
    dot: "bg-amber-400",
    title: "Solar → BESS → EV Charger",
    nodes: ["☀️ Solar Farm", "🔋 BESS", "⚡ EV Charger"],
    desc: "Primary daytime flow. Solar peaks 10 AM–2 PM while EV demand is low. BESS absorbs surplus solar and dispatches it during the evening charging rush (4–9 PM IST).",
    meta: "Generator credited ₹/MWh stored · EV buyer billed at ~₹4,500/MWh · Settlement in 15-min blocks",
  },
  {
    dot: "bg-blue-400",
    title: "Wind → BESS → EV Charger",
    nodes: ["🌬️ Wind Farm", "🔋 BESS", "⚡ EV Charger"],
    desc: "Wind generation (Tamil Nadu coastal) peaks overnight. BESS charges 10 PM–6 AM at cheapest IEX prices and dispatches stored wind energy during morning commute hours (7–9 AM IST).",
    meta: "Wind-source priced ₹3,200–3,800/MWh (night) · Delivered at ₹4,500–5,500/MWh",
  },
  {
    dot: "bg-emerald-500",
    title: "Grid Storage → BESS → EV Charger",
    nodes: ["🏭 Grid BESS", "🔋 BESS", "⚡ EV Charger"],
    desc: "Backup flow when solar and wind are both insufficient. A secondary BESS bank charges from IEX at off-peak rates and re-dispatches to EV chargers at the contracted B2B rate.",
    meta: "Grid BESS charges at ₹2,400/MWh · Delivers at ₹4,200/MWh · Net spread: ₹1,800/MWh",
  },
];

export default function B2BFlowsSection() {
  return (
    <section id="b2b" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
          Section 3 — B2B Energy Transactions
        </p>
        <h2 className="text-4xl font-extrabold tracking-tight mb-4">
          BESS as the B2B intermediary
        </h2>
        <p className="text-lg text-muted-foreground max-w-xl leading-relaxed mb-12">
          Without BESS, buyers receive whatever solar or wind generates at that moment — unpredictable, not B2B-grade. With BESS, they receive a contracted MWh block at a scheduled time.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {flows.map((f) => (
            <Card
              key={f.title}
              className="hover:-translate-y-1 transition-transform duration-200 shadow-sm hover:shadow-xl"
            >
              <CardContent className="pt-7 pb-7 px-7">
                <div className="flex items-center gap-2.5 mb-5">
                  <span className={`w-2.5 h-2.5 rounded-full ${f.dot}`} />
                  <h3 className="text-[15px] font-bold">{f.title}</h3>
                </div>

                {/* Flow path */}
                <div className="flex items-center gap-2 flex-wrap mb-5">
                  {f.nodes.map((node, i) => (
                    <div key={node} className="flex items-center gap-2">
                      <span className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-slate-50 border border-border whitespace-nowrap">
                        {node}
                      </span>
                      {i < f.nodes.length - 1 && (
                        <span className="text-muted-foreground text-sm">→</span>
                      )}
                    </div>
                  ))}
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{f.desc}</p>
                <p className="text-xs font-semibold text-primary">{f.meta}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
