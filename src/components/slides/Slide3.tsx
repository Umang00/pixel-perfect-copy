import SlideLayout from "../SlideLayout";
import bgImg from "@/assets/energy-tech-bg.jpg";
import faasImg from "@/assets/faas-datacenter.jpg";
import windImg from "@/assets/wind-farm-golden.jpg";
import aiImg from "@/assets/ai-market-automation.jpg";

const solutions = [
  {
    num: "01",
    title: "Flexibility as a Service",
    summary:
      "End-to-end grid participation — we handle TSO prequalification, daily bids, monitoring, and compliance. Clients earn from day one.",
    tags: ["Full TSO lifecycle", "Compliance reporting", "Revenue optimisation"],
    image: faasImg,
  },
  {
    num: "02",
    title: "Wind Farm & District Heating Partnerships",
    summary: (
      <>
        Behind-the-meter compute absorbs curtailed generation, earning passive revenue with zero operational burden.
        <br /><br />
        District Heating colocation can reduce municipal central heating costs by up to 50%.
      </>
    ),
    tags: ["Curtailment absorption", "Passive revenue", "Zero ops burden"],
    image: windImg,
  },
  {
    num: "03",
    title: "AI Energy Market Automation",
    summary:
      "Automated bidding, TSO-compatible audit evidence, and institutional-grade intelligence — without the headcount.",
    tags: ["Prompt reporting", "Automated bidding", "TSO compliance"],
    image: aiImg,
  },
];

const Slide3 = () => (
  <SlideLayout bgImage={bgImg} overlay="bg-black/70">
    <div className="flex flex-col h-full px-24 pt-16 pb-12">
      {/* Header */}
      <p className="text-accent uppercase tracking-[0.3em] text-xl font-bold mb-4 text-shadow-sm">Our Response</p>
      <h2 className="text-7xl font-black text-foreground tracking-tight mb-6 text-shadow-hero">
        Three <span className="text-accent">Solutions</span>
      </h2>

      {/* Image cards — centered vertically, shorter height, blurred bg for readability */}
      <div className="flex gap-6 flex-1 min-h-0 items-center">
        {solutions.map((s, i) => (
          <div key={i} className="flex-1 relative rounded-2xl overflow-hidden h-[520px]">
            <img src={s.image} alt={s.title} className="absolute inset-0 w-full h-full object-cover blur-[2px]" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/65 to-black/75" />

            <div className="relative z-10 p-10 flex flex-col justify-center h-full">
              <div className="flex items-baseline gap-4 mb-4">
                <span className="text-accent text-2xl font-bold">{s.num}</span>
                <h3 className="text-4xl font-black text-foreground text-shadow-hero leading-tight">{s.title}</h3>
              </div>
              <p className="text-2xl text-foreground/90 leading-snug text-shadow-sm mb-6">{s.summary}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-3">
                {s.tags.map((tag, j) => (
                  <span
                    key={j}
                    className="px-4 py-2 rounded-full border border-foreground/30 text-foreground/80 text-lg font-medium text-shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

export default Slide3;
