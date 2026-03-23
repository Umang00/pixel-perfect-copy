import SlideLayout from "../SlideLayout";
import bgImg from "@/assets/energy-tech-bg.jpg";
import faasImg from "@/assets/faas-datacenter.jpg";
import windImg from "@/assets/wind-farm-golden.jpg";
import aiImg from "@/assets/ai-market-automation.jpg";

const solutions = [
  {
    title: "Flexibility as a Service",
    subtitle: "Fully Managed TSO Lifecycle.",
    audience: "FOR DATA CENTRE & INDUSTRIAL ASSET OWNERS",
    summary:
      "From site assessment and TSO prequalification through to market bidding and compliance reporting — we manage the entire flexibility lifecycle so asset owners can focus on their core business.",
    tags: ["Full TSO lifecycle", "Compliance reporting", "Revenue optimisation"],
    image: faasImg,
  },
  {
    title: "Wind Farm Partnerships",
    subtitle: "Turning Curtailment into Revenue.",
    audience: "FOR RENEWABLE ENERGY OPERATORS",
    summary:
      "We install compute infrastructure behind wind farm meters, absorbing excess generation during curtailment. Wind operators earn guaranteed passive revenue with zero operational burden.",
    tags: ["Curtailment absorption", "Passive revenue floor", "Zero ops burden"],
    image: windImg,
  },
  {
    title: "AI Energy Market Automation",
    subtitle: "Automated Trading, Portfolio Management & Reporting.",
    audience: "FOR OPERATORS WHO WANT TO AUTOMATE THEIR FLEXIBILITY OPERATIONS",
    summary:
      "Our AI-powered analytics platform enables natural language querying of operational data and automates TSO reporting, turning days of manual work into seconds of prompt-based insight.",
    tags: ["Prompt reporting", "Automated bidding", "TSO compliance"],
    image: aiImg,
  },
];

const Slide3 = () => (
  <SlideLayout bgImage={bgImg} overlay="bg-black/80">
    <div className="flex flex-col h-full px-24 pt-16 pb-12">
      {/* Header */}
      <p className="text-accent uppercase tracking-[0.3em] text-xl font-bold mb-4 text-shadow-sm">
        Our Response
      </p>
      <h2 className="text-7xl font-black text-foreground tracking-tight mb-2 text-shadow-hero">
        Three <span className="text-accent">Solutions</span>
      </h2>
      <p className="text-foreground/70 text-2xl mb-8 text-shadow-sm">
        All three powered by our proprietary{" "}
        <span className="text-accent font-semibold">AI powered</span> technology.
      </p>

      {/* Image cards like Slide 2 */}
      <div className="flex gap-6 flex-1 min-h-0">
        {solutions.map((s, i) => (
          <div key={i} className="flex-1 relative rounded-2xl overflow-hidden">
            {/* Full-bleed image */}
            <img
              src={s.image}
              alt={s.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/85" />

            {/* Content at top */}
            <div className="relative z-10 p-8 flex flex-col h-full">
              <p className="text-accent text-xs tracking-[0.2em] uppercase font-bold mb-2">
                {s.audience}
              </p>
              <h3 className="text-3xl font-black text-foreground text-shadow-hero mb-1">
                {s.title}
              </h3>
              <p className="text-primary text-lg font-semibold mb-4">{s.subtitle}</p>
              <p className="text-foreground/80 text-base leading-relaxed mb-6 text-shadow-sm">
                {s.summary}
              </p>

              {/* Tags at bottom */}
              <div className="mt-auto flex flex-wrap gap-2">
                {s.tags.map((tag, j) => (
                  <span
                    key={j}
                    className="px-3 py-1.5 rounded-full border border-foreground/20 text-foreground/70 text-sm"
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
