import SlideLayout from "../SlideLayout";
import teamImg from "@/assets/team-office-light.jpg";

const row1 = [
  {
    name: "Bipin Patel",
    role: "CEO & Founder",
    points: [
      "Theoretical Physicist (MSc, UPenn)",
      "Former CRO, HKEX Group (Hong Kong Stock Exchange)",
      "Deutsche Bank · London Clearing House",
    ],
  },
  {
    name: "Amy Shuai",
    role: "CFO",
    points: [
      "Chartered Accountant (ICAEW)",
      "25+ yrs Global Finance & Investment Banking",
      "UBS · Deutsche Bank · RBS",
    ],
  },
  {
    name: "Announcement Pending",
    role: "CTO",
    points: [
      "AI & Machine Learning (Head of AI/ML, Investment Banking)",
      "Quantitative Finance & Credit Risk",
      "Technology Strategy",
    ],
  },
];

const row2 = [
  {
    name: "Giridhar Gandi",
    role: "Head of Flexibility",
    points: [
      "MSc Renewable Energy - EIT Innoenergy",
      "Energy System Capacity Expansion & Dispatch Optimization",
      "Smart Grids and VPP Expert",
    ],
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
  },
];

const team = [
  { name: "Joel Roden", role: "Senior Electrician" },
  { name: "Craig Taylor", role: "Team Lead" },
  { name: "Oskar Tullberg", role: "Technician" },
  { name: "Vedran Klaic", role: "Technician" },
];

const Card = ({ name, role, points }: { name: string; role: string; points: string[] }) => (
  <div className="bg-card/60 backdrop-blur border border-border rounded-2xl p-7 h-full">
    <p className="text-3xl font-bold text-foreground mb-1">{name}</p>
    <p className="text-xl text-accent uppercase tracking-widest mb-4 font-bold">{role}</p>
    <ul className="space-y-2">
      {points.map((pt, j) => (
        <li key={j} className="text-xl text-foreground leading-snug flex items-start gap-2">
          <span className="text-accent mt-0.5 shrink-0">•</span>
          <span>{pt}</span>
        </li>
      ))}
    </ul>
  </div>
);

const Slide7 = () => (
  <SlideLayout bgImage={teamImg} overlay="bg-black/75">
    <div className="flex flex-col h-full px-24 pt-16 pb-14">
      <p className="text-accent uppercase tracking-[0.3em] text-xl font-bold mb-4 text-shadow-sm">The Operators</p>
      <h2 className="text-7xl font-black text-foreground tracking-tight mb-10 text-shadow-hero">
        Who <span className="text-accent">Executes</span> This
      </h2>

      {/* Row 1: 3 cards */}
      <div className="grid grid-cols-3 gap-5 mb-5 justify-center">
        {row1.map((m, i) => (
          <Card key={i} {...m} />
        ))}
      </div>

      {/* Row 2: 2 cards centered */}
      <div className="flex gap-5 justify-center mb-8">
        {row2.map((m, i) => (
          <div key={i} className="w-[calc(33.333%-7px)] flex">
            <div className="flex-1">
              <Card {...m} />
            </div>
          </div>
        ))}
      </div>

      {/* Ground team */}
      <div className="grid grid-cols-4 gap-5">
        {team.map((t, i) => (
          <div key={i} className="bg-card/50 backdrop-blur border border-border rounded-xl p-5 text-center">
            <p className="text-2xl font-bold text-foreground mb-1">{t.name}</p>
            <p className="text-lg text-foreground uppercase tracking-widest font-semibold">{t.role}</p>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

export default Slide7;
