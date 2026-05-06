import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import B2BForm from "@/components/B2BForm";

export default function B2BTradingPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-slate-50/60 min-h-[80vh] py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          {/* Page header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-semibold px-3 py-1.5 rounded-full border border-primary/20 mb-4 uppercase tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              B2B Energy Trading
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight mb-3">
              Join the Platform
            </h1>
            <p className="text-muted-foreground text-lg max-w-md mx-auto">
              Register as a buyer or seller on India&apos;s BESS-powered energy trading network.
            </p>
          </div>
          <B2BForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
