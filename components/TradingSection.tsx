import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const marketCards = [
  {
    title: "Day-Ahead Market (DAM)",
    desc: "Schedule energy transactions for the following day across all 96 fifteen-minute time blocks in a single daily auction. Gate closure at 12:00 PM IST (D−1). Market Clearing Price published by 1:00 PM.",
    chips: ["Uniform price auction", "96 blocks/day", "Gate: D−1 12:00 PM", "Min. 1 MWh/block", "INR settlement D+3"],
  },
  {
    title: "Intraday / Real-Time Market (RTM)",
    desc: "Correct deviations from DAM schedules or trade opportunistically. Gate closure 1 hour before each 15-min delivery block, continuous 24/7. BESS auto-submits RTM sell orders on price spike rules.",
    chips: ["Continuous bilateral matching", "Gate: T−1h", "Min. 0.5 MWh/block", "10–20% premium vs DAM", "Auto BESS bidding"],
  },
];

const biddingRules = [
  { color: "border-l-blue-500", label: "Price spike:", rule: "RTM > DAM + ₹1,000/MWh → auto sell at available SOC" },
  { color: "border-l-emerald-500", label: "Solar surplus:", rule: "Generation > load + charge rate → auto sell excess MWh" },
  { color: "border-l-amber-500", label: "SOC management:", rule: "SOC > 85% with no DAM discharge → auto sell to prevent overcharge" },
  { color: "border-l-red-500", label: "Deviation cover:", rule: "Actual gen deviates >10% from DAM → auto buy/sell to balance" },
];

const bids = [
  { price: "₹5,200", qty: "4.5 MWh" },
  { price: "₹5,150", qty: "2.0 MWh" },
  { price: "₹5,100", qty: "8.0 MWh" },
  { price: "₹5,020", qty: "3.5 MWh" },
  { price: "₹4,980", qty: "6.0 MWh" },
];
const asks = [
  { price: "₹5,380", qty: "2.0 MWh" },
  { price: "₹5,420", qty: "5.5 MWh" },
  { price: "₹5,500", qty: "3.0 MWh" },
  { price: "₹5,600", qty: "7.0 MWh" },
  { price: "₹5,750", qty: "4.0 MWh" },
];

export default function TradingSection() {
  return (
    <section id="trading" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
          Section 4 — Trading Platform
        </p>
        <h2 className="text-4xl font-extrabold tracking-tight mb-4">
          Day-Ahead and Real-Time Markets in one dashboard
        </h2>
        <p className="text-lg text-muted-foreground max-w-xl leading-relaxed mb-12">
          Accessible to registered B2B participants after two-factor authentication via Mobile OTP + Grid Connection ID.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: market cards */}
          <div className="flex flex-col gap-5">
            {marketCards.map((m) => (
              <Card key={m.title} className="shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="pt-7 pb-6 px-7">
                  <h3 className="text-[17px] font-bold mb-3">{m.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{m.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {m.chips.map((c) => (
                      <span key={c} className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-muted-foreground border border-border">
                        {c}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}

            <Card className="shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="pt-7 pb-6 px-7">
                <h3 className="text-[17px] font-bold mb-3">Automated BESS Bidding Rules</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  The EMS auto-submits RTM orders based on four smart rules — no manual intervention needed for routine trading.
                </p>
                <div className="flex flex-col gap-2.5">
                  {biddingRules.map((r) => (
                    <div key={r.label} className={`text-xs px-3 py-2.5 bg-slate-50 rounded-lg border-l-4 ${r.color}`}>
                      <strong>{r.label}</strong> {r.rule}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right: UI Preview */}
          <div className="lg:sticky lg:top-20 rounded-2xl border border-border overflow-hidden shadow-2xl bg-white">
            {/* Title bar */}
            <div className="bg-slate-900 px-4 py-3 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span className="w-3 h-3 rounded-full bg-amber-400 ml-1" />
              <span className="w-3 h-3 rounded-full bg-emerald-500 ml-1" />
              <span className="ml-3 text-xs text-white/50 font-medium">Trading Dashboard</span>
            </div>

            {/* Market selector */}
            <div className="px-4 py-4 border-b border-border">
              <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
                Market selector
              </div>
              <div className="flex gap-2">
                <span className="px-3 py-1.5 rounded-lg text-xs font-bold bg-primary text-white">Day-Ahead (DAM)</span>
                <span className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 text-muted-foreground border border-border">Real-Time (RTM)</span>
              </div>
              <p className="text-[11px] text-muted-foreground mt-2">
                Gate closure in{" "}
                <strong className="text-primary">3h 24min</strong> · Last MCP:{" "}
                <strong className="text-foreground">₹4,820/MWh</strong>
              </p>
            </div>

            {/* Order book */}
            <div className="px-4 py-4 border-b border-border">
              <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
                Live Order Book — Block 72 (06:00–06:15 PM)
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-[10px] font-bold text-emerald-600 uppercase mb-2">Bids (Buy)</div>
                  {bids.map((b) => (
                    <div key={b.price} className="flex justify-between text-[11px] py-1 border-b border-slate-50">
                      <span className="font-bold text-emerald-600">{b.price}</span>
                      <span className="text-muted-foreground">{b.qty}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <div className="text-[10px] font-bold text-red-500 uppercase mb-2">Asks (Sell)</div>
                  {asks.map((a) => (
                    <div key={a.price} className="flex justify-between text-[11px] py-1 border-b border-slate-50">
                      <span className="font-bold text-red-500">{a.price}</span>
                      <span className="text-muted-foreground">{a.qty}</span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-center text-[10px] text-muted-foreground mt-2">Spread: ₹180/MWh · Updates every 15s</p>
            </div>

            {/* BESS SOC */}
            <div className="px-4 py-4 border-b border-border">
              <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
                BESS Availability
              </div>
              <div className="flex items-center gap-3 bg-slate-50 rounded-xl px-3 py-2.5">
                <span className="text-[11px] text-muted-foreground">SOC</span>
                <div className="flex-1 h-2 bg-border rounded-full overflow-hidden">
                  <div className="h-full w-[72%] bg-emerald-500 rounded-full" />
                </div>
                <span className="text-xs font-bold text-emerald-600">72%</span>
                <span className="text-[10px] px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full font-bold">Ready</span>
              </div>
            </div>

            {/* Open positions */}
            <div className="px-4 py-4 bg-slate-50/60">
              <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
                My Open Positions
              </div>
              <div className="space-y-1.5 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">DAM Block 69–72 · Sell</span>
                  <span className="font-bold text-emerald-600">12 MWh · ₹5,200</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">DAM Block 73–76 · Sell</span>
                  <span className="font-bold text-emerald-600">8 MWh · ₹5,350</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>RTM Block 45 · Buy (pending)</span>
                  <span>3 MWh · ₹2,600</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
