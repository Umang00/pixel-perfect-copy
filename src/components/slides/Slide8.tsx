import SlideLayout from "../SlideLayout";
import aiImg from "@/assets/ai-automation.jpg";
import powerImg from "@/assets/uof-power-infra.jpg";
import gridImg from "@/assets/uof-grid-cert.jpg";
import faasImg from "@/assets/uof-faas-platform.jpg";
import windImg from "@/assets/uof-wind-farm.jpg";
import heatImg from "@/assets/uof-district-heating.jpg";
import capitalImg from "@/assets/uof-working-capital.jpg";

const funds = [
  { num: "01", title: "Power Infrastructure", image: powerImg },
  { num: "02", title: "Grid Certification", image: gridImg },
  { num: "03", title: "FaaS Platform Launch", image: faasImg },
  { num: "04", title: "Wind Farm Partnerships", image: windImg },
  { num: "05", title: "District Heating Pilots", image: heatImg },
  { num: "06", title: "Working Capital", image: capitalImg },
];

const Slide8 = () => (
  <SlideLayout bgImage={aiImg} overlay="bg-black/88">
    <div className="flex h-full">
      {/* Left — The Ask */}
      <div className="w-[40%] flex flex-col items-center justify-center px-16 border-r border-border/20">
        <p className="text-accent uppercase tracking-[0.3em] text-xl font-bold mb-6 text-shadow-sm">
          The Ask
        </p>
        <h2 className="text-[140px] font-black text-accent leading-none mb-4 text-shadow-hero">
          $10M
        </h2>
        <p className="text-3xl text-primary font-bold mb-3">
          Convertible Preferred Equity
        </p>
        <p className="text-xl text-foreground/60 text-center text-shadow-sm">
          <span className="text-accent font-semibold">14 MW</span> →{" "}
          <span className="text-accent font-semibold">46 MW</span>
          <br />
          One raise. Three times the capacity.
        </p>
      </div>

      {/* Right — 3x2 Grid */}
      <div className="w-[60%] flex flex-col justify-center px-12 py-10">
        <p className="text-sm text-accent uppercase tracking-widest font-bold mb-6 text-center">
          Use of Funds
        </p>
        <div className="grid grid-cols-3 grid-rows-2 gap-4 flex-1 max-h-[780px]">
          {funds.map((f) => (
            <div key={f.num} className="relative rounded-2xl overflow-hidden">
              <img
                src={f.image}
                alt={f.title}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/60" />
              <div className="relative z-10 p-6 flex flex-col h-full">
                <span className="text-accent text-lg font-bold mb-2">{f.num}</span>
                <h3 className="text-2xl font-black text-foreground text-shadow-hero leading-tight">
                  {f.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </SlideLayout>
);

export default Slide8;
