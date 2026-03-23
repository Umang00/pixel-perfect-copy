import SlideLayout from "../SlideLayout";
import heroImg from "@/assets/hero-datacenter-dusk.jpg";
import logoSvg from "@/assets/logo-black-tagline.svg";

const Slide1 = () =>
<SlideLayout bgImage={heroImg} overlay="bg-gradient-to-r from-black/80 via-black/50 to-transparent">
    <div className="flex flex-col justify-between h-full p-24">
      <img src={logoSvg} alt="Flexionics" className="w-96 brightness-0 invert bg-inherit text-inherit" />
      <div className="max-w-[900px]">
        <p className="text-accent uppercase tracking-[0.3em] text-2xl font-medium mb-6">ECOSUMMIT 2026</p>
        <h1 className="text-8xl font-black text-foreground leading-[1.05] tracking-tight mb-8">
          Turning Idle Power<br />Into Grid Revenue
        </h1>
        <p className="text-2xl text-muted-foreground font-light max-w-[700px]">
          We make data centres and industries flexible energy assets — unlocking millions in untapped grid value.
        </p>
      </div>
      <div className="flex items-center gap-6">
        <div className="h-px w-16 bg-accent">{"\n"}</div>
        <p className="text-muted-foreground text-lg tracking-widest uppercase">BERLIN · MARCH 2026</p>
      </div>
    </div>
  </SlideLayout>;


export default Slide1;
