import SlideLayout from "../SlideLayout";
import bgImg from "@/assets/slide4-bg-nordic-datacenter.jpg";
import bodenImg from "@/assets/site-boden.jpg";
import utansjoImg from "@/assets/site-utansjo.jpg";

const sites = [
  {
    name: "Boden",
    region: "SE1",
    country: "Sweden",
    capacity: "12 MW",
    services: "FCR-D, mFRR",
    image: bodenImg,
  },
  {
    name: "Utansjö",
    region: "SE2",
    country: "Sweden",
    capacity: "2 MW",
    services: "mFRR, FFR",
    image: utansjoImg,
  },
];

const executionBullets = [
  {
    label: "The Origin",
    text: "Started in 2018; pivoted in 2020 to energy markets, developing sophisticated systems powering today's solutions",
  },
  {
    label: "The Execution",
    text: "Our servers absorb excess generation the grid cannot take, increasing baseline site revenues by 5 to 6x",
  },
  {
    label: "",
    text: "Our proprietary Edge Controller drives sub-second responses live today",
  },
  {
    label: "",
    text: "Our Cloud Fleet Manager and AI Operations Engine are scaling this to fully automate multi-site dispatch",
  },
];

const Slide4 = () => (
  <SlideLayout bgImage={bgImg} overlay="bg-black/75">
    <div className="flex flex-col h-full px-24 pt-16 pb-12">
      {/* Header */}
      <p className="text-accent uppercase tracking-[0.3em] text-xl font-bold mb-3 text-shadow-sm">Live Operations</p>
      <h2 className="text-6xl font-black text-foreground tracking-tight mb-2 text-shadow-hero">
        The <span className="text-accent">Proof</span>
      </h2>
      <p className="text-2xl text-foreground/80 mb-2 text-shadow-sm leading-snug">
        Before we offer it to others — <span className="text-foreground font-semibold">we prove the core technology on ourselves.</span>
      </p>
      <p className="text-lg text-foreground/60 mb-6 text-shadow-sm">
        Flexionics operates two hybrid data centre sites in Sweden, serving as the live proving ground for our proprietary operational stack:
      </p>

      {/* Site cards */}
      <div className="flex gap-6 mb-8">
        {sites.map((site, i) => (
          <div key={i} className="flex-1 relative rounded-2xl overflow-hidden h-[280px]">
            <img src={site.image} alt={site.name} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70" />

            <div className="relative z-10 p-8 flex flex-col h-full justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-baseline gap-3">
                    <h3 className="text-5xl font-black text-foreground text-shadow-hero">{site.name}</h3>
                    <span className="text-foreground/70 text-2xl">{site.region}, {site.country}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-slide-emerald/20 border border-slide-emerald/40 rounded-full px-5 py-2">
                    <div className="w-3 h-3 rounded-full bg-slide-emerald animate-pulse" />
                    <span className="text-slide-emerald text-lg font-bold uppercase tracking-wider">Live</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-10">
                <div>
                  <p className="text-sm text-foreground/60 uppercase tracking-widest mb-1">Capacity</p>
                  <p className="text-4xl font-bold text-accent">{site.capacity}</p>
                </div>
                <div>
                  <p className="text-sm text-foreground/60 uppercase tracking-widest mb-1">Services</p>
                  <p className="text-4xl font-bold text-foreground">{site.services}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Execution bullets — no box, just styled list */}
      <div className="space-y-3 flex-1">
        {executionBullets.map((b, i) => (
          <div key={i} className="flex gap-4 items-start text-2xl leading-relaxed">
            <span className="text-accent mt-1 shrink-0 text-2xl">●</span>
            <p className="text-foreground/80 text-shadow-sm">
              {b.label && <span className="font-bold text-foreground">{b.label}: </span>}
              {b.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

export default Slide4;
