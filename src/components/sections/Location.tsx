import { location } from "../../constants";
import { wa } from "../../utils/whatsapp";
import { Button } from "../Button";
import { Card } from "../Card";
import { Container } from "../Container";

export const Location = () => {
  return (
    <section id="location" className="py-16">
      <Container>
        <div className="mb-10">
          <p className="text-xs font-semibold tracking-widest text-white/50">
            UBICACIÓN
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Ven a entrenar
          </h2>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <p className="text-sm font-extrabold">Dirección</p>
            <p className="mt-2 text-sm text-white/70">{location.address}</p>

            <div className="mt-6 h-px bg-white/10" />

            <p className="mt-6 text-sm font-extrabold">Horarios</p>
            <div className="mt-3 space-y-2">
              {location.hours.map((h) => (
                <div
                  key={h.label}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-white/70">{h.label}</span>
                  <span className="font-semibold">{h.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <Button
                href={wa(
                  "Hola! ¿Me confirman dirección exacta y horarios de STRONG GYM?"
                )}
                className="w-full"
              >
                Confirmar por WhatsApp
              </Button>
            </div>
          </Card>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
            <iframe
              title="Mapa"
              src={location.mapEmbed}
              className="h-[380px] w-full"
              loading="lazy"
            />
          </div>
        </div>
      </Container>
    </section>
  );
};
