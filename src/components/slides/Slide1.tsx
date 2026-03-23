import SlideLayout from "../SlideLayout";
import heroImg from "@/assets/hero-datacenter-dusk.jpg";
import logoSvg from "@/assets/logo-black-tagline.svg";

const Slide1 = () => (
  <SlideLayout bgImage={heroImg} overlay="bg-gradient-to-r from-black/85 via-black/60 to-transparent">
    <div className="flex flex-col justify-between h-full p-24">
      {/* Logo with orange hand-drawn style border */}
      <div className="relative w-fit">
        <div className="border-[3px] border-accent rounded-[60px_80px_50px_70px] rotate-[-2deg] px-12 py-6">
          <img src={logoSvg} alt="Flexionics" className="w-[500px] brightness-0 invert rotate-[2deg]" />
        </div>
      </div>
      <div className="max-w-[900px]">
        <p className="text-accent uppercase tracking-[0.3em] text-2xl font-bold mb-6 text-shadow-sm">ECOSUMMIT 2026</p>
        <h1 className="text-8xl font-black text-foreground leading-[1.05] tracking-tight mb-8 text-shadow-hero">
          Transforming <span className="text-accent">Compute</span><br />
          Into Grid <span className="text-accent">Flexibility</span>
        </h1>
        <p className="text-foreground/60 text-xl max-w-[700px] text-shadow-sm">
          Transforming compute infrastructure into high-value grid flexibility.
        </p>
        <div className="flex items-center gap-4 mt-12">
          <div className="w-12 h-[2px] bg-accent" />
          <p className="text-accent text-lg tracking-widest uppercase font-bold">BERLIN · MARCH 2026</p>
        </div>
      </div>
    </div>
  </SlideLayout>
);

export default Slide1;
