const stats = [
  { value: "₹2K–7.2K", unit: "", label: "MWh Price Range (IEX)" },
  { value: "98%+", unit: "", label: "Delivery Reliability" },
  { value: "<500", unit: "ms", label: "Frequency Response Time" },
  { value: "96", unit: "", label: "Time Blocks / Day (DAM)" },
];

export default function StatsBar() {
  return (
    <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mt-16 mb-4">
      <div className="bg-slate-900 rounded-2xl px-6 py-8 sm:px-12 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div
            key={i}
            className={`text-center ${i < stats.length - 1 ? "lg:border-r lg:border-white/10" : ""}`}
          >
            <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              <span className="text-blue-400">{s.value}</span>
              {s.unit && (
                <span className="text-white text-xl ml-0.5">{s.unit}</span>
              )}
            </div>
            <div className="text-xs text-white/50 mt-1 uppercase tracking-wider font-medium">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
