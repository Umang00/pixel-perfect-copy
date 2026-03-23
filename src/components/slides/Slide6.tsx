import SlideLayout from "../SlideLayout";
import windImg from "@/assets/wind-farm-golden.jpg";

const Slide6 = () => (
  <SlideLayout bgImage={windImg} overlay="bg-black/88">
    <div className="flex flex-col h-full p-24">
      <p className="text-accent uppercase tracking-[0.3em] text-xl font-bold mb-4 text-shadow-sm">Business Model</p>
      <h2 className="text-7xl font-black text-foreground tracking-tight mb-3 text-shadow-hero">
        <span className="text-accent">Dual</span> Revenue Engine
      </h2>
      <p className="text-2xl text-foreground/70 mb-12 text-shadow-sm">
        We earn dual revenue on our assets. And we're opening that to others.
      </p>
      <div className="flex gap-10 flex-1">
        {/* Current Revenue */}
        <div className="flex-1 bg-card/70 backdrop-blur border border-border rounded-2xl p-10 flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl">⚡</span>
            <div>
              <p className="text-sm text-accent uppercase tracking-widest font-bold">Current</p>
              <p className="text-2xl font-bold text-foreground">Our Asset Revenue</p>
            </div>
          </div>
          <ul className="space-y-4 flex-1">
            <li className="flex gap-3 text-foreground/70 text-xl">
              <span className="text-accent shrink-0">▸</span>
              <span><span className="text-foreground font-semibold">Compute Revenue</span> — Bitcoin mining & HPC workloads</span>
            </li>
            <li className="flex gap-3 text-foreground/70 text-xl">
              <span className="text-accent shrink-0">▸</span>
              <span><span className="text-foreground font-semibold">Ancillary Services</span> — Capacity payments (SVK) + Energy activation fees</span>
            </li>
          </ul>
        </div>
        {/* Upcoming Client Revenue */}
        <div className="flex-1 bg-card/70 backdrop-blur border border-border rounded-2xl p-10 flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl">🚀</span>
            <div>
              <p className="text-sm text-primary uppercase tracking-widest font-bold">2026</p>
              <p className="text-2xl font-bold text-foreground">Client Revenue Streams</p>
            </div>
          </div>
          <ul className="space-y-4 flex-1">
            <li className="flex gap-3 text-foreground/70 text-xl">
              <span className="text-primary shrink-0">▸</span>
              <span><span className="text-foreground font-semibold">FaaS Service Fee</span> — Revenue share from client site flexibility</span>
            </li>
            <li className="flex gap-3 text-foreground/70 text-xl">
              <span className="text-primary shrink-0">▸</span>
              <span><span className="text-foreground font-semibold">Wind Farm Partnership</span> — Curtailment-to-heat conversion</span>
            </li>
            <li className="flex gap-3 text-foreground/70 text-xl">
              <span className="text-primary shrink-0">▸</span>
              <span><span className="text-foreground font-semibold">AI Automation Licensing</span> — SaaS for fleet optimization</span>
            </li>
          </ul>
        </div>
      </div>
      {/* Quote */}
      <div className="mt-8 bg-card/50 backdrop-blur border border-accent/30 rounded-xl px-12 py-5 text-center">
        <p className="text-foreground/80 text-2xl italic">
          "The <span className="text-accent font-semibold not-italic">AI powered technology</span> business multiplies our revenue without proportional CapEx."
        </p>
      </div>
      {/* Unit Economics */}
      <div className="flex gap-6 mt-6">
        {[
          { value: "~$450k", label: "Install Cost / MW" },
          { value: "~$310k", label: "Annual Rev / MW" },
          { value: "~18 mo", label: "Payback Period" },
          { value: ">50%", label: "Project IRR" },
        ].map((u, i) => (
          <div key={i} className="flex-1 bg-card/40 border border-border rounded-xl px-6 py-4 text-center">
            <p className="text-3xl font-black text-accent">{u.value}</p>
            <p className="text-sm text-foreground/70 uppercase tracking-widest mt-1 font-semibold">{u.label}</p>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

export default Slide6;
