import SlideLayout from "../SlideLayout";
import gridImg from "@/assets/grid-infrastructure.jpg";
import windImg from "@/assets/wind-farm-golden.jpg";
import batteryImg from "@/assets/battery-storage.jpg";

const problems = [
  { img: gridImg, label: "GRID CONGESTION", stat: "42.5%", desc: "of wind curtailed in Northern Sweden" },
  { img: windImg, label: "STRANDED RENEWABLES", stat: "€1.2B", desc: "in wasted clean energy annually" },
  { img: batteryImg, label: "INFLEXIBLE DEMAND", stat: "87%", desc: "of industrial loads are static" },
];

const Slide2 = () => (
  <SlideLayout className="bg-background">
    <div className="flex flex-col h-full p-24">
      <p className="text-accent uppercase tracking-[0.3em] text-sm font-medium mb-4">The Problem</p>
      <h2 className="text-6xl font-black text-foreground tracking-tight mb-16">
        The Flexibility Gap
      </h2>
      <div className="flex gap-8 flex-1">
        {problems.map((p, i) => (
          <div key={i} className="flex-1 relative rounded-2xl overflow-hidden group">
            <img src={p.img} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            <div className="relative z-10 flex flex-col justify-end h-full p-10">
              <p className="text-accent text-xs tracking-[0.25em] uppercase font-semibold mb-3">{p.label}</p>
              <p className="text-6xl font-black text-foreground mb-2">{p.stat}</p>
              <p className="text-muted-foreground text-lg">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

export default Slide2;
