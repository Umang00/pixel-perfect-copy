import SlideLayout from "../SlideLayout";

const metrics = [
  { value: ">€6M", label: "Revenue to Date", color: "text-[hsl(var(--slide-emerald))]" },
  { value: "11,245", label: "Grid Activations", color: "text-accent" },
  { value: "14 MW", label: "Managed Capacity", color: "text-[hsl(var(--slide-data-blue))]" },
  { value: "99.97%", label: "Availability", color: "text-foreground" },
  { value: "4,200t", label: "CO₂ Avoided", color: "text-[hsl(var(--slide-emerald))]" },
  { value: "2", label: "Live Sites", color: "text-[hsl(var(--slide-energy))]" },
];

const Slide5 = () => (
  <SlideLayout className="bg-background">
    <div className="flex flex-col h-full p-24">
      <p className="text-accent uppercase tracking-[0.3em] text-sm font-medium mb-4">Traction</p>
      <h2 className="text-6xl font-black text-foreground tracking-tight mb-20">
        By the Numbers
      </h2>
      <div className="grid grid-cols-3 gap-8 flex-1">
        {metrics.map((m, i) => (
          <div key={i} className="bg-card border border-border rounded-2xl flex flex-col items-center justify-center p-10">
            <p className={`text-7xl font-black ${m.color} mb-4`}>{m.value}</p>
            <p className="text-muted-foreground text-lg uppercase tracking-widest">{m.label}</p>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

export default Slide5;
