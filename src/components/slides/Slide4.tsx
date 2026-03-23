import SlideLayout from "../SlideLayout";
import serverImg from "@/assets/server-room-blue.jpg";

const sites = [
  {
    name: "Boden",
    capacity: "12 MW",
    type: "Data Centre FaaS",
    stats: ["8,200+ Activations", "€3.8M Revenue", "99.97% Uptime"],
  },
  {
    name: "Utansjö",
    capacity: "2 MW",
    type: "Wind + Heating",
    stats: ["3,045 Activations", "€1.2M Revenue", "4,200t CO₂ Saved"],
  },
];

const Slide4 = () => (
  <SlideLayout bgImage={serverImg} overlay="bg-black/75">
    <div className="flex flex-col justify-end h-full p-24">
      <p className="text-accent uppercase tracking-[0.3em] text-sm font-medium mb-4">Live Operations</p>
      <h2 className="text-7xl font-black text-foreground tracking-tight mb-16">
        The Proof
      </h2>
      <div className="flex gap-10">
        {sites.map((site, i) => (
          <div key={i} className="flex-1 bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2.5 h-2.5 rounded-full bg-[hsl(var(--slide-emerald))] animate-pulse" />
              <span className="text-[hsl(var(--slide-emerald))] text-xs font-bold uppercase tracking-wider">Live</span>
            </div>
            <div className="flex items-baseline gap-4 mb-2">
              <h3 className="text-4xl font-black text-foreground">{site.name}</h3>
              <span className="text-3xl font-bold text-accent">{site.capacity}</span>
            </div>
            <p className="text-muted-foreground text-lg mb-6">{site.type}</p>
            <div className="flex flex-wrap gap-4">
              {site.stats.map((s, j) => (
                <span key={j} className="text-sm text-muted-foreground bg-white/5 rounded-full px-4 py-1.5">{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

export default Slide4;
