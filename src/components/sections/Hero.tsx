import { ASSETS, brand, CTA_GENERAL } from "../../constants";
import { smoothScrollTo } from "../../utils/smooth-scroll-to";
import { wa } from "../../utils/whatsapp";
import { Button } from "../Button";
import { Container } from "../Container";

export const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={ASSETS.hero}
          alt="Hero"
          className="h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070A0E] via-[#070A0E]/75 to-[#070A0E]/10" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(206,4,6,0.28),transparent_40%,rgba(255,255,255,0.06))]" />
      </div>

      <Container className="relative py-16 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
              <span className="h-1.5 w-1.5 rounded-full bg-[#CE0406]" />
              Musculación • Cardio • Funcional
            </div>

            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
              {brand.name}{" "}
              <span className="text-[#CE0406]">{brand.city.toUpperCase()}</span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              Rutinas claras, técnica, progresión y ambiente premium para
              transformar tu físico.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href={wa(CTA_GENERAL)} className="w-full sm:w-auto">
                Quiero inscribirme
              </Button>
              <Button
                href="#pricing"
                variant="ghost"
                className="w-full sm:w-auto"
                onClick={(e) => {
                  e.preventDefault();
                  smoothScrollTo(`#pricing`, 900);
                }}
              >
                Ver planes
              </Button>
            </div>
            <button
              onClick={() => smoothScrollTo("#offer", 900)}
              className="mt-4 text-sm text-white/70 underline underline-offset-4 hover:text-white transition"
            >
              Ver oferta por tiempo limitado
            </button>

            <div className="mt-8 grid grid-cols-3 gap-3 max-w-xl">
              {[
                { k: "Inicio", v: "Hoy" },
                { k: "Coach", v: brand.coach },
                { k: "Promo", v: "Cupos limitados" },
              ].map((it) => (
                <div
                  key={it.k}
                  className="rounded-3xl border border-white/10 bg-white/5 p-4"
                >
                  <p className="text-xs text-white/60">{it.k}</p>
                  <p className="mt-1 text-sm font-semibold">{it.v}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-8 rounded-[2.5rem] bg-[#CE0406]/18 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#0B0F14]">
              <div className="p-6 sm:p-7">
                <p className="text-xs text-white/60">Checklist rápido</p>
                <h3 className="mt-2 text-2xl font-extrabold">
                  Tu cambio empieza con una decisión.
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-white/75">
                  <li className="flex gap-2">
                    <span className="text-[#CE0406]">✓</span> Rutina inicial
                    personalizada
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[#CE0406]">✓</span> Técnica y
                    progresión real
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[#CE0406]">✓</span> Ambiente fitness
                    serio
                  </li>
                </ul>

                <div className="mt-6">
                  <Button
                    href={wa(CTA_GENERAL)}
                    className="w-full"
                    icon={ASSETS.icons.bot}
                  >
                    Hablar por WhatsApp
                  </Button>
                </div>
              </div>

              <div className="border-t border-white/10">
                <img
                  src={ASSETS.collage}
                  alt="Collage"
                  className="h-56 w-full object-cover opacity-95"
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
