import React from "react";
import { useCountdown } from "../hooks/useCountDown.hook";
import { Container } from "../Container";
import { Button } from "../Button";
import { wa } from "../../utils/whatsapp";
import { CTA_OFFER } from "../../constants";
import { Card } from "../Card";

export const Offer = () => {
  const OFFER_DEADLINE_KEY = "stronggym_offer_deadline_v1";

  const OFFER_DURATION_MS = 24 * 60 * 60 * 1000;

  const offerDeadlineMs = React.useMemo(() => {
    const existing = localStorage.getItem(OFFER_DEADLINE_KEY);
    if (existing) {
      const parsed = Number(existing);
      if (!Number.isNaN(parsed)) return parsed;
    }
    const created = Date.now() + OFFER_DURATION_MS;
    localStorage.setItem(OFFER_DEADLINE_KEY, String(created));
    return created;
  }, []);

  const countdown = useCountdown(offerDeadlineMs);
  return (
    <section id="offer" className="py-16">
      <Container>
        <div className="relative overflow-hidden rounded-[2.5rem] border border-[#CE0406]/35 bg-[linear-gradient(135deg,rgba(206,4,6,0.35),rgba(7,10,14,0.92),rgba(7,10,14,0.95))] p-8 sm:p-12">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#CE0406]/25 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-2">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
                ⚡ Oferta exclusiva por tiempo limitado
                <span className="ml-2 inline-flex items-center gap-2 rounded-full bg-black/30 px-3 py-1 font-black tracking-wider">
                  <span className="text-white/70">Termina en</span>
                  <span
                    className={`${
                      countdown.isEnded ? "text-white/60" : "text-white"
                    }`}
                  >
                    {countdown.formatted}
                  </span>
                </span>
              </p>

              <h3 className="mt-4 text-3xl font-extrabold sm:text-4xl">
                Cupo limitado:{" "}
                <span className="text-[#CE0406]">6 clientes</span>
              </h3>
              <p className="mt-4 text-sm text-white/80 sm:text-base">
                <span className="font-extrabold">
                  Entrena hasta junio de 2026 por S/ 200
                </span>
                . Asegura tu cupo antes que se agote.
              </p>

              <p className="mt-3 text-xs text-white/70">
                {countdown.isEnded
                  ? "La promo expiró. Escríbenos para ver si aún queda algún cupo disponible."
                  : "Tip: Cuando el contador llegue a 0, el precio vuelve a la normalidad."}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button
                  href={wa(
                    countdown.isEnded
                      ? "Hola! Vi que la promo expiró. ¿Aún queda algún cupo o alternativa disponible?"
                      : CTA_OFFER
                  )}
                  className="w-full sm:w-auto"
                >
                  {countdown.isEnded
                    ? "Preguntar por cupos"
                    : "Quiero esta oferta"}
                </Button>
                <Button
                  href={wa(
                    "Hola! ¿Sigue disponible la oferta de S/ 200 hasta junio 2026? Quiero asegurar mi cupo."
                  )}
                  variant="ghost"
                  className="w-full sm:w-auto"
                >
                  Consultar
                </Button>
              </div>
            </div>

            <Card>
              <p className="text-sm font-extrabold">Incluye (mock)</p>
              <ul className="mt-3 space-y-2 text-sm text-white/75">
                <li>✅ Rutina inicial + ajustes</li>
                <li>✅ Acceso musculación y cardio</li>
                <li>✅ Seguimiento de progreso</li>
                <li>✅ Ambiente fitness serio</li>
              </ul>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
};
