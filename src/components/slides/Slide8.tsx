import SlideLayout from "../SlideLayout";
import aiImg from "@/assets/ai-automation.jpg";

const uses = [
  "Expand from 14 MW to 46 MW managed capacity across Nordic sites",
  "Deploy FaaS platform for third-party data centre clients",
  "Launch wind-to-heat partnerships with municipal networks",
  "Scale AI automation platform (Edge Controller + Cloud Fleet Manager)",
  "Working capital for team growth, market entry (Finland, Denmark, Germany)",
];

const Slide8 = () => (
  <SlideLayout bgImage={aiImg} overlay="bg-black/85">
    <div className="flex flex-col items-center justify-center h-full p-24 text-center">
      <p className="text-accent uppercase tracking-[0.3em] text-xl font-bold mb-6 text-shadow-sm">The Ask</p>
      <h2 className="text-[160px] font-black text-accent leading-none mb-3 text-shadow-hero">
        $10M
      </h2>
      <p className="text-3xl text-primary font-bold mb-2">Convertible Preferred Equity</p>
      <p className="text-2xl text-foreground/70 mb-16 text-shadow-sm">
        <span className="text-accent font-semibold">14 MW</span> to <span className="text-accent font-semibold">46 MW</span>. One raise. Three times the capacity.
      </p>
      <div className="w-full max-w-[1100px] bg-card/70 backdrop-blur border border-border rounded-2xl p-10 text-left">
        <p className="text-sm text-accent uppercase tracking-widest font-bold mb-6 text-center">Use of Funds</p>
        <ul className="space-y-4">
          {uses.map((u, i) => (
            <li key={i} className="flex gap-4 text-foreground/70 text-xl leading-relaxed">
              <span className="text-accent shrink-0 font-bold">{i + 1}.</span>
              {u}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </SlideLayout>
);

export default Slide8;
