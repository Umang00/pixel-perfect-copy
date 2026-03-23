import SlideLayout from "../SlideLayout";

const Slide6 = () => (
  <SlideLayout className="bg-background">
    <div className="flex flex-col h-full p-24">
      <p className="text-accent uppercase tracking-[0.3em] text-sm font-medium mb-4">Business Model</p>
      <h2 className="text-6xl font-black text-foreground tracking-tight mb-16">
        Dual Revenue Engine
      </h2>
      <div className="flex gap-10 flex-1">
        {/* Revenue Stream 1 */}
        <div className="flex-1 bg-card border border-border rounded-2xl p-12 flex flex-col">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center">
              <span className="text-3xl">⚡</span>
            </div>
            <div>
              <p className="text-xs text-accent uppercase tracking-widest font-semibold">Stream 1</p>
              <p className="text-2xl font-bold text-foreground">Grid Services Revenue</p>
            </div>
          </div>
          <p className="text-muted-foreground text-lg mb-8">
            Revenue share from frequency regulation, capacity markets, and balancing services.
          </p>
          <div className="mt-auto space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Gross Margin</span>
              <span className="text-2xl font-bold text-[hsl(var(--slide-emerald))]">65%</span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div className="h-full w-[65%] bg-gradient-to-r from-accent to-[hsl(var(--slide-emerald))] rounded-full" />
            </div>
          </div>
        </div>
        {/* Revenue Stream 2 */}
        <div className="flex-1 bg-card border border-border rounded-2xl p-12 flex flex-col">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-xl bg-[hsl(var(--slide-energy))]/10 flex items-center justify-center">
              <span className="text-3xl">🔥</span>
            </div>
            <div>
              <p className="text-xs text-[hsl(var(--slide-energy))] uppercase tracking-widest font-semibold">Stream 2</p>
              <p className="text-2xl font-bold text-foreground">Heat Sales</p>
            </div>
          </div>
          <p className="text-muted-foreground text-lg mb-8">
            Selling converted excess wind energy as district heating to municipal networks.
          </p>
          <div className="mt-auto space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Gross Margin</span>
              <span className="text-2xl font-bold text-[hsl(var(--slide-energy))]">55%</span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div className="h-full w-[55%] bg-gradient-to-r from-[hsl(var(--slide-energy))] to-[hsl(var(--slide-energy-golden))] rounded-full" />
            </div>
          </div>
        </div>
      </div>
      {/* Quote */}
      <div className="mt-10 bg-card/50 border border-border rounded-xl px-12 py-6 text-center">
        <p className="text-muted-foreground text-lg italic">
          "Every MW of flexibility we unlock generates recurring revenue without new capex."
        </p>
      </div>
    </div>
  </SlideLayout>
);

export default Slide6;
