import SlideLayout from "../SlideLayout";
import batteryImg from "@/assets/battery-storage.jpg";

const metrics = [
  { value: ">$6M", label: "Total Revenue", color: "text-accent" },
  { value: "58%", label: "Ancillary Services Share", color: "text-slide-emerald" },
  { value: "229.5 GWh", label: "Grid Capacity Committed", color: "text-accent" },
  { value: "11,245", label: "mFRR Activations (SE1)", color: "text-slide-emerald" },
  { value: "26.6 GWh", label: "Real Energy Activation Deliveries", color: "text-accent" },
  { value: "$712k", label: "Peak Mth Ancillary Rev (June 2025)", color: "text-slide-emerald" },
];

const Slide5 = () => (
  <SlideLayout bgImage={batteryImg} overlay="bg-black/85">
    <div className="flex flex-col h-full p-24">
      <p className="text-accent uppercase tracking-[0.3em] text-xl font-bold mb-4 text-shadow-sm">Traction</p>
      <h2 className="text-7xl font-black text-foreground tracking-tight mb-10 text-shadow-hero">
        Last 10 months. <span className="text-accent">Real</span> activations. <span className="text-accent">Real</span>{" "}
        revenue.
      </h2>
      <div className="grid grid-cols-3 gap-8 flex-1">
        {metrics.map((m, i) => (
          <div
            key={i}
            className="bg-card/70 backdrop-blur border border-border rounded-2xl flex flex-col items-center justify-center p-10"
          >
            <p className={`text-7xl font-black ${m.color} mb-4`}>{m.value}</p>
            <p className="text-foreground/70 text-lg uppercase tracking-widest text-center font-semibold">{m.label}</p>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

export default Slide5;
