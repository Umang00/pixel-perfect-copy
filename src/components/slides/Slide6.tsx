import SlideLayout from "../SlideLayout";
import windImg from "@/assets/wind-farm-golden.jpg";

const Slide6 = () => (
  <SlideLayout bgImage={windImg} overlay="bg-black/75">
    <div className="flex flex-col justify-end h-full p-24">
      <p className="text-accent uppercase tracking-[0.3em] text-sm font-medium mb-4">Business Model</p>
      <h2 className="text-7xl font-black text-foreground tracking-tight mb-16">
        Dual Revenue Engine
      </h2>
      <div className="flex gap-10">
        <div className="flex-1 bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-10">
          <p className="text-xs text-accent uppercase tracking-widest font-semibold mb-3">Stream 1</p>
          <p className="text-3xl font-bold text-foreground mb-2">Grid Services</p>
          <p className="text-muted-foreground text-lg mb-6">Frequency regulation, capacity markets, balancing</p>
          <p className="text-5xl font-black text-[hsl(var(--slide-emerald))]">65% <span className="text-lg text-muted-foreground font-normal">margin</span></p>
        </div>
        <div className="flex-1 bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-10">
          <p className="text-xs text-[hsl(var(--slide-energy))] uppercase tracking-widest font-semibold mb-3">Stream 2</p>
          <p className="text-3xl font-bold text-foreground mb-2">Heat Sales</p>
          <p className="text-muted-foreground text-lg mb-6">Excess wind energy → district heating networks</p>
          <p className="text-5xl font-black text-[hsl(var(--slide-energy))]">55% <span className="text-lg text-muted-foreground font-normal">margin</span></p>
        </div>
      </div>
    </div>
  </SlideLayout>
);

export default Slide6;
