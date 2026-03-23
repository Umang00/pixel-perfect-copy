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
    bg: "from-[hsl(var(--slide-data-blue))]/30 to-[hsl(var(--slide-data-blue))]/10",
  },
  {
    name: "Giridhar Gandi",
    role: "Head of Flexibility",
    credentials: "MSc KTH · Siemens Energy · Smart Grids · VPP",
    bg: "from-[hsl(var(--slide-energy))]/30 to-[hsl(var(--slide-energy))]/10",
  },
  {
    name: "Umang Thakkar",
    role: "AI Product & Automation",
    credentials: "14+ products · Multi-Agent LLM · Pipeline",
    bg: "from-[hsl(var(--slide-emerald))]/30 to-[hsl(var(--slide-emerald))]/10",
  },
];

const team = [
  { name: "Joel Roden", role: "Senior Electrician" },
  { name: "Craig Taylor", role: "Team Lead" },
  { name: "Oskar Tullberg", role: "Technician" },
  { name: "Vedran Klaic", role: "Technician" },
];

const Slide7 = () => (
  <SlideLayout bgImage={teamImg} overlay="bg-black/85">
    <div className="flex flex-col h-full p-24">
      <p className="text-accent uppercase tracking-[0.3em] text-sm font-medium mb-4">The Operators</p>
      <h2 className="text-6xl font-black text-foreground tracking-tight mb-14">
        Who Executes This
      </h2>
      {/* Management */}
      <div className="grid grid-cols-5 gap-5 mb-8">
        {management.map((m, i) => (
          <div key={i} className="bg-card/60 backdrop-blur border border-border rounded-2xl p-6 text-center">
            <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${m.bg} mx-auto mb-4 flex items-center justify-center`}>
              <span className="text-2xl font-black text-foreground/60">{m.name[0]}</span>
            </div>
            <p className="text-base font-bold text-foreground mb-1">{m.name}</p>
            <p className="text-xs text-accent uppercase tracking-widest mb-3">{m.role}</p>
            <p className="text-xs text-muted-foreground leading-relaxed">{m.credentials}</p>
          </div>
        ))}
      </div>
      {/* Ground team */}
      <p className="text-xs text-muted-foreground uppercase tracking-widest mb-4">Ground Operations Team</p>
      <div className="grid grid-cols-4 gap-5">
        {team.map((t, i) => (
          <div key={i} className="bg-secondary/30 backdrop-blur border border-border rounded-xl p-5 text-center">
            <p className="text-sm font-semibold text-foreground mb-1">{t.name}</p>
            <p className="text-xs text-muted-foreground">{t.role}</p>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

export default Slide7;
