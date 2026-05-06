"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { buttonVariants } from "@/components/ui/button";
import { Check, ChevronLeft, Sun, Wind, Zap, Building2, ArrowRight } from "lucide-react";

type Role = "seller" | "buyer" | null;
type EnergyType = "solar" | "wind" | null;
type TradingType = "day-ahead" | "intraday" | "both" | null;

interface SellerData {
  energyType: EnergyType;
  companyName: string;
  gstNo: string;
  location: string;
  phone: string;
  tradingType: TradingType;
}

interface BuyerData {
  kwRequirement: string;
  tradingType: TradingType;
  companyName: string;
  gstNo: string;
  location: string;
}

const SELLER_STEPS = ["Role", "Energy Source", "Company Details", "Trading Preference", "Review"];
const BUYER_STEPS = ["Role", "Requirements", "Company Details", "Review"];

function StepIndicator({ steps, current }: { steps: string[]; current: number }) {
  return (
    <div className="flex items-center justify-center gap-0 mb-10 overflow-x-auto pb-1">
      {steps.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div key={label} className="flex items-center">
            <div className="flex flex-col items-center gap-1.5 min-w-[60px]">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all",
                  done && "bg-primary text-white",
                  active && "bg-primary text-white ring-4 ring-primary/20",
                  !done && !active && "bg-border text-muted-foreground"
                )}
              >
                {done ? <Check className="w-3.5 h-3.5" /> : i + 1}
              </div>
              <span className={cn("text-[10px] font-semibold whitespace-nowrap", active ? "text-primary" : "text-muted-foreground")}>
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={cn("h-px w-8 sm:w-12 mb-5 mx-1 transition-all", i < current ? "bg-primary" : "bg-border")} />
            )}
          </div>
        );
      })}
    </div>
  );
}

function RoleCard({
  icon,
  title,
  desc,
  selected,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-full text-left p-6 rounded-2xl border-2 transition-all duration-150 cursor-pointer hover:shadow-lg",
        selected
          ? "border-primary bg-primary/5 shadow-md"
          : "border-border bg-white hover:border-primary/40"
      )}
    >
      <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-4", selected ? "bg-primary" : "bg-slate-100")}>
        <span className={selected ? "text-white" : "text-muted-foreground"}>{icon}</span>
      </div>
      <div className="text-base font-bold mb-1">{title}</div>
      <div className="text-sm text-muted-foreground leading-relaxed">{desc}</div>
      {selected && (
        <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-primary">
          <Check className="w-3.5 h-3.5" /> Selected
        </div>
      )}
    </button>
  );
}

function OptionCard({
  icon,
  title,
  desc,
  selected,
  onClick,
  accentColor = "primary",
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  selected: boolean;
  onClick: () => void;
  accentColor?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-full text-left p-5 rounded-2xl border-2 transition-all duration-150 cursor-pointer hover:shadow-md",
        selected ? "border-primary bg-primary/5 shadow-sm" : "border-border bg-white hover:border-primary/30"
      )}
    >
      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-3", selected ? "bg-primary" : "bg-slate-100")}>
        <span className={selected ? "text-white" : "text-muted-foreground"}>{icon}</span>
      </div>
      <div className="font-bold text-sm mb-0.5">{title}</div>
      <div className="text-xs text-muted-foreground">{desc}</div>
    </button>
  );
}

function FormField({ label, id, children, hint }: { label: string; id: string; children: React.ReactNode; hint?: string }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-sm font-semibold">{label}</Label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-start py-3 border-b border-border last:border-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-semibold text-right max-w-[55%]">{value}</span>
    </div>
  );
}

export default function B2BForm() {
  const [role, setRole] = useState<Role>(null);
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const [seller, setSeller] = useState<SellerData>({
    energyType: null,
    companyName: "",
    gstNo: "",
    location: "",
    phone: "",
    tradingType: null,
  });

  const [buyer, setBuyer] = useState<BuyerData>({
    kwRequirement: "",
    tradingType: null,
    companyName: "",
    gstNo: "",
    location: "",
  });

  const steps = role === "seller" ? SELLER_STEPS : BUYER_STEPS;
  const totalSteps = steps.length;

  const canAdvance = (): boolean => {
    if (step === 0) return role !== null;
    if (role === "seller") {
      if (step === 1) return seller.energyType !== null;
      if (step === 2) return !!(seller.companyName && seller.gstNo && seller.location && seller.phone);
      if (step === 3) return seller.tradingType !== null;
    }
    if (role === "buyer") {
      if (step === 1) return !!(buyer.kwRequirement && buyer.tradingType);
      if (step === 2) return !!(buyer.companyName && buyer.gstNo && buyer.location);
    }
    return true;
  };

  const next = () => setStep((s) => Math.min(s + 1, totalSteps - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  if (submitted) {
    return (
      <Card className="shadow-lg border-border">
        <CardContent className="pt-12 pb-12 flex flex-col items-center text-center gap-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-2">
            <Check className="w-8 h-8 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">Application Submitted!</h2>
          <p className="text-muted-foreground max-w-sm">
            Your registration as a <strong>{role}</strong> has been received. Our team will verify your details and reach out within 2 business days.
          </p>
          <button
            onClick={() => { setSubmitted(false); setStep(0); setRole(null); }}
            className={cn(buttonVariants(), "mt-4")}
          >
            Submit Another
          </button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg border-border">
      <CardContent className="pt-8 pb-8 px-6 sm:px-8">
        <StepIndicator steps={steps} current={step} />

        {/* ── STEP 0: Role ─────────────────────────── */}
        {step === 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold mb-1">Are you a Buyer or Seller?</h2>
            <p className="text-sm text-muted-foreground mb-6">Choose your role on the VPP Energy platform.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <RoleCard
                icon={<Building2 className="w-5 h-5" />}
                title="Seller"
                desc="I own solar or wind generation assets and want to sell energy through the BESS network."
                selected={role === "seller"}
                onClick={() => { setRole("seller"); }}
              />
              <RoleCard
                icon={<Zap className="w-5 h-5" />}
                title="Buyer"
                desc="I need reliable renewable energy for my EV fleet, factory, or commercial facility."
                selected={role === "buyer"}
                onClick={() => { setRole("buyer"); }}
              />
            </div>
          </div>
        )}

        {/* ── SELLER STEP 1: Energy source ─────────── */}
        {step === 1 && role === "seller" && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold mb-1">What type of energy do you generate?</h2>
            <p className="text-sm text-muted-foreground mb-6">Select your primary renewable energy source.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <OptionCard
                icon={<Sun className="w-5 h-5" />}
                title="Solar Energy"
                desc="Photovoltaic generation — typically peaks between 10 AM and 2 PM."
                selected={seller.energyType === "solar"}
                onClick={() => setSeller((s) => ({ ...s, energyType: "solar" }))}
              />
              <OptionCard
                icon={<Wind className="w-5 h-5" />}
                title="Wind Energy"
                desc="Wind turbine generation — variable, often strongest at night or coastal areas."
                selected={seller.energyType === "wind"}
                onClick={() => setSeller((s) => ({ ...s, energyType: "wind" }))}
              />
            </div>
          </div>
        )}

        {/* ── SELLER STEP 2: Company details ────────── */}
        {step === 2 && role === "seller" && (
          <div className="space-y-5">
            <h2 className="text-xl font-bold mb-1">Company Details</h2>
            <p className="text-sm text-muted-foreground mb-6">Provide your business information for verification.</p>
            <FormField label="Company Name" id="s-company">
              <Input
                id="s-company"
                placeholder="e.g. Rajasthan Solar Power Pvt. Ltd."
                value={seller.companyName}
                onChange={(e) => setSeller((s) => ({ ...s, companyName: e.target.value }))}
                className="h-10"
              />
            </FormField>
            <FormField label="GST Number" id="s-gst" hint="15-character GSTIN as registered with the government">
              <Input
                id="s-gst"
                placeholder="e.g. 08AAAAA0000A1Z5"
                value={seller.gstNo}
                onChange={(e) => setSeller((s) => ({ ...s, gstNo: e.target.value.toUpperCase() }))}
                className="h-10 font-mono tracking-wider"
                maxLength={15}
              />
            </FormField>
            <FormField label="Plant / Registered Location" id="s-location">
              <Input
                id="s-location"
                placeholder="e.g. Jaisalmer, Rajasthan"
                value={seller.location}
                onChange={(e) => setSeller((s) => ({ ...s, location: e.target.value }))}
                className="h-10"
              />
            </FormField>
            <FormField label="Contact Phone" id="s-phone">
              <Input
                id="s-phone"
                type="tel"
                placeholder="e.g. +91 98765 43210"
                value={seller.phone}
                onChange={(e) => setSeller((s) => ({ ...s, phone: e.target.value }))}
                className="h-10"
              />
            </FormField>
          </div>
        )}

        {/* ── SELLER STEP 3: Trading preference ─────── */}
        {step === 3 && role === "seller" && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold mb-1">Trading Preference</h2>
            <p className="text-sm text-muted-foreground mb-6">
              Choose which IEX markets you want to participate in for selling your energy.
            </p>
            <div className="grid grid-cols-1 gap-3">
              {([
                {
                  id: "day-ahead" as TradingType,
                  title: "Day-Ahead Market (DAM)",
                  desc: "Schedule sell orders for the next day across 96 fifteen-minute blocks. Gate closure at 12:00 PM IST (D−1). Uniform price auction — predictable, stable pricing.",
                  badge: "96 blocks/day · Gate D−1 12:00 PM",
                },
                {
                  id: "intraday" as TradingType,
                  title: "Intraday / Real-Time Market (RTM)",
                  desc: "Sell opportunistically within the same day. Gate closure 1 hour before delivery. Typically commands a 10–20% premium over DAM prices.",
                  badge: "Gate T−1h · 10–20% DAM premium",
                },
                {
                  id: "both" as TradingType,
                  title: "Both Markets",
                  desc: "Maximise revenue by participating in DAM for base load and using RTM for surplus or price-spike opportunities. BESS auto-bidding handles switching.",
                  badge: "Recommended · Auto BESS bidding",
                },
              ] as { id: TradingType; title: string; desc: string; badge: string }[]).map((opt) => (
                <button
                  key={opt.id!}
                  type="button"
                  onClick={() => setSeller((s) => ({ ...s, tradingType: opt.id }))}
                  className={cn(
                    "w-full text-left p-5 rounded-2xl border-2 transition-all duration-150",
                    seller.tradingType === opt.id
                      ? "border-primary bg-primary/5 shadow-sm"
                      : "border-border bg-white hover:border-primary/30 hover:shadow-sm"
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-bold text-sm mb-1">{opt.title}</div>
                      <div className="text-xs text-muted-foreground leading-relaxed mb-2">{opt.desc}</div>
                      <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">{opt.badge}</span>
                    </div>
                    <div className={cn(
                      "w-5 h-5 rounded-full border-2 shrink-0 mt-0.5 flex items-center justify-center",
                      seller.tradingType === opt.id ? "border-primary bg-primary" : "border-border"
                    )}>
                      {seller.tradingType === opt.id && <Check className="w-3 h-3 text-white" />}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── SELLER STEP 4: Review ─────────────────── */}
        {step === 4 && role === "seller" && (
          <div>
            <h2 className="text-xl font-bold mb-1">Review Your Application</h2>
            <p className="text-sm text-muted-foreground mb-6">Please confirm your details before submitting.</p>
            <div className="bg-slate-50 rounded-2xl px-5 divide-y divide-border border border-border mb-6">
              <ReviewRow label="Role" value="Seller" />
              <ReviewRow label="Energy Source" value={seller.energyType === "solar" ? "☀️ Solar Energy" : "🌬️ Wind Energy"} />
              <ReviewRow label="Company Name" value={seller.companyName} />
              <ReviewRow label="GST Number" value={seller.gstNo} />
              <ReviewRow label="Location" value={seller.location} />
              <ReviewRow label="Phone" value={seller.phone} />
              <ReviewRow
                label="Trading Market"
                value={seller.tradingType === "day-ahead" ? "Day-Ahead Market (DAM)" : seller.tradingType === "intraday" ? "Intraday / RTM" : "Both Markets"}
              />
            </div>
          </div>
        )}

        {/* ── BUYER STEP 1: Requirements ────────────── */}
        {step === 1 && role === "buyer" && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold mb-1">Energy Requirements</h2>
            <p className="text-sm text-muted-foreground mb-2">Tell us about your energy needs.</p>

            <FormField label="Energy Requirement (kW)" id="b-kw" hint="Enter your peak power demand in kilowatts">
              <div className="relative">
                <Input
                  id="b-kw"
                  type="number"
                  placeholder="e.g. 500"
                  min="1"
                  value={buyer.kwRequirement}
                  onChange={(e) => setBuyer((b) => ({ ...b, kwRequirement: e.target.value }))}
                  className="h-10 pr-12"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-muted-foreground">kW</span>
              </div>
            </FormField>

            <div className="space-y-3">
              <Label className="text-sm font-semibold">Trading Preference</Label>
              <p className="text-xs text-muted-foreground">Which IEX market do you want to buy energy from?</p>
              <div className="grid grid-cols-1 gap-3">
                {([
                  {
                    id: "day-ahead" as TradingType,
                    title: "Day-Ahead Market (DAM)",
                    desc: "Pre-schedule energy purchases for the next day. Predictable pricing, settled at Market Clearing Price.",
                    badge: "Gate D−1 12:00 PM · INR settlement D+3",
                  },
                  {
                    id: "intraday" as TradingType,
                    title: "Intraday / Real-Time Market (RTM)",
                    desc: "Buy energy within the day to meet unexpected demand spikes. Higher flexibility, slightly higher cost.",
                    badge: "Gate T−1h · Continuous matching",
                  },
                  {
                    id: "both" as TradingType,
                    title: "Both Markets",
                    desc: "Use DAM for your base load and RTM to top up during peak demand. Most flexible option.",
                    badge: "Recommended for large consumers",
                  },
                ] as { id: TradingType; title: string; desc: string; badge: string }[]).map((opt) => (
                  <button
                    key={opt.id!}
                    type="button"
                    onClick={() => setBuyer((b) => ({ ...b, tradingType: opt.id }))}
                    className={cn(
                      "w-full text-left p-4 rounded-2xl border-2 transition-all duration-150",
                      buyer.tradingType === opt.id
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-border bg-white hover:border-primary/30"
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="font-bold text-sm mb-1">{opt.title}</div>
                        <div className="text-xs text-muted-foreground leading-relaxed mb-2">{opt.desc}</div>
                        <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">{opt.badge}</span>
                      </div>
                      <div className={cn(
                        "w-5 h-5 rounded-full border-2 shrink-0 mt-0.5 flex items-center justify-center",
                        buyer.tradingType === opt.id ? "border-primary bg-primary" : "border-border"
                      )}>
                        {buyer.tradingType === opt.id && <Check className="w-3 h-3 text-white" />}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── BUYER STEP 2: Company details ─────────── */}
        {step === 2 && role === "buyer" && (
          <div className="space-y-5">
            <h2 className="text-xl font-bold mb-1">Company Details</h2>
            <p className="text-sm text-muted-foreground mb-6">Provide your business information for verification.</p>
            <FormField label="Company Name" id="b-company">
              <Input
                id="b-company"
                placeholder="e.g. Bengaluru EV Fleet Solutions Pvt. Ltd."
                value={buyer.companyName}
                onChange={(e) => setBuyer((b) => ({ ...b, companyName: e.target.value }))}
                className="h-10"
              />
            </FormField>
            <FormField label="GST Number" id="b-gst" hint="15-character GSTIN as registered with the government">
              <Input
                id="b-gst"
                placeholder="e.g. 29AAAAA0000A1Z5"
                value={buyer.gstNo}
                onChange={(e) => setBuyer((b) => ({ ...b, gstNo: e.target.value.toUpperCase() }))}
                className="h-10 font-mono tracking-wider"
                maxLength={15}
              />
            </FormField>
            <FormField label="Business Location" id="b-location">
              <Input
                id="b-location"
                placeholder="e.g. Whitefield, Bengaluru, Karnataka"
                value={buyer.location}
                onChange={(e) => setBuyer((b) => ({ ...b, location: e.target.value }))}
                className="h-10"
              />
            </FormField>
          </div>
        )}

        {/* ── BUYER STEP 3: Review ──────────────────── */}
        {step === 3 && role === "buyer" && (
          <div>
            <h2 className="text-xl font-bold mb-1">Review Your Application</h2>
            <p className="text-sm text-muted-foreground mb-6">Please confirm your details before submitting.</p>
            <div className="bg-slate-50 rounded-2xl px-5 divide-y divide-border border border-border mb-6">
              <ReviewRow label="Role" value="Buyer" />
              <ReviewRow label="Energy Requirement" value={`${buyer.kwRequirement} kW`} />
              <ReviewRow
                label="Trading Market"
                value={buyer.tradingType === "day-ahead" ? "Day-Ahead Market (DAM)" : buyer.tradingType === "intraday" ? "Intraday / RTM" : "Both Markets"}
              />
              <ReviewRow label="Company Name" value={buyer.companyName} />
              <ReviewRow label="GST Number" value={buyer.gstNo} />
              <ReviewRow label="Location" value={buyer.location} />
            </div>
          </div>
        )}

        {/* ── Navigation ───────────────────────────── */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
          {step > 0 ? (
            <button
              type="button"
              onClick={back}
              className={cn(buttonVariants({ variant: "outline" }), "gap-2")}
            >
              <ChevronLeft className="w-4 h-4" /> Back
            </button>
          ) : (
            <div />
          )}

          {step < totalSteps - 1 ? (
            <button
              type="button"
              onClick={next}
              disabled={!canAdvance()}
              className={cn(
                buttonVariants(),
                "gap-2",
                !canAdvance() && "opacity-40 pointer-events-none"
              )}
            >
              Continue <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className={cn(buttonVariants(), "gap-2 bg-emerald-600 hover:bg-emerald-700")}
            >
              <Check className="w-4 h-4" /> Submit Application
            </button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
