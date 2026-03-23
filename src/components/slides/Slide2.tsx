import SlideLayout from "../SlideLayout";
import gridImg from "@/assets/grid-infrastructure.jpg";

const problems = [
  {
    title: "The Grid Is Unstable",
    audience: "Grid Operators & TSOs",
    bullets: [
      "Frequency deviations are increasing as renewables replace synchronous generation",
      "TSOs need fast-responding flexibility to maintain system balance",
      "Traditional reserves (gas peakers) are slow, expensive, and carbon-intensive",
    ],
  },
  {
    title: "Wind Industry Is Being Strained",
    audience: "Wind Farm Operators",
    bullets: [
      "Wind farms face curtailment — producing energy that can't reach the grid",
      "Revenue is lost when wind blows but grid can't absorb it",
    ],
  },
  {
    title: "Batteries Solve Only Part of the Problem",
    audience: "Asset Owners & Investors",
    bullets: [
      "Battery storage is capital-intensive with long payback periods",
      "Batteries degrade — limited cycle life reduces long-term returns",
      "They can't provide sustained multi-hour flexibility at scale",
    ],
  },
];

const Slide2 = () => (
  <SlideLayout bgImage={gridImg} overlay="bg-black/80">
    <div className="flex flex-col h-full p-24">
      <p className="text-accent uppercase tracking-[0.3em] text-sm font-medium mb-4">The Landscape</p>
      <div className="flex items-baseline gap-8 mb-12">
        <h2 className="text-6xl font-black text-foreground tracking-tight">
          The Flexibility Gap
        </h2>
        <div className="bg-accent/10 border border-accent/30 rounded-xl px-6 py-3">
          <span className="text-accent text-2xl font-black">42.5%</span>
          <span className="text-muted-foreground text-sm ml-3">Renewable Energy Target by 2030</span>
          <span className="text-muted-foreground/50 text-xs ml-2">— EU RED III</span>
        </div>
      </div>
      <div className="flex gap-8 flex-1">
        {problems.map((p, i) => (
          <div key={i} className="flex-1 bg-card/60 backdrop-blur border border-border rounded-2xl p-8 flex flex-col">
            <h3 className="text-2xl font-bold text-foreground mb-2">{p.title}</h3>
            <p className="text-xs text-accent uppercase tracking-widest font-semibold mb-6">
              Who feels it: {p.audience}
            </p>
            <ul className="space-y-3 flex-1">
              {p.bullets.map((b, j) => (
                <li key={j} className="flex gap-3 text-muted-foreground text-[15px] leading-relaxed">
                  <span className="text-accent mt-1 shrink-0">▸</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

export default Slide2;
