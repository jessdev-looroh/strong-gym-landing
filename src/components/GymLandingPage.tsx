import { Offer } from "./sections/Offer";
import { Hero } from "./sections/Hero";
import { HeaderNav } from "./sections/HeaderNav";
import { Benefits } from "./sections/Benefits";
import { Coach } from "./sections/Coach";
import { Pricing } from "./sections/Pricing";
import { Location } from "./sections/Location";
import { Testimonials } from "./sections/Testimonials";
import { Footer } from "./sections/Footer";
import { smoothScrollTo } from "../utils/smooth-scroll-to";

export default function GymLandingPage(): JSX.Element {
  return (
    <>
      <div className="min-h-screen bg-[#070A0E] text-white">
        {/* Background accents */}
        <div className="pointer-events-none fixed inset-0 opacity-[0.14]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(206,4,6,0.35),transparent_45%),radial-gradient(circle_at_80%_30%,rgba(255,255,255,0.08),transparent_40%),radial-gradient(circle_at_60%_80%,rgba(206,4,6,0.22),transparent_50%)]" />
        </div>

        {/* NAV */}
        <HeaderNav />
        {/* HERO */}
        <Hero />

        {/* BENEFITS */}
        <Benefits />

        <p className="mt-10 text-center text-xs text-white/60">
          *Más abajo encontrarás una oferta especial con cupos limitados.*
        </p>
        {/* COACH */}
        <Coach />

        {/* PRICING */}
        <Pricing />

        {/* OFFER */}
        <Offer />
        {/* LOCATION */}
        <Location />

        {/* TESTIMONIALS */}
        <Testimonials />

        {/* FOOTER */}
        <Footer />
      </div>

      <a
        href="#offer"
        onClick={(e) => {
          e.preventDefault();
          smoothScrollTo("#offer", 900);
        }}
        className="fixed top-24 right-4 z-40 hidden md:flex items-center gap-2 rounded-full bg-[#CE0406] px-4 py-2 text-xs font-bold shadow-lg hover:bg-[#b50305]"
      >
        🔥 Oferta activa
      </a>

      <div className="md:hidden fixed bottom-10 left-4 right-4 z-40">
        <button
          onClick={() => smoothScrollTo("#offer", 900)}
          className="w-full rounded-2xl bg-[#CE0406]/90 py-3 text-sm font-extrabold shadow-lg"
        >
          🔥 Ver oferta por tiempo limitado
        </button>
      </div>
    </>
  );
}
