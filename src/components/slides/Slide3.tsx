import SlideLayout from "../SlideLayout";
import serverImg from "@/assets/server-room-blue.jpg";
import windImg from "@/assets/wind-farm-golden.jpg";
import heroImg from "@/assets/hero-datacenter-dusk.jpg";

const solutions = [
  { img: serverImg, label: "FLEXIBILITY-AS-A-SERVICE", title: "FaaS", desc: "Data centres as grid batteries", accent: "border-accent" },
  { img: windImg, label: "WIND + HEATING", title: "Curtailed → Heat", desc: "Convert excess wind to district heating", accent: "border-[hsl(var(--slide-energy))]" },
  { img: heroImg, label: "AI AUTOMATION", title: "Autonomous Grid", desc: "ML-optimized load shifting in real-time", accent: "border-[hsl(var(--slide-emerald))]" },
];

const Slide3 = () => (
  <SlideLayout className="bg-background">
    <div className="flex flex-col h-full p-24">
      <p className="text-accent uppercase tracking-[0.3em] text-sm font-medium mb-4">Our Response</p>
      <h2 className="text-6xl font-black text-foreground tracking-tight mb-16">
        Three Solutions
      </h2>
      <div className="flex gap-8 flex-1">
        {solutions.map((s, i) => (
          <div key={i} className={`flex-1 relative rounded-2xl overflow-hidden border-t-4 ${s.accent}`}>
            <img src={s.img} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/30" />
            <div className="relative z-10 flex flex-col justify-end h-full p-10">
              <p className="text-accent text-xs tracking-[0.25em] uppercase font-semibold mb-4">{s.label}</p>
              <p className="text-5xl font-black text-foreground mb-3">{s.title}</p>
              <p className="text-muted-foreground text-lg">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

export default Slide3;
