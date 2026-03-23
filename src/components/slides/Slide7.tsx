import SlideLayout from "../SlideLayout";

const management = [
  { name: "Philip Holmberg", role: "CEO", bg: "from-primary/40 to-primary/10" },
  { name: "Erik Lindström", role: "CTO", bg: "from-accent/30 to-accent/10" },
  { name: "Anna Svensson", role: "COO", bg: "from-[hsl(var(--slide-energy))]/30 to-[hsl(var(--slide-energy))]/10" },
  { name: "Jonas Berglund", role: "CFO", bg: "from-[hsl(var(--slide-data-blue))]/30 to-[hsl(var(--slide-data-blue))]/10" },
  { name: "Maria Karlsson", role: "VP Sales", bg: "from-[hsl(var(--slide-emerald))]/30 to-[hsl(var(--slide-emerald))]/10" },
];

const team = [
  { name: "Lars Nyström", role: "Site Ops Lead" },
  { name: "Karin Johansson", role: "Energy Analyst" },
  { name: "Oscar Dahl", role: "ML Engineer" },
  { name: "Frida Bergström", role: "Grid Specialist" },
];

const Slide7 = () => (
  <SlideLayout className="bg-background">
    <div className="flex flex-col h-full p-24">
      <p className="text-accent uppercase tracking-[0.3em] text-sm font-medium mb-4">Team</p>
      <h2 className="text-6xl font-black text-foreground tracking-tight mb-16">
        Built to Deliver
      </h2>
      {/* Management */}
      <div className="grid grid-cols-5 gap-6 mb-10">
        {management.map((m, i) => (
          <div key={i} className="bg-card border border-border rounded-2xl p-8 text-center">
            <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${m.bg} mx-auto mb-6 flex items-center justify-center`}>
              <span className="text-3xl font-black text-foreground/60">{m.name[0]}</span>
            </div>
            <p className="text-lg font-bold text-foreground mb-1">{m.name}</p>
            <p className="text-sm text-accent uppercase tracking-widest">{m.role}</p>
          </div>
        ))}
      </div>
      {/* Ground team */}
      <div className="grid grid-cols-4 gap-6">
        {team.map((t, i) => (
          <div key={i} className="bg-secondary/50 border border-border rounded-xl p-6 text-center">
            <p className="text-base font-semibold text-foreground mb-1">{t.name}</p>
            <p className="text-sm text-muted-foreground">{t.role}</p>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

export default Slide7;
