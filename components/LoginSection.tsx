import { Card, CardContent } from "@/components/ui/card";

const steps = [
  {
    n: "1",
    title: "Enter registered mobile number",
    desc: "Platform sends a 6-digit OTP via SMS, valid for 5 minutes.",
  },
  {
    n: "2",
    title: "Verify OTP",
    desc: "Confirms mobile ownership. Locked after 5 failed attempts.",
  },
  {
    n: "3",
    title: "Enter Grid Connection ID",
    desc: "Your DISCOM metering point identifier (format: STATE-DISCOM-ZONE-METER, e.g. RJ-JVVNL-JD-00123456).",
  },
  {
    n: "4",
    title: "Platform validates against SLDC registry",
    desc: "On match: session token issued. On mismatch: access denied, incident logged for compliance audit.",
  },
  {
    n: "5",
    title: "Land on your trading dashboard",
    desc: "Role-specific view: Generator, Offtaker, or Aggregator. Sessions expire after 30 minutes of inactivity.",
  },
];

const roles = [
  {
    title: "Generator (Seller)",
    tag: "Seller",
    tagBg: "bg-amber-100 text-amber-700",
    desc: "Solar/wind IPP or BESS operator offering energy blocks for sale. Place Ask orders in DAM and RTM. View generation portfolio and settlement credits.",
  },
  {
    title: "Offtaker (Buyer)",
    tag: "Buyer",
    tagBg: "bg-emerald-100 text-emerald-700",
    desc: "EV fleet operator, C&I consumer, or DISCOM procuring energy. Place Bid orders in DAM and RTM. View delivery schedule and payment ledger.",
  },
  {
    title: "Aggregator",
    tag: "Platform",
    tagBg: "bg-blue-100 text-blue-700",
    desc: "VPP platform operator managing multiple generators and offtakers. Full order book visibility, portfolio optimisation tools, and BESS dispatch controls.",
  },
];

export default function LoginSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/80">
      <div className="max-w-7xl mx-auto">
        <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
          Platform access
        </p>
        <h2 className="text-4xl font-extrabold tracking-tight mb-4">
          Verified access tied to your grid connection
        </h2>
        <p className="text-lg text-muted-foreground max-w-xl leading-relaxed mb-12">
          Every trading account is linked to a verified physical grid connection — ensuring full regulatory traceability under CERC requirements.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Login steps */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-6">
              Login flow — 2-factor verification
            </p>
            <div className="relative flex flex-col gap-0">
              {steps.map((s, i) => (
                <div key={s.n} className="flex gap-5 pb-8 relative">
                  {i < steps.length - 1 && (
                    <div className="absolute left-[15px] top-9 bottom-0 w-px bg-border" />
                  )}
                  <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold shrink-0 z-10">
                    {s.n}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold mb-1">{s.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Roles */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-6">
              User roles
            </p>
            <div className="flex flex-col gap-4">
              {roles.map((r) => (
                <Card key={r.title} className="shadow-sm hover:shadow-md transition-shadow border-border">
                  <CardContent className="py-5 px-6">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-bold">{r.title}</h4>
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${r.tagBg}`}>
                        {r.tag}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
