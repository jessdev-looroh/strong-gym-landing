import { ASSETS, brand, CTA_GENERAL, SOCIAL_LINKS } from "../../constants";
import { wa } from "../../utils/whatsapp";
import { Button } from "../Button";
import { Container } from "../Container";

export const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#070A0E] py-12">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
              <img
                src={ASSETS.logo}
                alt="Logo"
                className="h-full w-full object-contain p-1"
              />
            </div>
            <div>
              <p className="text-sm font-extrabold">{brand.name}</p>
              <p className="text-xs text-white/60">{brand.city} • Perú</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 md:items-end">
            <div className="flex flex-wrap gap-2 text-xs text-white/60">
              <div className="flex items-center gap-3">
                {/* Instagram */}
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
                >
                  <img
                    src={ASSETS.redes.instagram}
                    alt="Instagram"
                    className="h-6 w-6 opacity-80 group-hover:opacity-100"
                  />
                </a>

                {/* TikTok */}
                <a
                  href={SOCIAL_LINKS.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
                >
                  <img
                    src={ASSETS.redes.tiktok}
                    alt="TikTok"
                    className="h-6 w-6 opacity-80 group-hover:opacity-100"
                  />
                </a>

                {/* Facebook */}
                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
                >
                  <img
                    src={ASSETS.redes.facebook}
                    alt="Facebook"
                    className="h-6 w-6 opacity-80 group-hover:opacity-100"
                  />
                </a>
              </div>
            </div>
            <Button href={wa(CTA_GENERAL)} className="w-full md:w-auto">
              Escribir a WhatsApp
            </Button>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 text-xs text-white/50 flex flex-col gap-2 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {brand.name}. Todos los derechos
            reservados.
          </p>
          <p className="text-white/40">
            Demo: textos/horarios/testimonios se ajustan con info real.
          </p>
        </div>
      </Container>
    </footer>
  );
};
