export const SITE = {
  brand: "Paneles1313",
  handle: "@paneles1313",
  instagramUrl: "https://www.instagram.com/paneles1313?fqnt=aHhvd3E4M3l5Njhu&utm_source=qr",
  tiktokUrl: "https://www.tiktok.com/@paneles1313",
  installVideoUrl: "https://www.instagram.com/p/Dgdwf0XxovY/",
  phoneDisplay: "11 2829-2015",
  waNumber: "5491128292015",
};

export function buildWaUrl(message) {
  return `https://wa.me/${SITE.waNumber}?text=${encodeURIComponent(message)}`;
}

export const MODEL_CATEGORIES = [
  { id: "todos", label: "Todos" },
  { id: "marmol", label: "Mármol clásico" },
  { id: "color", label: "Mármol en color" },
  { id: "especiales", label: "Madera, azulejo y 3D" },
];

export const MAIN_PRODUCTS = [
  {
    id: "placas-marmol",
    title: "Placas símil mármol",
    tag: "Más vendido",
    categories: ["paredes", "muebles"],
    image: "/img/placas-marmol.jpg",
    alt: "Placas símil mármol blanco y dorado",
    description:
      "Placas de 60 × 60 cm con terminación brillante en diseños blanco, gris, celeste y dorado.",
    specs: [
      ["Medida", "60 × 60 cm (rinde 0,36 m² c/u)"],
      ["Ideal para", "cocinas, baños, livings y locales"],
      ["Colocación", "sobre pared lisa o azulejos limpios"],
    ],
    price: "$5.000 c/u · 10 por $45.000",
    unitPrice: 5000,
    promo10: true,
    waMsg:
      "Hola! Quiero consultar por las placas símil mármol 60x60 ($5.000 c/u o 10 por $45.000).",
  },
  {
    id: "paneles-listones",
    title: "Paneles de listones",
    tag: "Tendencia",
    categories: ["paredes"],
    image: "/img/paneles-listones.jpg",
    alt: "Paneles de listones símil madera",
    description:
      "Revestimiento acanalado símil madera que aporta calidez, relieve y un estilo moderno sin mantenimiento.",
    specs: [
      ["Efecto", "listones 3D sin barniz ni pintura"],
      ["Ideal para", "sectores de TV, respaldos y recibidores"],
      ["Colocación", "encastre lateral con adhesivo de montaje"],
    ],
    price: "Consultar precio",
    waMsg:
      "Hola! Quiero consultar medidas, modelos y precio de los paneles de listones símil madera.",
  },
  {
    id: "vinilos",
    title: "Vinilos autoadhesivos",
    tag: "Súper versátil",
    categories: ["paredes", "muebles"],
    image: "/img/vinilos.jpg",
    alt: "Rollos de vinilo autoadhesivo de colores y diseños",
    description:
      "Rollos en mármol, azulejo, hexágonos y colores lisos. La forma más rápida de darle vida nueva a cualquier superficie.",
    specs: [
      ["Aplicación", "despegar y pegar, sin pegamentos extra"],
      ["Ideal para", "alacenas, mesadas, puertas y muebles"],
      ["Cuidado", "lavable con paño húmedo"],
    ],
    price: "Consultar precio",
    waMsg:
      "Hola! Quiero consultar diseños disponibles y precio de los vinilos autoadhesivos.",
  },
  {
    id: "piso-autoadhesivo",
    title: "Piso autoadhesivo",
    tag: "Autoadhesivo",
    categories: ["pisos"],
    image: "/img/piso-autoadhesivo.jpg",
    alt: "Piso autoadhesivo símil madera",
    description:
      "Listones vinílicos símil madera de 90 × 15 cm. Se pegan solos, sin cemento ni herramientas pesadas.",
    specs: [
      ["Medida", "90 × 15 cm (rinde 0,135 m² c/u)"],
      ["Ideal para", "dormitorios, livings y espacios interiores"],
      ["Base", "requiere piso limpio, seco y bien nivelado"],
    ],
    price: "$3.000 c/u",
    unitPrice: 3000,
    waMsg:
      "Hola! Quiero consultar por el piso autoadhesivo 90x15 ($3.000 c/u).",
  },
];
