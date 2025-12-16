import { testimonials } from "../../constants";
import { wa } from "../../utils/whatsapp";
import { Button } from "../Button";
import { Card } from "../Card";
import { Container } from "../Container";
import { Testimonial } from "../interfaces/testimonial.interface";

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-16">
      <Container>
        <div className="mb-10">
          <p className="text-xs font-semibold tracking-widest text-white/50">
            TESTIMONIOS
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Progreso real
          </h2>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {testimonials.map((t: Testimonial) => (
            <Card key={t.name}>
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                  <img
                    src={t.avatarUrl}
                    alt={`Foto de ${t.name}`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-extrabold truncate">{t.name}</p>
                  <p className="text-xs text-white/60">{t.age} años</p>
                </div>

                <span className="ml-auto shrink-0 rounded-full bg-[#CE0406]/15 px-3 py-1 text-xs font-semibold">
                  {t.result}
                </span>
              </div>

              <div className="my-5 h-px bg-white/10" />

              <p className="text-sm text-white/80 leading-relaxed">
                “{t.quote}”
              </p>
            </Card>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button
            href={wa(
              "Hola! Quiero comenzar en STRONG GYM. ¿Qué plan me recomiendan?"
            )}
            className="w-full sm:w-auto"
          >
            Quiero lograr mi cambio
          </Button>
        </div>
      </Container>
    </section>
  );
};
