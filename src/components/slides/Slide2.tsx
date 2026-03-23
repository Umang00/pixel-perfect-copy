import SlideLayout from "../SlideLayout";
import gridImg from "@/assets/grid-infrastructure.jpg";
import windImg from "@/assets/wind-farm-golden.jpg";
import batteryImg from "@/assets/battery-storage.jpg";

const problems = [
  {
    num: "01",
    title: "The Grid",
    summary: "Too slow to absorb renewables — frequency deviations rising as synchronous generation disappears.",
    image: gridImg,
  },
  {
    num: "02",
    title: "Wind Operators",
    summary: "Curtailed, penalised, losing revenue — producing energy that can't reach the grid.",
    image: windImg,
  },
  {
    num: "03",
    title: "Batteries",
    summary: "Limited duration, degrading, high capex — can't provide sustained multi-hour flexibility at scale.",
    image: batteryImg,
  },
];

const Slide2 = () => (
  <SlideLayout overlay="bg-black/95">
    <div className="flex flex-col h-full px-24 pt-16 pb-12">
      {/* Header */}
      <h2 className="text-7xl font-black text-foreground tracking-tight mb-3 text-shadow-hero">
        Three Structural <span className="text-accent">Problems</span>
      </h2>
      <p className="text-2xl text-muted-foreground mb-10">
        All unsolved — creating value for whoever solves them first.
      </p>

      {/* Image cards */}
      <div className="flex gap-6 flex-1 min-h-0">
        {problems.map((p, i) => (
          <div
            key={i}
            className="flex-1 relative rounded-2xl overflow-hidden group"
          >
            {/* Full-bleed image */}
            <img
              src={p.image}
              alt={p.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Gradient overlay — darker at top for title readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-black/60" />

            {/* Text at top */}
            <div className="relative z-10 p-8 flex flex-col h-full">
              <div className="flex items-baseline gap-3 mb-3">
                <span className="text-accent text-xl font-bold">{p.num}</span>
                <h3 className="text-4xl font-black text-foreground text-shadow-hero">
                  {p.title}
                </h3>
              </div>
              <p className="text-xl text-foreground/80 leading-relaxed max-w-[90%] text-shadow-sm">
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
