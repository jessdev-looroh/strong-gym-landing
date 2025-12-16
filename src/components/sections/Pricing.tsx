import { plans } from "../../constants";
import { smoothScrollTo } from "../../utils/smooth-scroll-to";
import { wa } from "../../utils/whatsapp";
import { Button } from "../Button";
import { Container } from "../Container";

export const Pricing = () => {
  return (
    <section id="pricing" className="py-16">
      <Container>
        <div className="mb-10">
          <p className="text-xs font-semibold tracking-widest text-white/50">
            MEMBRESÍAS
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Elige tu plan
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-white/70 sm:text-base">
            Ahorra más mientras más meses entrenas.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative overflow-hidden rounded-3xl border ${
                p.featured
                  ? "border-[#CE0406]/70 bg-[#CE0406]/10"
                  : "border-white/10 bg-white/5"
              } p-7`}
            >
              {p.featured && (
                <div className="absolute right-4 top-4 rounded-full bg-[#CE0406] px-3 py-1 text-xs font-black">
                  RECOMENDADO
                </div>
              )}

              <p className="text-sm font-extrabold">{p.name}</p>
              <p className="mt-1 text-xs text-white/60">{p.badge}</p>

              <div className="mt-4 flex items-end gap-3">
                <p className="text-4xl font-extrabold">{p.price}</p>
                {p.strike ? (
                  <p className="pb-1 text-sm text-white/50 line-through">
                    {p.strike}
                  </p>
                ) : null}
              </div>

              <ul className="mt-5 space-y-2 text-sm text-white/75">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="text-[#CE0406]">✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <Button href={wa(p.msg)} className="w-full">
                  Inscribirme
                </Button>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-white/70">
          ¿Buscas el mejor precio?{" "}
          <button
            onClick={() => smoothScrollTo("#offer", 900)}
            className="font-extrabold text-[#CE0406] hover:underline"
          >
            Mira la oferta activa
          </button>
        </p>
      </Container>
    </section>
  );
};
