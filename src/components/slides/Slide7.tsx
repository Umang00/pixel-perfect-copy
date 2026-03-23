import SlideLayout from "../SlideLayout";
import teamImg from "@/assets/team-office-light.jpg";

const management = [
  {
    name: "Bipin Patel",
    role: "CEO & Founder",
    points: [
      "Theoretical Physicist (MSc, UPenn)",
      "Former CRO, HKEX Group (Hong Kong Stock Exchange)",
      "Deutsche Bank · London Clearing House",
    ],
    bg: "from-primary/40 to-primary/10",
  },
  {
    name: "Amy Shuai",
    role: "CFO",
    points: [
      "Chartered Accountant (ICAEW)",
      "25+ yrs Global Finance & Investment Banking",
      "UBS · Deutsche Bank · RBS",
    ],
    bg: "from-accent/30 to-accent/10",
  },
  {
    name: "Announcement Pending",
    role: "CTO",
    points: [
      "AI & Machine Learning (Head of AI/ML, Investment Banking)",
      "Quantitative Finance & Credit Risk",
      "Technology Strategy",
    ],
    bg: "from-slide-data-blue/30 to-slide-data-blue/10",
  },
  {
    name: "Giridhar Gandi",
    role: "Head of Flexibility",
    points: [
      "MSc Renewable Energy, KTH",
      "Master Thesis, Siemens Energy",
      "Energy Systems · Smart Grids · VPP & PPA",
    ],
    bg: "from-slide-energy/30 to-slide-energy/10",
  },
  {
    name: "Umang Thakkar",
    role: "AI Product & Automation",
    points: [
      "AI Product Builder (14+ deployed)",
      "Multi-Agent Systems & LLM Architect",
      "End-to-End AI Automation",
      "Pipeline Engineering",
    ],
    bg: "from-slide-emerald/30 to-slide-emerald/10",
  },
];

const team = [
  { name: "Joel Roden", role: "Senior Electrician" },
  { name: "Craig Taylor", role: "Team Lead" },
  { name: "Oskar Tullberg", role: "Technician" },
  { name: "Vedran Klaic", role: "Technician" },
];

const Slide7 = () => (
  <SlideLayout bgImage={teamImg} overlay="bg-black/75">
    <div className="flex flex-col h-full px-24 pt-16 pb-14">
      {/* Header */}
      <p className="text-accent uppercase tracking-[0.3em] text-xl font-bold mb-4 text-shadow-sm">The Operators</p>
      <h2 className="text-7xl font-black text-foreground tracking-tight mb-12 text-shadow-hero">
        Who <span className="text-accent">Executes</span> This
      </h2>

      {/* Management cards */}
      <div className="grid grid-cols-5 gap-5 mb-10 flex-1 min-h-0">
        {management.map((m, i) => (
          <div key={i} className="bg-card/60 backdrop-blur border border-border rounded-2xl p-6 flex flex-col">
            <p className="text-2xl font-bold text-foreground mb-1">{m.name}</p>
            <p className="text-base text-accent uppercase tracking-widest mb-4 font-bold">{m.role}</p>
            <ul className="space-y-2 flex-1">
              {m.points.map((pt, j) => (
                <li key={j} className="text-base text-foreground leading-snug flex items-start gap-2">
                  <span className="text-accent mt-1 shrink-0">•</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Ground team — no label */}
      <div className="grid grid-cols-4 gap-5">
        {team.map((t, i) => (
          <div key={i} className="bg-card/50 backdrop-blur border border-border rounded-xl p-5 text-center">
            <p className="text-xl font-bold text-foreground mb-1">{t.name}</p>
            <p className="text-base text-foreground uppercase tracking-widest font-semibold">{t.role}</p>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

export default Slide7;
