import Image from "next/image";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const points = [
  {
    n: "1",
    title: "Renewable intermittency solved",
    body: "Solar generates only at noon; wind is unpredictable. Without storage, surplus is wasted and shortfalls require expensive peaker plants. BESS absorbs the surplus and dispatches it on demand.",
  },
  {
    n: "2",
    title: "Grid frequency stabilisation",
    body: "As DER penetration increases, voltage and frequency become harder to regulate. BESS responds in under 500 milliseconds — acting as a shock absorber for the grid, no operator needed.",
  },
  {
    n: "3",
    title: "Price arbitrage — economically self-sustaining",
    body: "IEX prices swing from ₹2,000/MWh at solar noon to ₹7,200+/MWh during the 6–9 PM evening peak. BESS directly captures this spread, generating revenue that funds its own operating costs over a 10-year asset life.",
  },
  {
    n: "4",
    title: "Reliable EV charging infrastructure",
    body: "EV chargers demand fast, predictable power. BESS decouples charger supply from grid variability, ensuring consistent charging even during grid stress or renewable dropouts.",
  },
];

const priceWindows = [
  { time: "00:00–05:00 IST (Off-peak)", range: "₹2,400–2,800", level: "low", pct: 35 },
  { time: "06:00–09:00 IST (Morning peak)", range: "₹3,800–5,800", level: "mid", pct: 55 },
  { time: "10:00–14:00 IST (Solar noon)", range: "₹2,000–2,500", level: "low", pct: 28 },
  { time: "17:00–21:00 IST (Evening peak)", range: "₹5,500–7,200", level: "high", pct: 90 },
  { time: "22:00–23:59 IST (Late night)", range: "₹3,000–4,000", level: "mid", pct: 48 },
];

const barColor: Record<string, string> = {
  low: "bg-emerald-500",
  mid: "bg-blue-500",
  high: "bg-red-500",
};
const textColor: Record<string, string> = {
  low: "text-emerald-600",
  mid: "text-blue-600",
  high: "text-red-600",
};

export default function WhyBessSection() {
  return (
    <section id="why-bess" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* ── Top: heading + points (left) | image (right) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-16">

          {/* Left: heading + numbered points */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
              The case for storage
            </p>
            <h2 className="text-4xl font-extrabold tracking-tight mb-4">
              Why BESS is the heart
              <br />
              of every energy transaction
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-10">
              Without storage, renewable energy is a promise. With BESS, it becomes
              a product you can sell, schedule, and guarantee.
            </p>

            <div className="flex flex-col gap-7">
              {points.map((p) => (
                <div key={p.n} className="flex gap-5">
                  <div className="w-8 h-8 shrink-0 rounded-full bg-primary flex items-center justify-center text-white text-sm font-bold mt-0.5">
                    {p.n}
                  </div>
                  <div>
                    <h4 className="font-bold mb-1.5">{p.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{p.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: BESS image */}
          <div className="lg:sticky lg:top-20">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border w-full aspect-[4/5]">
              <Image
                src="/bess-system.png"
                alt="BESS Battery Energy Storage System connecting Solar & Wind to EV Chargers"
                fill
                className="object-cover object-center"
                priority
              />
            </div>
          </div>
        </div>

        {/* ── Bottom: price card full-width ── */}
        <Card className="shadow-lg">
          <CardHeader className="pb-2">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              IEX DAM Price Windows — April, India
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-border">
              {priceWindows.map((w) => (
                <div key={w.time} className="py-4 px-5">
                  <div className="text-xs text-muted-foreground mb-2 leading-snug">{w.time}</div>
                  <div className={`text-sm font-bold mb-2 ${textColor[w.level]}`}>{w.range}</div>
                  <div className="h-1.5 rounded-full bg-border overflow-hidden">
                    <div className={`h-full rounded-full ${barColor[w.level]}`} style={{ width: `${w.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 mx-5 mb-2">
              <div className="bg-primary/10 text-primary rounded-xl px-4 py-3 text-sm font-semibold">
                💡 Target minimum spread of{" "}
                <strong>₹2,000/MWh</strong> before scheduling an arbitrage cycle
              </div>
            </div>
          </CardContent>
        </Card>

      </div>
    </section>
  );
}
