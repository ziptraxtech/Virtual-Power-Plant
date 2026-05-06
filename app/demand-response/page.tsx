import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function DemandResponsePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
          <svg className="w-8 h-8 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight mb-3">Demand Response</h1>
        <p className="text-lg text-muted-foreground max-w-md">
          This section is coming soon. Our BESS-powered demand response platform will be documented here.
        </p>
      </main>
      <Footer />
    </>
  );
}
