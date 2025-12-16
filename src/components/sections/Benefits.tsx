import { benefits, CTA_GENERAL } from "../../constants";
import { wa } from "../../utils/whatsapp";
import { Button } from "../Button";
import { Card } from "../Card";
import { Container } from "../Container";

export const Benefits = () => {
  return (
    <section id="benefits" className="py-16">
      <Container>
        <div className="mb-10">
          <p className="text-xs font-semibold tracking-widest text-white/50">
            POR QUÉ ELEGIRNOS
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Entrena con estructura y resultados
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-white/70 sm:text-base">
            Menos improvisación, más constancia. Aquí se viene a mejorar.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <Card key={b.title}>
              <div className="flex items-start gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#CE0406]/20 text-lg">
                  {b.icon}
                </div>
                <div>
                  <p className="text-base font-bold">{b.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-white/70">
                    {b.desc}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-[#CE0406]/30 bg-[#CE0406]/10 p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-extrabold">¿Listo para empezar?</p>
              <p className="mt-1 text-sm text-white/75">
                Escríbenos y te recomendamos el plan ideal.
              </p>
            </div>
            <Button href={wa(CTA_GENERAL)} className="w-full sm:w-auto">
              Quiero mi plan
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};
