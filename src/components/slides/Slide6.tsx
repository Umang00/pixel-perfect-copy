import SlideLayout from "../SlideLayout";
import windImg from "@/assets/wind-farm-golden.jpg";
import computeImg from "@/assets/bm-compute-revenue.jpg";
import ancillaryImg from "@/assets/bm-ancillary-services.jpg";
import faasImg from "@/assets/bm-faas-service.jpg";
import windPartnerImg from "@/assets/bm-wind-partnership.jpg";
import aiImg from "@/assets/bm-ai-automation.jpg";
import heatImg from "@/assets/bm-heat-reuse.jpg";

const currentRevenue = [
  {
    title: "Compute Revenue",
    desc: "Our hardware runs continuous compute workloads during grid standby — generating baseline revenue around the clock",
    image: computeImg,
  },
  {
    title: "Ancillary Services",
    desc: "Capacity payments (SVK) — paid monthly just for being available. Energy activation fees — earned each time the TSO activates us",
    image: ancillaryImg,
  },
];

const upcomingRevenue = [
  {
    title: "FaaS Service Fee",
    desc: "Data centre & industrial operators. Revenue share or monthly retainer from client site flexibility",
    image: faasImg,
  },
  {
    title: "Wind Farm Partnership",
    desc: "Wind & solar operators. Behind-the-meter compute absorbs curtailed generation. Revenue share from flexibility income",
    image: windPartnerImg,
  },
  {
    title: "Heat Reuse",
    desc: "Heat supply to district heating plants. Colocation can reduce municipal central heating costs by up to 50%",
    image: heatImg,
  },
  {
    title: "AI Automation Licensing",
    desc: "Flexibility operators globally. SaaS & API access fees for automated bidding and fleet optimisation",
    image: aiImg,
  },
];

const Slide6 = () => (
  <SlideLayout bgImage={windImg} overlay="bg-black/90">
    <div className="flex flex-col h-full px-24 pt-16 pb-12">
      {/* Header */}
      <p className="text-accent uppercase tracking-[0.3em] text-xl font-bold mb-4 text-shadow-sm">Business Model</p>
      <h2 className="text-7xl font-black text-foreground tracking-tight mb-3 text-shadow-hero">
        <span className="text-accent">Dual</span> Revenue Engine
      </h2>
      <p className="text-2xl text-foreground/80 mb-8 text-shadow-sm">
        We earn dual revenue on our assets. And we're opening that to others.
      </p>

      {/* Current Revenue — 2 cards */}
      <p className="text-foreground uppercase tracking-widest text-2xl font-bold mb-4">Current — Our Asset Revenue</p>
      <div className="flex gap-6 mb-6">
        {currentRevenue.map((c, i) => (
          <div key={i} className="flex-1 relative rounded-2xl overflow-hidden h-[240px]">
            <img src={c.image} alt={c.title} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-black/75" />
            <div className="relative z-10 p-8 flex flex-col h-full">
              <h3 className="text-4xl font-black text-foreground text-shadow-hero leading-tight mb-3">{c.title}</h3>
              <p className="text-xl text-foreground/90 leading-snug text-shadow-sm">{c.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Upcoming Revenue — 3 cards */}
      <p className="text-foreground uppercase tracking-widest text-2xl font-bold mb-4">Upcoming — Client Revenue Streams</p>
      <div className="flex gap-6 mb-8">
        {upcomingRevenue.map((u, i) => (
          <div key={i} className="flex-1 relative rounded-2xl overflow-hidden h-[220px]">
            <img src={u.image} alt={u.title} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-black/75" />
            <div className="relative z-10 p-8 flex flex-col h-full">
              <h3 className="text-2xl font-black text-foreground text-shadow-hero leading-tight mb-2">{u.title}</h3>
              <p className="text-base text-foreground/90 leading-snug text-shadow-sm">{u.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Unit Economics */}
      <div className="flex gap-6">
        {[
          { value: "~$450k", label: "Install Cost / MW" },
          { value: "~$310k", label: "Annual Gross Profit / MW" },
          { value: "~18 mo", label: "Payback Period" },
          { value: ">50%", label: "Project IRR (Phase 1)" },
        ].map((u, i) => (
          <div key={i} className="flex-1 bg-card/50 border border-border rounded-xl px-6 py-5 text-center">
            <p className="text-4xl font-black text-accent">{u.value}</p>
            <p className="text-base text-foreground/80 uppercase tracking-widest mt-2 font-semibold">{u.label}</p>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

export default Slide6;
