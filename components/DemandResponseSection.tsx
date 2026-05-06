import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const specRows = [
  ["Response trigger", "±0.1 Hz from 50 Hz"],
  ["Response time", "< 500 ms"],
  ["Ramp rate", "Full rated power in 1 second"],
  ["Max duration", "15 minutes (SOC limited)"],
  ["SOC reserve", "Minimum 20% maintained"],
  ["Communication", "Local frequency sensing only"],
  ["Recovery", "Auto-recharge at next low-price window"],
];

const dispatchRows = [
  { time: "04:00–07:00", label: "Off-peak charging", price: "₹2,400–2,800", bg: "bg-emerald-50", bar: "bg-emerald-400", color: "text-emerald-700", pct: "55%" },
  { time: "10:00–14:00", label: "Solar absorption",  price: "₹2,000–2,500", bg: "bg-amber-50",   bar: "bg-amber-400",   color: "text-amber-700",  pct: "35%" },
  { time: "17:00–21:00", label: "Evening peak discharge", price: "₹5,500–7,200", bg: "bg-red-50", bar: "bg-red-400", color: "text-red-600", pct: "88%" },
];

export default function DemandResponseSection() {
  return (
    <section id="demand-response" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/60">
      <div className="max-w-7xl mx-auto space-y-10">

        {/* ── Header ── */}
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
            Demand Response
          </p>
          <h2 className="text-4xl font-extrabold tracking-tight mb-3">
            BESS as the primary DR responder
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Unlike solar or wind, BESS can be dispatched precisely, instantly,
            and repeatedly in both directions.
          </p>
        </div>

        {/* ── Chart — full natural size ── */}
        <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm">
          <Image
            src="/renewable-windows-light.png"
            alt="Renewable production windows — Solar, Wind and BESS power curves across the day"
            width={1400}
            height={788}
            className="w-full h-auto"
          />
        </div>

        {/* ── Mode cards ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Mode 1 */}
          <Card className="border-border shadow-sm overflow-hidden flex flex-col">
            <div className="h-[3px] bg-emerald-500 shrink-0" />
            <CardContent className="pt-6 pb-7 px-7 flex flex-col gap-5 flex-1">

              <div className="flex items-start justify-between gap-3">
                <h3 className="text-[15px] font-bold leading-snug">Mode 1: Frequency Response</h3>
                <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-0 text-[10px] font-bold uppercase tracking-wider shrink-0 mt-0.5">
                  Automatic
                </Badge>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed -mt-2">
                The BESS inverter detects grid frequency deviations and responds in milliseconds — no EMS instruction or human intervention required.
              </p>

              <table className="w-full">
                <tbody>
                  {specRows.map(([k, v]) => (
                    <tr key={k} className="border-b border-border last:border-0">
                      <td className="py-2 pr-4 text-[12px] text-muted-foreground w-[48%] align-top">{k}</td>
                      <td className="py-2 text-[12px] font-semibold text-foreground align-top">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="rounded-xl bg-emerald-50 border border-emerald-100 px-4 py-3.5 space-y-2.5 mt-auto">
                <div className="flex items-start gap-2.5 text-xs text-emerald-800">
                  <span className="mt-1 w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span><strong>Freq &lt; 49.9 Hz</strong> — Demand &gt; supply → BESS <strong>discharges</strong> immediately</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-emerald-800">
                  <span className="mt-1 w-2 h-2 rounded-full bg-blue-400 shrink-0" />
                  <span><strong>Freq &gt; 50.05 Hz</strong> — Supply &gt; demand → BESS <strong>charges</strong> (absorbs excess)</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Mode 2 */}
          <Card className="border-border shadow-sm overflow-hidden flex flex-col">
            <div className="h-[3px] bg-blue-500 shrink-0" />
            <CardContent className="pt-6 pb-7 px-7 flex flex-col gap-5 flex-1">

              <div className="flex items-start justify-between gap-3">
                <h3 className="text-[15px] font-bold leading-snug">Mode 2: Economic Dispatch</h3>
                <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-0 text-[10px] font-bold uppercase tracking-wider shrink-0 mt-0.5">
                  Scheduled
                </Badge>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed -mt-2">
                The EMS analyses IEX day-ahead prices every 30 minutes and generates an optimised charge/discharge schedule for the next 24 hours.
              </p>

              <div className="flex flex-col gap-3">
                {dispatchRows.map((r) => (
                  <div key={r.time} className={`rounded-xl ${r.bg} px-4 py-3`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-foreground">{r.time}</span>
                      <span className={`text-xs font-bold ${r.color}`}>{r.price}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div className="flex-1 h-1.5 bg-black/8 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${r.bar}`} style={{ width: r.pct }} />
                      </div>
                      <span className="text-[10px] text-muted-foreground shrink-0">{r.label}</span>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed border-t border-border pt-4 mt-auto">
                EMS fetches IEX DAM/RTM prices → calculates solar/wind forecast → identifies windows → sends dispatch commands to BMS → re-optimises every 15 min.
              </p>
            </CardContent>
          </Card>

        </div>
      </div>
    </section>
  );
}
