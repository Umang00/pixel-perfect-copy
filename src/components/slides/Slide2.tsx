import SlideLayout from "../SlideLayout";
import gridImg from "@/assets/grid-infrastructure.jpg";

const problems = [
  { stat: "42.5%", label: "Wind curtailed in Northern Sweden" },
  { stat: "€1.2B", label: "Wasted clean energy annually" },
  { stat: "87%", label: "Industrial loads are static" },
];

const Slide2 = () => (
  <SlideLayout bgImage={gridImg} overlay="bg-black/70">
    <div className="flex flex-col justify-end h-full p-24">
      <p className="text-accent uppercase tracking-[0.3em] text-sm font-medium mb-4">The Problem</p>
      <h2 className="text-7xl font-black text-foreground tracking-tight mb-16">
        The Flexibility Gap
      </h2>
      <div className="flex gap-12">
        {problems.map((p, i) => (
          <div key={i} className="flex-1">
            <p className="text-6xl font-black text-accent mb-2">{p.stat}</p>
            <p className="text-lg text-muted-foreground">{p.label}</p>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

export default Slide2;
