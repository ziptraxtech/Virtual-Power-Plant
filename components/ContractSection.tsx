import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const rows = [
  { param: "Contract type", detail: "Power Purchase Agreement (PPA) — bilateral, platform-matched" },
  { param: "Settlement currency", detail: "INR (₹) per MWh" },
  { param: "Minimum block size", detail: "1 MWh per transaction" },
  { param: "Settlement frequency", detail: "Every 15-minute time block (aligned with IEX RTM)" },
  { param: "Price discovery", detail: "Order book matching (bid/ask) or fixed-price bilateral agreement" },
  {
    param: "Delivery guarantee",
    badge: { label: "98%+ reliability", variant: "green" },
    detail: "BESS buffer ensures delivery regardless of renewable variability",
  },
  {
    param: "Imbalance handling",
    detail: "BESS absorbs imbalance; cost passed to imbalance-causing party per CERC norms",
  },
  { param: "Eligible participants", detail: "Registered solar/wind IPPs, EV fleet operators, DISCOMs, C&I consumers" },
  {
    param: "Regulation",
    badge: { label: "CERC Compliant", variant: "blue" },
    detail: "Full audit trail, 7-year data retention",
  },
];

export default function ContractSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/80">
      <div className="max-w-7xl mx-auto">
        <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
          Contract structure
        </p>
        <h2 className="text-4xl font-extrabold tracking-tight mb-4">
          Standard B2B contract parameters
        </h2>
        <p className="text-lg text-muted-foreground max-w-xl leading-relaxed mb-10">
          Every energy flow corresponds to a bilateral contract between two registered participants on the platform.
        </p>

        <div className="rounded-2xl border border-border overflow-hidden shadow-sm bg-white">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50 hover:bg-slate-50">
                <TableHead className="text-xs font-bold uppercase tracking-wider text-muted-foreground py-3.5 pl-6 w-[28%]">
                  Parameter
                </TableHead>
                <TableHead className="text-xs font-bold uppercase tracking-wider text-muted-foreground py-3.5 pr-6">
                  Detail
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((r) => (
                <TableRow key={r.param} className="hover:bg-slate-50/60">
                  <TableCell className="py-4 pl-6 font-semibold text-sm text-foreground align-top">
                    {r.param}
                  </TableCell>
                  <TableCell className="py-4 pr-6 text-sm text-muted-foreground">
                    {r.badge && (
                      <span
                        className={`inline-flex items-center mr-2 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          r.badge.variant === "green"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {r.badge.label}
                      </span>
                    )}
                    {r.detail}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  );
}
