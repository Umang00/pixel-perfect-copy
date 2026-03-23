import SlideLayout from "../SlideLayout";
import bgImg from "@/assets/ask-bg.jpg";
import powerImg from "@/assets/uof-power-infra.jpg";
import gridImg from "@/assets/uof-grid-cert.jpg";
import faasImg from "@/assets/uof-faas-platform.jpg";
import windImg from "@/assets/uof-wind-farm.jpg";
import heatImg from "@/assets/uof-district-heating.jpg";
import teamImg from "@/assets/team-office.jpg";

const funds = [
  { num: "01", title: "Power Infrastructure", desc: "Hardware procurement, installation & site acquisition", image: powerImg },
  { num: "02", title: "Grid Certification", desc: "TSO prequalification for new capacity across Nordic markets", image: gridImg },
  { num: "03", title: "FaaS Platform Launch", desc: "Commercial launch and first external client acquisition", image: faasImg },
  { num: "04", title: "Wind Farm Partnerships", desc: "Behind-the-meter compute for curtailment absorption", image: windImg },
  { num: "05", title: "District Heating Pilots", desc: "Co-located heat supply — up to 50% cost reduction", image: heatImg },
  { num: "06", title: "Working Capital", desc: "Team growth and market entry across Finland, Denmark & Germany", image: teamImg },
];

const Slide8 = () => (
  <SlideLayout bgImage={bgImg} overlay="bg-black/60">
    <div className="flex h-full">
      {/* Left — The Ask (20%) */}
      <div className="w-[22%] flex flex-col items-center justify-center px-8 border-r border-foreground/10">
        <p className="text-accent uppercase tracking-[0.3em] text-xl font-bold mb-5 text-shadow-sm">
          The Ask
        </p>
        <h2 className="text-[110px] font-black text-accent leading-none mb-3 text-shadow-hero">
          $10M
        </h2>
        <p className="text-[28px] text-accent font-bold mb-4 text-center leading-tight">
          Convertible Preferred Equity
        </p>
        <p className="text-4xl text-foreground font-bold text-center text-shadow-hero leading-snug">
          <span className="text-accent">14 MW</span>{" "}
          →{" "}
          <span className="text-accent">46 MW</span>
        </p>
        <p className="text-2xl text-foreground/80 text-shadow-sm mt-2 text-center font-semibold">
          One raise. Three times the capacity.
        </p>
      </div>

      {/* Right — 3x2 Grid (80%) */}
      <div className="w-[78%] flex flex-col justify-center px-10 py-8">
        <p className="text-2xl text-accent uppercase tracking-widest font-bold mb-5 text-center text-shadow-sm">
          Use of Funds
        </p>
        <div className="grid grid-cols-3 grid-rows-2 gap-4 flex-1 max-h-[850px]">
          {funds.map((f) => (
            <div key={f.num} className="relative rounded-2xl overflow-hidden">
              <img
                src={f.image}
                alt={f.title}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/75" />
              <div className="relative z-10 p-7 flex flex-col h-full">
                <span className="text-accent text-xl font-bold mb-2">{f.num}</span>
                <h3 className="text-3xl font-black text-foreground text-shadow-hero leading-tight mb-3">
                  {f.title}
                </h3>
                <p className="text-xl text-foreground/85 leading-snug text-shadow-sm">
                  {f.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </SlideLayout>
);

export default Slide8;
