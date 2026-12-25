import { ArrowRight } from "lucide-react";
import { Link } from "@/lib/router-compat";
import ImpactStats from "./ImpactStats";
import NightShift from "./NightShift";

const HeroSection = () => (
  <section id="hero" className="px-6 pb-10 pt-24 md:pt-28">
    <div className="mx-auto w-full max-w-6xl">
      <div className="hero-split">
        <div className="hero-head">
          <div className="hero-id">
            <img
              src="/images/mohamed-ali.webp"
              alt="Mohamed Ali, founder of AI Solutions Egypt"
              width={354}
              height={354}
            />
            <p className="leading-snug">
              <strong className="block text-xl font-extrabold text-foreground">
                Mohamed Ali
              </strong>
              <span className="text-muted-foreground">
                Business Development &amp; AI Automation Consultant
              </span>
            </p>
          </div>
          <h1 className="mt-5 text-[min(5.9vw,2.55rem)] font-extrabold leading-tight text-foreground lg:text-[min(2.85vw,2.55rem)]">
            <span className="block">I Design The Strategy,</span>{" "}
            <span className="block">Build The AI Systems,</span>{" "}
            <span className="block">
              And{" "}
              <span className="italic text-primary">
                Ship The Product Myself.
              </span>
            </span>
          </h1>
          <p className="mt-4 text-sm font-medium text-primary sm:text-base">
            n8n · Lovable · SAP · Digital Transformation · Cairo,&nbsp;Egypt
          </p>
        </div>
        <div className="hero-cta">
          <Link
            to="/projects"
            className="cta-shimmer-primary relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-primary px-3 py-3.5 font-medium text-primary-foreground shadow-[0_0_20px_hsl(var(--ring)/0.35)] transition-all duration-300 hover:scale-105 hover:bg-[hsl(var(--hover-deep))] hover:shadow-[0_0_30px_hsl(var(--ring)/0.55)] sm:px-8"
          >
            View Our Projects <ArrowRight size={18} />
          </Link>
          <a
            href="#contact"
            className="cta-shimmer-secondary relative inline-flex items-center justify-center overflow-hidden rounded-full border border-primary px-3 py-3.5 font-medium text-primary shadow-[0_0_12px_hsl(var(--ring)/0.15)] transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_24px_hsl(var(--ring)/0.4)] sm:px-8"
          >
            Get In Touch
          </a>
        </div>
        <div className="hero-scene">
          <NightShift locale="en" />
        </div>
        <p className="hero-text leading-relaxed text-muted-foreground xl:text-lg xl:leading-relaxed">
          I'm <span className="font-semibold text-orange-600">Mohamed Ali</span>
          , Founder of{" "}
          <span className="whitespace-nowrap font-bold text-foreground">
            AI Solutions Egypt.
          </span>{" "}
          With 13+ years in business leadership, sales, and go-to-market
          strategy, I design growth systems for companies — then build them
          myself: AI automation with n8n, and the websites, stores, and digital
          products they run on.
        </p>
      </div>
      <ImpactStats />
    </div>
  </section>
);

export default HeroSection;
