import SlideLayout from "../SlideLayout";
import serverImg from "@/assets/server-room-blue.jpg";

const solutions = [
  {
    label: "FLEXIBILITY-AS-A-SERVICE (FaaS)",
    audience: "Data Centre Operators & Industrial Sites",
    title: "FaaS",
    bullets: [
      "Turn compute infrastructure into a grid-balancing asset",
      "Earn ancillary service revenue (FCR-D, mFRR, FFR) without disrupting operations",
      "We install, integrate, and manage — clients earn from day one",
    ],
    accent: "border-accent",
    accentText: "text-accent",
  },
  {
    label: "WIND + HEATING",
    audience: "Wind Farm Owners & Municipalities",
    title: "Curtailed → Heat",
    bullets: [
      "Convert curtailed wind energy into district heating",
      "Monetise energy that would otherwise be wasted",
      "Reduces fossil fuel dependency in heating networks",
    ],
    accent: "border-[hsl(var(--slide-energy))]",
    accentText: "text-[hsl(var(--slide-energy))]",
  },
  {
    label: "AI-POWERED AUTOMATION",
    audience: "Grid Operators & Asset Managers",
    title: "Autonomous Grid",
    bullets: [
      "ML-optimized load shifting across distributed assets in real-time",
      "Predictive scheduling maximises revenue from multiple market windows",
      "Multi-agent LLM pipeline for autonomous fleet management",
      "Edge Controller + Cloud Fleet Manager architecture",
    ],
    accent: "border-[hsl(var(--slide-emerald))]",
    accentText: "text-[hsl(var(--slide-emerald))]",
  },
];

const Slide3 = () => (
  <SlideLayout bgImage={serverImg} overlay="bg-black/85">
    <div className="flex flex-col h-full p-24">
      <p className="text-accent uppercase tracking-[0.3em] text-sm font-medium mb-4">Our Response</p>
      <h2 className="text-6xl font-black text-foreground tracking-tight mb-3">
        Three Solutions
      </h2>
      <p className="text-muted-foreground text-lg mb-12">
        All three powered by our proprietary AI powered technology.
      </p>
      <div className="flex gap-8 flex-1">
        {solutions.map((s, i) => (
          <div key={i} className={`flex-1 bg-card/60 backdrop-blur border border-border rounded-2xl p-8 border-t-4 ${s.accent} flex flex-col`}>
            <p className={`${s.accentText} text-xs tracking-[0.2em] uppercase font-semibold mb-2`}>{s.label}</p>
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-4">
              For: {s.audience}
            </p>
            <p className="text-3xl font-black text-foreground mb-6">{s.title}</p>
            <ul className="space-y-3 flex-1">
              {s.bullets.map((b, j) => (
                <li key={j} className="flex gap-3 text-muted-foreground text-[14px] leading-relaxed">
                  <span className={`${s.accentText} mt-0.5 shrink-0`}>▸</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

export default Slide3;
