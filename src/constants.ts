import { Benefit } from "./components/interfaces/benefit.interfae";
import { LocationInfo } from "./components/interfaces/location-info.interface";
import { Plan } from "./components/interfaces/plan.interface";
import { Testimonial } from "./components/interfaces/testimonial.interface";

export const CTA_GENERAL =
  "¡Hola! Quiero información para inscribirme en STRONG GYM. ¿Me ayudan con horarios, planes y promo vigente?";
export const CTA_OFFER =
  "¡Hola! Quiero asegurar mi cupo para la OFERTA (6 cupos): Entrenar hasta junio 2026 por S/ 200. ¿Cómo separo mi lugar?";
const BASE = import.meta.env.BASE_URL;
export const ASSETS = {
  logo: `${BASE}/assets/logo_sg.png`,
  hero: `${BASE}/assets/hero.png`,
  collage: `${BASE}/assets/collage.jpg`,
  icons: {
    arrow: `${BASE}/assets/icons/arrow.png`,
    medal: `${BASE}/assets/icons/medal.png`,
    message: `${BASE}/assets/icons/message.png`,
    planes: `${BASE}/assets/icons/planes.png`,
    bot: `${BASE}/assets/icons/bot.png`,
  },
  redes: {
    facebook: `${BASE}/assets/redes/facebook.png`,
    instagram: `${BASE}/assets/redes/instagram.png`,
    tiktok: `${BASE}/assets/redes/tik-tok.png`,
    btn_wp: `${BASE}/assets/redes/whatsapp.png`,
  },
};

export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/profile.php?id=100042098121250",
  instagram: "https://instagram.com/strong_gym_piura",
  tiktok: "https://www.tiktok.com/@ericksteveoterozegarra",
};

export const brand = {
  name: "STRONG GYM",
  city: "Piura",
  coach: "Erick Otero",
};

export const benefits: Benefit[] = [
  {
    icon: "🔥",
    title: "Ambiente potente",
    desc: "Energía de gym serio: disciplina y enfoque.",
  },
  {
    icon: "💪",
    title: "Fuerza real",
    desc: "Progresión y técnica para mejorar marcas.",
  },
  {
    icon: "🏃‍♂️",
    title: "Cardio + funcional",
    desc: "Entrenamiento completo para rendimiento y quema.",
  },
  {
    icon: "🎯",
    title: "Rutina personalizada",
    desc: "Plan según tu meta y tu nivel (mock).",
  },
  {
    icon: "🧠",
    title: "Técnica primero",
    desc: "Mejor postura, menos lesiones, más resultados.",
  },
  {
    icon: "📈",
    title: "Resultados medibles",
    desc: "Seguimiento y ajustes para que avances.",
  },
];

export const plans: Plan[] = [
  {
    name: "Mensual",
    price: "S/ 100",
    badge: "Flexible",
    strike: null,
    features: [
      "Acceso total",
      "Rutina inicial",
      "Zona cardio",
      "Control básico",
      "Soporte WhatsApp",
    ],
    msg: "Hola! Quiero el PLAN MENSUAL (S/ 100) en STRONG GYM. ¿Qué necesito para empezar?",
    featured: false,
  },
  {
    name: "3 Meses",
    price: "S/ 270",
    badge: "Ahorra 10%",
    strike: "S/ 300",
    features: [
      "Todo el mensual",
      "Ajuste cada 4 semanas",
      "Evaluación (mock)",
      "Guía nutricional (mock)",
      "Prioridad en horarios pico",
    ],
    msg: "Hola! Quiero el PLAN 3 MESES (S/ 270) en STRONG GYM. ¿Hay cupos y desde cuándo inicio?",
    featured: true,
  },
  {
    name: "6 Meses",
    price: "S/ 480",
    badge: "Ahorra 20%",
    strike: "S/ 600",
    features: [
      "Todo el 3 meses",
      "Seguimiento (mock)",
      "Plan fuerza/hipertrofia",
      "Asesoría (mock)",
      "1 evaluación física (mock)",
    ],
    msg: "Hola! Quiero el PLAN 6 MESES (S/ 480) en STRONG GYM. ¿Cómo pago y reservo?",
    featured: false,
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Carlos M.",
    age: 28,
    quote: "Por fin una rutina que sí funciona. Ambiente top.",
    result: "Bajé 6 kg en 8 semanas.",
    avatarUrl: "https://placehold.co/120x120/png?text=CM",
  },
  {
    name: "Valeria P.",
    age: 24,
    quote: "Me encantó el seguimiento y la energía.",
    result: "Más fuerza y resistencia.",
    avatarUrl: "https://placehold.co/120x120/png?text=VP",
  },
  {
    name: "José L.",
    age: 33,
    quote: "Te corrigen técnica y progresas rápido.",
    result: "Subí masa y marcas.",
    avatarUrl: "https://placehold.co/120x120/png?text=JL",
  },
];

export const location: LocationInfo = {
  address:
    "Mz. E2 Lote 03 Urb. Las Casuarinas de Piura, 26 de octubre, Piura 20000",
  hours: [
    { label: "Lun - Vie", value: "6:00 a.m. - 10:00 p.m." },
    { label: "Sábados", value: "7:00 a.m. - 8:00 p.m." },
    { label: "Domingos", value: "8:00 a.m. - 1:00 p.m." },
  ],
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d496.6999603901056!2d-80.66635045283365!3d-5.167916371937385!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x904a1b08d8fc91a3%3A0x6c105b2bb9c9362!2sErick%20Gym%20-%20Personal%20Trainer!5e0!3m2!1sen!2spe!4v1765921025542!5m2!1sen!2spe",
};
