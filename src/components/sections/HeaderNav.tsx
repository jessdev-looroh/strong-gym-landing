import { ASSETS, brand, CTA_GENERAL } from "../../constants";
import { wa } from "../../utils/whatsapp";
import { Container } from "../Container";
import { Button } from "../Button";
import { smoothScrollTo } from "../../utils/smooth-scroll-to";

export const HeaderNav = () => {
  const onClick = (e: any, section: string) => {
    e.preventDefault();
    smoothScrollTo(`${section}`, 900);
  };
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070A0E]/70 backdrop-blur">
      <Container className="py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
              <img
                src={ASSETS.logo}
                alt={`${brand.name} logo`}
                className="h-full w-full object-contain p-1"
              />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-extrabold tracking-wide">
                {brand.name}
              </p>
              <p className="text-xs text-white/60">{brand.city}, Perú</p>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-white/70 md:flex">
            <a
              className="hover:text-white"
              href="#home"
              onClick={(e) => onClick(e, "#home")}
            >
              Inicio
            </a>
            <a
              className="hover:text-white"
              href="#beneficios"
              onClick={(e) => onClick(e, "#benefits")}
            >
              Beneficios
            </a>
            <a
              className="hover:text-white"
              href="#coach"
              onClick={(e) => onClick(e, "#coach")}
            >
              Entrenador
            </a>
            <a
              className="hover:text-white"
              href="#pricing"
              onClick={(e) => onClick(e, "#pricing")}
            >
              Membresías
            </a>
            <a
              className="hover:text-white"
              href="#ubicacion"
              onClick={(e) => onClick(e, "#location")}
            >
              Ubicación
            </a>
            <a
              className="hover:text-white"
              href="#testimonios"
              onClick={(e) => onClick(e, "#testimonials ")}
            >
              Testimonios
            </a>
          </nav>

          <Button
            href={wa(CTA_GENERAL)}
            className="px-4 py-2"
            icon={ASSETS.redes.btn_wp}
          >
            WhatsApp
          </Button>
        </div>
      </Container>
    </header>
  );
};
