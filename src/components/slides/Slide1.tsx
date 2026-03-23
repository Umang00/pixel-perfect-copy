import SlideLayout from "../SlideLayout";
import heroImg from "@/assets/hero-datacenter-dusk.jpg";
import logoSvg from "@/assets/logo-black-tagline.svg";

const Slide1 = () => (
  <SlideLayout bgImage={heroImg} overlay="bg-gradient-to-r from-black/85 via-black/60 to-transparent">
    <div className="flex flex-col justify-between h-full p-24">
      <img src={logoSvg} alt="Flexionics" className="w-72 brightness-0 invert" />
      <div className="max-w-[1000px]">
        <p className="text-accent uppercase tracking-[0.3em] text-lg font-medium mb-6">
          EcoSummit 2025
        </p>
        <h1 className="text-6xl font-black text-foreground leading-[1.1] tracking-tight mb-8">
          Transforming compute infrastructure into high-value grid flexibility.
        </h1>
      </div>
      <div className="flex items-center gap-6">
        <div className="h-px w-16 bg-accent" />
        <p className="text-muted-foreground text-sm tracking-widest uppercase">Flexionics AB</p>
      </div>
    </div>
  </SlideLayout>
);

export default Slide1;
