import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function CTASection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-900 text-center">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-5">
          Ready to trade on India&apos;s energy grid?
        </h2>
        <p className="text-lg text-white/60 mb-10">
          Register your grid connection and start participating in DAM and RTM markets today.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#"
            className={cn(buttonVariants({ size: "lg" }), "bg-white text-slate-900 hover:bg-slate-100 font-bold shadow-lg")}
          >
            Request Platform Access
          </a>
          <a
            href="#"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "border-white/30 text-white hover:bg-white/10 hover:border-white/50 bg-transparent")}
          >
            Read the Documentation
          </a>
        </div>
      </div>
    </section>
  );
}
