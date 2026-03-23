import SlideLayout from "../SlideLayout";
import batteryImg from "@/assets/battery-storage.jpg";

const metrics = [
  { value: ">$6M", label: "Total Revenue", color: "text-[hsl(var(--slide-emerald))]" },
  { value: "58%", label: "Ancillary Services Share", color: "text-accent" },
  { value: "229.5 GWh", label: "Grid Capacity Committed", color: "text-[hsl(var(--slide-data-blue))]" },
  { value: "26.6 GWh", label: "Real Energy Activation Deliveries", color: "text-foreground" },
  { value: "11,245", label: "mFRR Activations (SE1)", color: "text-accent" },
  { value: "$712k", label: "Peak Mth Ancillary Rev (June 2025)", color: "text-[hsl(var(--slide-energy))]" },
];

const Slide5 = () => (
  <SlideLayout bgImage={batteryImg} overlay="bg-black/82">
    <div className="flex flex-col h-full p-24">
      <p className="text-accent uppercase tracking-[0.3em] text-sm font-medium mb-4">Traction</p>
      <h2 className="text-6xl font-black text-foreground tracking-tight mb-3">
        By the Numbers
      </h2>
      <p className="text-xl text-muted-foreground mb-16">
        Last 10 months. Real activations. Real revenue.
      </p>
      <div className="grid grid-cols-3 gap-8 flex-1">
        {metrics.map((m, i) => (
          <div key={i} className="bg-card/60 backdrop-blur border border-border rounded-2xl flex flex-col items-center justify-center p-10">
            <p className={`text-6xl font-black ${m.color} mb-4`}>{m.value}</p>
            <p className="text-muted-foreground text-base uppercase tracking-widest text-center">{m.label}</p>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

export default Slide5;
