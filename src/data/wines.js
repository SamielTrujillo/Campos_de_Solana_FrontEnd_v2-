// Datos de vinos

// Tintos
import arteEncuentro from "../assets/vinos/Tinto/ElArtedelEncuentro.png";
import estherOrtiz from "../assets/vinos/Tinto/EstherOrtiz.png";
import innovanteCabernetSauvignon from "../assets/vinos/Tinto/InnovanteCabernetSauvignon.png";
import innovanteMalbec from "../assets/vinos/Tinto/InnovanteMalbec.png";
import innovanteMarselan from "../assets/vinos/Tinto/InnovanteMarselan.png";
import innovanteReservaMalbecCabernet from "../assets/vinos/Tinto/InnovanteReservaMalbecCabernetSauvignon.png";
import innovanteReservaTannatMarselan from "../assets/vinos/Tinto/InnovanteReservaTannatMarselan.png";
import innovanteTannat from "../assets/vinos/Tinto/InnovanteTannat.png";
import tintoClasico from "../assets/vinos/Tinto/TintoClasico.png";
import triGranReserva from "../assets/vinos/Tinto/TriGranReserva.png";
import unicoDarkTannat from "../assets/vinos/Tinto/ÚnicoDarkTannat.png";
import unicoTannat from "../assets/vinos/Tinto/ÚnicoTannat.png";

// Rosé
import innovanteRose from "../assets/vinos/Rose/InnovanteRosé.png";

// Blancos
import innovanteRiesling from "../assets/vinos/Blanco/InnovanteRiesling.png";
import vinoBlanco from "../assets/vinos/Blanco/BlancoClasico.png";
import triBlancoReserva from "../assets/vinos/Blanco/TriBlancoReserva.png";

// Dulces
import oporto from "../assets/vinos/Dulce/Oporto.png";

const wines = [
  {
    id: 1,
    name: "EL ARTE DEL ENCUENTRO",
    year: 2023,
    line: "El Arte del Encuentro",
    category: "Tinto",
    region: "Tarija, Bolivia",
    presentation: "750 ml",
    price: 60,
    stock: 100,
    description:
      "Vino fresco y afrutado, de cuerpo medio y agradable en boca. Es un coupage elegante de Tannat y Malbec.",
    image: arteEncuentro,
    tags: ["Fresco", "Frutal"],
    featured: false,
    awarded: false,
    bestSeller: false,
  },
  {
    id: 2,
    name: "ESTHER ORTIZ",
    year: 2023,
    line: "Esther Ortiz",
    category: "Tinto",
    region: "Tarija, Bolivia",
    presentation: "750 ml",
    price: 180,
    stock: 20,
    description:
      "Gran Reserva de Familia elaborado con Petit Verdot. Un vino elegante, intenso y de carácter premium.",
    image: estherOrtiz,
    tags: ["Gran Reserva", "Premium"],
    featured: true,
    awarded: true,

    // Dato simulado para mostrar este vino en la sección de más vendidos del Home.
    bestSeller: true,
    salesRank: 1,
  },
  {
    id: 3,
    name: "INNOVANTE CABERNET SAUVIGNON",
    year: 2024,
    line: "Innovante Varietales",
    category: "Tinto",
    region: "Tarija, Bolivia",
    presentation: "750 ml",
    price: 95,
    stock: 100,
    description:
      "Vino tinto elaborado con Cabernet Sauvignon, de buena estructura, intensidad aromática y carácter varietal.",
    image: innovanteCabernetSauvignon,
    tags: ["Elegante", "Intenso"],
    featured: false,
    awarded: false,
    bestSeller: false,
  },
  {
    id: 4,
    name: "INNOVANTE MALBEC",
    year: 2024,
    line: "Innovante Varietales",
    category: "Tinto",
    region: "Tarija, Bolivia",
    presentation: "750 ml",
    price: 95,
    stock: 100,
    description:
      "Vino tinto de Malbec con expresión frutal, cuerpo equilibrado y perfil moderno.",
    image: innovanteMalbec,
    tags: ["Frutal", "Equilibrado"],
    featured: false,
    awarded: false,
    bestSeller: false,
  },
  {
    id: 5,
    name: "INNOVANTE MARSELAN",
    year: 2024,
    line: "Innovante Varietales",
    category: "Tinto",
    region: "Tarija, Bolivia",
    presentation: "750 ml",
    price: 106,
    stock: 100,
    description:
      "Marselan es una cepa de origen francés con mucho potencial en nuestras fincas de gran altura en Tarija.",
    image: innovanteMarselan,
    tags: ["Frutal", "Intenso"],
    featured: true,
    awarded: false,
    bestSeller: false,
  },
  {
    id: 6,
    name: "INNOVANTE RESERVA MALBEC CABERNET SAUVIGNON",
    year: 2023,
    line: "Innovante Reserva",
    category: "Tinto",
    region: "Tarija, Bolivia",
    presentation: "750 ml",
    price: 120,
    stock: 100,
    description:
      "Reserva elaborado con Malbec y Cabernet Sauvignon, con carácter elegante y notas de crianza.",
    image: innovanteReservaMalbecCabernet,
    tags: ["Reserva", "Roble"],
    featured: true,
    awarded: false,
    bestSeller: false,
  },
  {
    id: 7,
    name: "INNOVANTE RESERVA TANNAT MARSELAN",
    year: 2023,
    line: "Innovante Reserva",
    category: "Tinto",
    region: "Tarija, Bolivia",
    presentation: "750 ml",
    price: 120,
    stock: 100,
    description:
      "Reserva de Tannat y Marselan, de color profundo y expresión frutal intensa.",
    image: innovanteReservaTannatMarselan,
    tags: ["Reserva", "Intenso"],
    featured: true,
    awarded: false,
    bestSeller: false,
  },
  {
    id: 8,
    name: "INNOVANTE TANNAT",
    year: 2024,
    line: "Innovante Varietales",
    category: "Tinto",
    region: "Tarija, Bolivia",
    presentation: "750 ml",
    price: 100,
    stock: 35,
    description:
      "Vino joven con fruta disponible y gran carácter varietal.",
    image: innovanteTannat,
    tags: ["Joven", "Frutal"],
    featured: true,
    awarded: false,
    bestSeller: false,
  },
  {
    id: 9,
    name: "TINTO CLÁSICO",
    year: 2023,
    line: "Tinto Clásico",
    category: "Tinto",
    region: "Tarija, Bolivia",
    presentation: "750 ml",
    price: 35,
    stock: 100,
    description:
      "Vino tinto clásico de perfil amable e ideal para momentos casuales.",
    image: tintoClasico,
    tags: ["Clásico", "Ligero"],
    featured: false,
    awarded: false,
    bestSeller: false,
  },
  {
    id: 10,
    name: "TRI GRAN RESERVA",
    year: 2023,
    line: "TRI Gran Reserva",
    category: "Tinto",
    region: "Tarija, Bolivia",
    presentation: "750 ml",
    price: 150,
    stock: 50,
    description:
      "Gran Reserva de alta expresión elaborado con uvas seleccionadas.",
    image: triGranReserva,
    tags: ["Gran Reserva", "Premium"],
    featured: true,
    awarded: true,

    // Dato simulado para mostrar este vino en la sección de más vendidos del Home.
    bestSeller: true,
    salesRank: 2,
  },
  {
    id: 11,
    name: "ÚNICO DARK TANNAT",
    year: 2023,
    line: "Único",
    category: "Tinto",
    region: "Tarija, Bolivia",
    presentation: "750 ml",
    price: 110,
    stock: 0,
    description:
      "Crianza en barricas ex bourbon traídas desde Kentucky durante 1 año.",
    image: unicoDarkTannat,
    tags: ["Premium", "Bourbon Barrel"],
    featured: true,
    awarded: true,
    bestSeller: false,
  },
  {
    id: 12,
    name: "ÚNICO TANNAT",
    year: 2024,
    line: "Único",
    category: "Tinto",
    region: "Tarija, Bolivia",
    presentation: "750 ml",
    price: 120,
    stock: 25,
    description:
      "Vino de altura elaborado con Tannat, de carácter intenso, estructura firme y expresión elegante.",
    image: unicoTannat,
    tags: ["Premium", "Vino de altura"],
    featured: true,
    awarded: true,
    bestSeller: false,
  },
  {
    id: 13,
    name: "INNOVANTE ROSÉ",
    year: 2023,
    line: "Innovante Varietales",
    category: "Rosé",
    region: "Tarija, Bolivia",
    presentation: "750 ml",
    price: 120,
    stock: 100,
    description:
      "Rosé elaborado con Malbec y Marselan, fresco y muy agradable.",
    image: innovanteRose,
    tags: ["Fresco", "Frutal"],
    featured: true,
    awarded: false,

    // Dato simulado para mostrar este vino en la sección de más vendidos del Home.
    bestSeller: true,
    salesRank: 3,
  },
  {
    id: 14,
    name: "INNOVANTE RIESLING",
    year: 2023,
    line: "Innovante Varietales",
    category: "Blanco",
    region: "Santa Ana, Tarija",
    presentation: "750 ml",
    price: 77,
    stock: 100,
    description:
      "Variedad alemana adaptada a los valles tarijeños.",
    image: innovanteRiesling,
    tags: ["Fresco", "Ligero"],
    featured: false,
    awarded: false,
    bestSeller: false,
  },
  {
    id: 15,
    name: "BLANCO CLÁSICO",
    year: 2023,
    line: "Blanco Clásico",
    category: "Blanco",
    region: "Tarija, Bolivia",
    presentation: "750 ml",
    price: 19,
    stock: 100,
    description:
      "Vino blanco clásico elaborado en los valles centrales de Tarija.",
    image: vinoBlanco,
    tags: ["Clásico", "Ligero"],
    featured: false,
    awarded: false,
    bestSeller: false,
  },
  {
    id: 16,
    name: "TRI BLANCO RESERVA",
    year: 2024,
    line: "TRI Reserva",
    category: "Blanco",
    region: "Tarija, Bolivia",
    presentation: "750 ml",
    price: 80,
    stock: 32,
    description:
      "El primer Reserva blanco de Bolivia.",
    image: triBlancoReserva,
    tags: ["Reserva", "Premium"],
    featured: true,
    awarded: true,
    bestSeller: false,
  },
  {
    id: 17,
    name: "OPORTO",
    year: 2024,
    line: "Oporto",
    category: "Dulce",
    region: "Tarija, Bolivia",
    presentation: "750 ml",
    price: 30,
    stock: 40,
    description:
      "Vino dulce tipo Oporto obtenido de uvas sobremaduradas.",
    image: oporto,
    tags: ["Dulce", "Premium"],
    featured: true,
    awarded: false,

    // Dato simulado para mostrar este vino en la sección de más vendidos del Home.
    bestSeller: true,
    salesRank: 4,
  },
];

export default wines;