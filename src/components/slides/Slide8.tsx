import SlideLayout from "../SlideLayout";
import batteryImg from "@/assets/battery-storage.jpg";

const uses = [
  { pct: "40%", label: "Site Expansion", desc: "Scale to 50MW managed capacity" },
  { pct: "25%", label: "AI Platform", desc: "Autonomous grid optimization" },
  { pct: "20%", label: "Market Entry", desc: "Finland, Denmark, Germany" },
  { pct: "15%", label: "Working Capital", desc: "Team growth & operations" },
];

const Slide8 = () => (
  <SlideLayout bgImage={batteryImg} overlay="bg-black/75">
    <div className="flex flex-col items-center justify-center h-full p-24 text-center">
      <p className="text-accent uppercase tracking-[0.3em] text-sm font-medium mb-6">The Ask</p>
      <h2 className="text-[140px] font-black text-foreground leading-none mb-4">
        €10M
      </h2>
      <p className="text-2xl text-muted-foreground mb-20">Series A · Growth Round</p>
      <div className="flex gap-8 w-full max-w-[1200px]">
        {uses.map((u, i) => (
          <div key={i} className="flex-1 bg-card/60 backdrop-blur border border-border rounded-2xl p-8">
            <p className="text-4xl font-black text-accent mb-2">{u.pct}</p>
            <p className="text-lg font-bold text-foreground mb-1">{u.label}</p>
            <p className="text-sm text-muted-foreground">{u.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

export default Slide8;
