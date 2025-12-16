import { brand } from "../../constants";
import { wa } from "../../utils/whatsapp";
import { Button } from "../Button";
import { Card } from "../Card";
import { Container } from "../Container";

export const Coach = () => {
  const coachPhoto = "https://placehold.co/600x600/png?text=Erick+Otero";
  return (
    <section id="coach" className="py-16">
      <Container>
        <div className="mb-10">
          <p className="text-xs font-semibold tracking-widest text-white/50">
            ENTRENADOR
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            {brand.coach}
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-white/70 sm:text-base">
            Especialista en fuerza e hipertrofia. Enfoque en técnica, disciplina
            y progreso medible.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {/* Card principal con foto */}
          <Card className="p-0 overflow-hidden">
            <div className="grid md:grid-cols-[220px_1fr]">
              <div className="relative">
                <img
                  src={coachPhoto}
                  alt={`Foto de ${brand.coach}`}
                  className="h-56 w-full object-cover md:h-full"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/70 to-transparent" />
                <div className="absolute bottom-3 left-3 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
                  Coach • STRONG GYM
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <p className="text-xs text-white/60">Bio</p>
                <p className="mt-2 text-lg font-extrabold">
                  Entrenamiento con estructura, no improvisación.
                </p>
                <p className="mt-2 text-sm text-white/70 leading-relaxed">
                  Te ayudo a entrenar con progresión real, técnica y constancia.
                  Ideal si tu meta es bajar grasa, ganar músculo o mejorar
                  rendimiento.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    "Fuerza",
                    "Hipertrofia",
                    "Técnica",
                    "Funcional",
                    "Cardio",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6">
                  <Button
                    href={wa(
                      "Hola! Quiero asesoría con Erick Otero. Mi meta es: _____. ¿Me ayudas a empezar?"
                    )}
                    className="w-full"
                  >
                    Hablar con el coach
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Card secundaria de certificaciones */}
          <Card>
            <p className="text-sm font-extrabold">Certificaciones (mock)</p>
            <ul className="mt-3 space-y-2 text-sm text-white/75">
              <li>✅ Instructor en Musculación y Funcional</li>
              <li>✅ Programación de fuerza (básico–intermedio)</li>
              <li>✅ Primeros auxilios deportivos</li>
              <li>✅ Evaluación y control de progreso (mock)</li>
            </ul>

            <div className="mt-6 rounded-2xl border border-[#CE0406]/30 bg-[#CE0406]/10 p-4">
              <p className="text-sm font-extrabold">Tip</p>
              <p className="mt-1 text-sm text-white/75">
                Si eres principiante, te recomiendo iniciar con 3 meses para
                crear hábito y progresión.
              </p>
            </div>
          </Card>
        </div>
      </Container>
    </section>

    // <section id="coach" className="py-16 scroll-mt-10">
    //   <Container>
    //     <div className="mb-10">
    //       <p className="text-xs font-semibold tracking-widest text-white/50">
    //         ENTRENADOR
    //       </p>
    //       <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
    //         {brand.coach}
    //       </h2>
    //       <p className="mt-3 max-w-2xl text-sm text-white/70 sm:text-base">
    //         Especialista en fuerza e hipertrofia. Enfoque en técnica, disciplina
    //         y progreso medible.
    //       </p>
    //     </div>

    //     <div className="grid gap-4 lg:grid-cols-2">
    //       <Card>
    //         <div className="flex gap-4">
    //           <div className="grid h-20 w-20 place-items-center rounded-3xl border border-white/10 bg-[linear-gradient(135deg,rgba(206,4,6,0.35),rgba(255,255,255,0.06))] text-2xl font-black">
    //             EO
    //           </div>
    //           <div>
    //             <p className="text-lg font-extrabold">Planificación real</p>
    //             <p className="mt-1 text-sm text-white/70">
    //               Rutina inicial + ajustes (mock) para que entrenes con
    //               propósito desde el día 1.
    //             </p>
    //           </div>
    //         </div>

    //         <div className="mt-6">
    //           <Button
    //             href={wa(
    //               "Hola! Quiero asesoría para empezar en STRONG GYM. Mi meta es: _____. ¿Me ayudas?"
    //             )}
    //             className="w-full"
    //           >
    //             Hablar con el entrenador
    //           </Button>
    //         </div>
    //       </Card>

    //       <Card>
    //         <p className="text-sm font-extrabold">Certificaciones (mock)</p>
    //         <ul className="mt-3 space-y-2 text-sm text-white/75">
    //           <li>✅ Instructor en Musculación y Funcional</li>
    //           <li>✅ Programación de fuerza (básico–intermedio)</li>
    //           <li>✅ Primeros auxilios deportivos</li>
    //           <li>✅ Evaluación y control de progreso (mock)</li>
    //         </ul>
    //       </Card>
    //     </div>
    //   </Container>
    // </section>
  );
};
