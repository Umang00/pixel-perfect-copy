import SlideLayout from "../SlideLayout";
import heroImg from "@/assets/hero-datacenter-dusk.jpg";
import serverImg from "@/assets/server-room-blue.jpg";

const sites = [
  {
    img: heroImg,
    name: "Boden",
    capacity: "12 MW",
    type: "Data Centre FaaS",
    stats: [
      { label: "Activations", value: "8,200+" },
      { label: "Revenue", value: "€3.8M" },
      { label: "Uptime", value: "99.97%" },
    ],
  },
  {
    img: serverImg,
    name: "Utansjö",
    capacity: "2 MW",
    type: "Wind + Heating",
    stats: [
      { label: "Activations", value: "3,045" },
      { label: "Revenue", value: "€1.2M" },
      { label: "CO₂ Saved", value: "4,200t" },
    ],
  },
];

const Slide4 = () => (
  <SlideLayout className="bg-background">
    <div className="flex flex-col h-full p-24">
      <p className="text-accent uppercase tracking-[0.3em] text-sm font-medium mb-4">Live Operations</p>
      <h2 className="text-6xl font-black text-foreground tracking-tight mb-16">
        The Proof
      </h2>
      <div className="flex gap-10 flex-1">
        {sites.map((site, i) => (
          <div key={i} className="flex-1 rounded-2xl overflow-hidden bg-card border border-border">
            <div className="relative h-[280px]">
              <img src={site.img} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              <div className="absolute top-6 right-6 flex items-center gap-2 bg-[hsl(var(--slide-emerald))]/20 border border-[hsl(var(--slide-emerald))]/40 rounded-full px-4 py-1.5">
                <div className="w-2 h-2 rounded-full bg-[hsl(var(--slide-emerald))] animate-pulse" />
                <span className="text-[hsl(var(--slide-emerald))] text-xs font-bold uppercase tracking-wider">Live</span>
              </div>
            </div>
            <div className="p-10">
              <div className="flex items-baseline gap-4 mb-2">
                <h3 className="text-4xl font-black text-foreground">{site.name}</h3>
                <span className="text-3xl font-bold text-accent">{site.capacity}</span>
              </div>
              <p className="text-muted-foreground text-lg mb-8">{site.type}</p>
              <div className="flex gap-8">
                {site.stats.map((s, j) => (
                  <div key={j}>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">{s.label}</p>
                    <p className="text-2xl font-bold text-foreground">{s.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

export default Slide4;
