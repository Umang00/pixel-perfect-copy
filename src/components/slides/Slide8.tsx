import SlideLayout from "../SlideLayout";
import bgImg from "@/assets/ask-bg.jpg";
import powerImg from "@/assets/uof-power-infra.jpg";
import gridImg from "@/assets/uof-grid-cert.jpg";
import faasImg from "@/assets/uof-faas-platform.jpg";
import windImg from "@/assets/uof-wind-farm.jpg";
import heatImg from "@/assets/uof-district-heating.jpg";
import teamImg from "@/assets/team-office.jpg";

const funds = [
  {
    num: "01",
    title: "Power Infrastructure",
    desc: "Hardware procurement, installation & site acquisition",
    image: powerImg,
  },
  {
    num: "02",
    title: "Grid Certification",
    desc: "TSO prequalification for new capacity across Nordic markets",
    image: gridImg,
  },
  {
    num: "03",
    title: "FaaS Platform Launch",
    desc: "Commercial launch and first external client acquisition",
    image: faasImg,
  },
  {
    num: "04",
    title: "Wind Farm Partnerships",
    desc: "Behind-the-meter compute for curtailment absorption",
    image: windImg,
  },
  {
    num: "05",
    title: "District Heating Pilots",
    desc: "Co-located heat supply — up to 50% cost reduction",
    image: heatImg,
  },
  {
    num: "06",
    title: "Working Capital",
    desc: "Team growth and market entry across Finland, Denmark & Germany",
    image: teamImg,
  },
];

const Slide8 = () => (
  <SlideLayout bgImage={bgImg} overlay="bg-black/60">
    <div className="flex flex-col h-full px-24 pt-16 pb-12">
      {/* Header — matching Slide 2/3 pattern: small label top-left, big title below */}
      <p className="text-accent uppercase tracking-[0.3em] text-xl font-bold mb-4 text-shadow-sm">The Ask</p>
      <h2 className="text-7xl font-black text-foreground tracking-tight mb-2 text-shadow-hero">
        <span className="text-accent">$10M</span>
      </h2>
      <p className="text-3xl text-foreground font-bold mb-6 text-shadow-sm">
        Scaling 3x while building new capabilities
      </p>

      {/* Centered subtitle */}
      <p className="text-3xl text-foreground uppercase tracking-widest font-bold mb-6 text-center text-shadow-sm">
        Use of Funds
      </p>

      {/* Full-width 3x2 Grid */}
      <div className="grid grid-cols-3 grid-rows-2 gap-5 flex-1 min-h-0">
        {funds.map((f) => (
          <div key={f.num} className="relative rounded-2xl overflow-hidden">
            <img src={f.image} alt={f.title} className="absolute inset-0 w-full h-full object-cover blur-[2px]" loading="eager" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/65 to-black/75" />
            <div className="relative z-10 p-8 flex flex-col h-full">
              <span className="text-accent text-2xl font-bold mb-2">{f.num}</span>
              <h3 className="text-4xl font-black text-foreground text-shadow-hero leading-tight mb-3">{f.title}</h3>
              <p className="text-[22px] text-foreground/85 leading-snug text-shadow-sm">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

export default Slide8;
