import SlideLayout from "../SlideLayout";
import windImg from "@/assets/wind-farm-golden.jpg";

const solutions = [
  { label: "FaaS", desc: "Data centres as grid batteries" },
  { label: "Curtailed → Heat", desc: "Excess wind to district heating" },
  { label: "Autonomous Grid", desc: "ML-optimized load shifting" },
];

const Slide3 = () => (
  <SlideLayout bgImage={windImg} overlay="bg-black/65">
    <div className="flex flex-col justify-end h-full p-24">
      <p className="text-accent uppercase tracking-[0.3em] text-sm font-medium mb-4">Our Response</p>
      <h2 className="text-7xl font-black text-foreground tracking-tight mb-16">
        Three Solutions
      </h2>
      <div className="flex gap-8">
        {solutions.map((s, i) => (
          <div key={i} className="flex-1 bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-10">
            <p className="text-4xl font-black text-foreground mb-3">{s.label}</p>
            <p className="text-lg text-muted-foreground">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

export default Slide3;
