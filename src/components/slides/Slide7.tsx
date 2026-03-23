import SlideLayout from "../SlideLayout";
import teamImg from "@/assets/team-office.jpg";

const management = [
  {
    name: "Bipin Patel",
    role: "CEO & Founder",
    credentials: "MSc UPenn · Former CRO HKEX · Deutsche Bank · LCH",
    bg: "from-primary/40 to-primary/10",
  },
  {
    name: "Amy Shuai",
    role: "CFO",
    credentials: "ICAEW · 25+ yrs · UBS · Deutsche Bank · RBS",
    bg: "from-accent/30 to-accent/10",
  },
  {
    name: "CTO",
    role: "Announcement Pending",
    credentials: "AI/ML · Quant Finance · Tech Strategy",
    bg: "from-slide-data-blue/30 to-slide-data-blue/10",
  },
  {
    name: "Giridhar Gandi",
    role: "Head of Flexibility",
    credentials: "MSc KTH · Siemens Energy · Smart Grids · VPP",
    bg: "from-slide-energy/30 to-slide-energy/10",
  },
  {
    name: "Umang Thakkar",
    role: "AI Product & Automation",
    credentials: "14+ products · Multi-Agent LLM · Pipeline",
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
  <SlideLayout bgImage={teamImg} overlay="bg-black/88">
    <div className="flex flex-col h-full p-24">
      <p className="text-accent uppercase tracking-[0.3em] text-xl font-bold mb-4 text-shadow-sm">The Operators</p>
      <h2 className="text-7xl font-black text-foreground tracking-tight mb-14 text-shadow-hero">
        Who <span className="text-accent">Executes</span> This
      </h2>
      {/* Management */}
      <div className="grid grid-cols-5 gap-5 mb-8">
        {management.map((m, i) => (
          <div key={i} className="bg-card/70 backdrop-blur border border-border rounded-2xl p-6 text-center">
            <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${m.bg} mx-auto mb-4 flex items-center justify-center`}>
              <span className="text-3xl font-black text-foreground/60">{m.name[0]}</span>
            </div>
            <p className="text-xl font-bold text-foreground mb-1">{m.name}</p>
            <p className="text-sm text-accent uppercase tracking-widest mb-3 font-bold">{m.role}</p>
            <p className="text-sm text-foreground/60 leading-relaxed">{m.credentials}</p>
          </div>
        ))}
      </div>
      {/* Ground team */}
      <p className="text-sm text-foreground/60 uppercase tracking-widest mb-4 font-bold">Ground Operations Team</p>
      <div className="grid grid-cols-4 gap-5">
        {team.map((t, i) => (
          <div key={i} className="bg-secondary/40 backdrop-blur border border-border rounded-xl p-5 text-center">
            <p className="text-lg font-semibold text-foreground mb-1">{t.name}</p>
            <p className="text-sm text-foreground/60">{t.role}</p>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

export default Slide7;
