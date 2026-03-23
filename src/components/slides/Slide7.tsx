import SlideLayout from "../SlideLayout";
import gridImg from "@/assets/grid-infrastructure.jpg";

const management = [
  { name: "Philip Holmberg", role: "CEO" },
  { name: "Erik Lindström", role: "CTO" },
  { name: "Anna Svensson", role: "COO" },
  { name: "Jonas Berglund", role: "CFO" },
  { name: "Maria Karlsson", role: "VP Sales" },
];

const Slide7 = () => (
  <SlideLayout bgImage={gridImg} overlay="bg-black/80">
    <div className="flex flex-col justify-end h-full p-24">
      <p className="text-accent uppercase tracking-[0.3em] text-sm font-medium mb-4">Team</p>
      <h2 className="text-7xl font-black text-foreground tracking-tight mb-16">
        Built to Deliver
      </h2>
      <div className="flex gap-6">
        {management.map((m, i) => (
          <div key={i} className="flex-1 bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-accent/20 mx-auto mb-4 flex items-center justify-center">
              <span className="text-2xl font-black text-foreground/60">{m.name[0]}</span>
            </div>
            <p className="text-lg font-bold text-foreground mb-1">{m.name}</p>
            <p className="text-sm text-accent uppercase tracking-widest">{m.role}</p>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

export default Slide7;
