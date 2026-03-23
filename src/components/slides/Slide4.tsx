import SlideLayout from "../SlideLayout";
import heroImg from "@/assets/hero-datacenter-dusk.jpg";

const sites = [
  {
    name: "Boden",
    region: "SE1",
    capacity: "12 MW",
    services: "FCR-D, mFRR",
  },
  {
    name: "Utansjö",
    region: "SE2",
    capacity: "2 MW",
    services: "mFRR, FFR",
  },
];

const executionBullets = [
  "Started as Bitcoin mining operation in 2018 — pivoted to grid flexibility in 2020",
  "5–6× revenue increase after pivoting from pure compute to ancillary services",
  "Built proprietary Edge Controller for real-time site-level response",
  "Cloud Fleet Manager orchestrates multi-site dispatch and market bidding",
  "Proven across 11,245+ mFRR activations with 99%+ delivery accuracy",
];

const Slide4 = () => (
  <SlideLayout bgImage={heroImg} overlay="bg-black/82">
    <div className="flex flex-col h-full p-24">
      <p className="text-accent uppercase tracking-[0.3em] text-xl font-bold mb-4 text-shadow-sm">Live Operations</p>
      <h2 className="text-7xl font-black text-foreground tracking-tight mb-3 text-shadow-hero">
        The <span className="text-accent">Proof</span>
      </h2>
      <p className="text-2xl text-foreground/70 mb-12 text-shadow-sm">
        Before we offer it to others — we prove the core technology on ourselves.
      </p>
      <div className="flex gap-8 mb-10">
        {sites.map((site, i) => (
          <div key={i} className="flex-1 bg-card/70 backdrop-blur border border-border rounded-2xl p-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-baseline gap-3">
                <h3 className="text-5xl font-black text-foreground">{site.name}</h3>
                <span className="text-foreground/60 text-xl">{site.region}</span>
              </div>
              <div className="flex items-center gap-2 bg-slide-emerald/20 border border-slide-emerald/40 rounded-full px-4 py-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-slide-emerald animate-pulse" />
                <span className="text-slide-emerald text-sm font-bold uppercase tracking-wider">Live</span>
              </div>
            </div>
            <div className="flex gap-8">
              <div>
                <p className="text-sm text-foreground/60 uppercase tracking-widest mb-1">Capacity</p>
                <p className="text-3xl font-bold text-accent">{site.capacity}</p>
              </div>
              <div>
                <p className="text-sm text-foreground/60 uppercase tracking-widest mb-1">Services</p>
                <p className="text-3xl font-bold text-foreground">{site.services}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-card/50 backdrop-blur border border-border rounded-2xl p-8 flex-1">
        <p className="text-sm text-accent uppercase tracking-widest font-bold mb-4">Execution Highlights</p>
        <ul className="space-y-3">
          {executionBullets.map((b, i) => (
            <li key={i} className="flex gap-3 text-foreground/70 text-xl leading-relaxed">
              <span className="text-accent mt-0.5 shrink-0">▸</span>
              {b}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </SlideLayout>
);

export default Slide4;
