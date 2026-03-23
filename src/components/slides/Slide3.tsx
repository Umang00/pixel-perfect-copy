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
    borderColor: "border-t-accent",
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
    borderColor: "border-t-primary",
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
    borderColor: "border-t-slide-emerald",
  },
];

const Slide3 = () => (
  <SlideLayout bgImage={serverImg} overlay="bg-black/88">
    <div className="flex flex-col h-full p-24">
      <p className="text-accent uppercase tracking-[0.3em] text-xl font-bold mb-4 text-shadow-sm">Our Response</p>
      <h2 className="text-7xl font-black text-foreground tracking-tight mb-3 text-shadow-hero">
        Three <span className="text-accent">Solutions</span>
      </h2>
      <p className="text-foreground/70 text-2xl mb-12 text-shadow-sm">
        All three powered by our proprietary <span className="text-accent font-semibold">AI powered</span> technology.
      </p>
      <div className="flex gap-8 flex-1">
        {solutions.map((s, i) => (
          <div key={i} className={`flex-1 bg-card/70 backdrop-blur border border-border rounded-2xl p-8 border-t-4 ${s.borderColor} flex flex-col`}>
            <p className="text-accent text-sm tracking-[0.2em] uppercase font-bold mb-2">{s.label}</p>
            <p className="text-sm text-foreground/60 uppercase tracking-widest mb-4">
              For: {s.audience}
            </p>
            <p className="text-4xl font-black text-foreground mb-6">{s.title}</p>
            <ul className="space-y-3 flex-1">
              {s.bullets.map((b, j) => (
                <li key={j} className="flex gap-3 text-foreground/70 text-lg leading-relaxed">
                  <span className="text-accent mt-0.5 shrink-0">▸</span>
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
