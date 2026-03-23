import SlideLayout from "../SlideLayout";
import heroImg from "@/assets/hero-datacenter-dusk.jpg";
import gridImg from "@/assets/grid-infrastructure.jpg";
import windImg from "@/assets/wind-farm-golden.jpg";
import batteryImg from "@/assets/battery-storage.jpg";

const problems = [
  {
    num: "01",
    title: "The Grid",
    summary: "Frequency deviations rising as synchronous generation disappears.",
    image: gridImg,
  },
  {
    num: "02",
    title: "Wind Operators",
    summary: "Curtailed, penalised — producing energy that can't reach the grid.",
    image: windImg,
  },
  {
    num: "03",
    title: "Batteries",
    summary: "Limited duration, degrading, high capex — can't flex at scale.",
    image: batteryImg,
  },
];

const Slide2 = () => (
  <SlideLayout bgImage={heroImg} overlay="bg-black/88">
    <div className="flex flex-col h-full px-24 pt-16 pb-12">
      {/* Header */}
      <p className="text-accent uppercase tracking-[0.3em] text-xl font-bold mb-4 text-shadow-sm">The Landscape</p>
      <h2 className="text-7xl font-black text-foreground tracking-tight mb-3 text-shadow-hero">
        The <span className="text-accent">Flexibility</span> Gap
      </h2>
      <p className="text-2xl text-muted-foreground mb-10">
        All unsolved — creating value for whoever solves them first.
      </p>

      {/* Image cards */}
      <div className="flex gap-6 flex-1 min-h-0">
        {problems.map((p, i) => (
          <div
            key={i}
            className="flex-1 relative rounded-2xl overflow-hidden"
          >
            {/* Full-bleed image */}
            <img
              src={p.image}
              alt={p.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/30 to-black/50" />

            {/* Text at top */}
            <div className="relative z-10 p-10 flex flex-col h-full">
              <div className="flex items-baseline gap-4 mb-4">
                <span className="text-accent text-2xl font-bold">{p.num}</span>
                <h3 className="text-5xl font-black text-foreground text-shadow-hero">
                  {p.title}
                </h3>
              </div>
              <p className="text-2xl text-foreground/90 leading-snug text-shadow-sm">
                {p.summary}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

export default Slide2;
