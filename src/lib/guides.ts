// Olympus Mont Systems LLC - ControlMiles
// src/lib/guides.ts -- long-form guides for drivers (2026-12-19), in English
// and Spanish. Rendered by src/app/[locale]/guides/[slug]/page.tsx.
//
// Every tax figure here comes from irs.gov (sources listed in each guide).
// Rules for this copy: no competitor names, no certification claims, no
// promise of a tax result. Update the rate guide when the IRS announces the
// next year's rate (usually in late December).

export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export interface GuideSection {
  heading: string;
  blocks: GuideBlock[];
}

export interface Guide {
  title: string;
  metaTitle: string;
  metaDescription: string;
  lede: string;
  updatedLabel: string;
  sections: GuideSection[];
  ctaTitle: string;
  ctaBody: string;
  ctaButton: string;
  sourcesHeading: string;
  sources: { label: string; href: string }[];
  disclaimer: string;
  relatedHeading: string;
}

export const GUIDE_SLUGS = ["irs-mileage-rate-2026", "mileage-log-for-taxes"] as const;
export type GuideSlug = (typeof GUIDE_SLUGS)[number];

/** ISO date of the last content review, shown on the page and in JSON-LD. */
export const GUIDE_UPDATED = "2026-12-19";

const IRS_RATES = "https://www.irs.gov/tax-professionals/standard-mileage-rates";
const IRS_2026_RELEASE = "https://www.irs.gov/newsroom/irs-sets-2026-business-standard-mileage-rate-at-725-cents-per-mile-up-25-cents";
const IRS_ANN_2026_11 = "https://www.irs.gov/irb/2026-29_irb";
const IRS_PUB_463 = "https://www.irs.gov/publications/p463";
const IRS_SCHEDULE_C = "https://www.irs.gov/forms-pubs/about-schedule-c-form-1040";

const GUIDES: Record<"en" | "es", Record<GuideSlug, Guide>> = {
  en: {
    "irs-mileage-rate-2026": {
      title: "IRS mileage rate 2026: 72.5¢ and 76¢ per mile, explained",
      metaTitle: "IRS Mileage Rate 2026: 72.5¢ and 76¢ per Mile | ControlMiles",
      metaDescription:
        "The 2026 IRS business mileage rate is 72.5¢ per mile through June 30 and 76¢ from July 1. How the two rates work, a worked example and what gig drivers need to claim them.",
      lede:
        "For 2026 the IRS set two business mileage rates: 72.5 cents per mile for miles driven from January 1 to June 30, and 76 cents per mile from July 1 to December 31. The mid-year raise came from higher fuel prices. Here is how to use both rates on your return.",
      updatedLabel: "Updated December 19, 2026",
      sections: [
        {
          heading: "The 2026 standard mileage rates",
          blocks: [
            {
              type: "table",
              head: ["Period", "Business", "Medical and military moving", "Charity"],
              rows: [
                ["Jan 1 – Jun 30, 2026", "72.5¢", "20.5¢", "14¢"],
                ["Jul 1 – Dec 31, 2026", "76¢", "23.5¢", "14¢"],
                ["All of 2025", "70¢", "21¢", "14¢"],
              ],
            },
            {
              type: "p",
              text:
                "The IRS first announced 72.5 cents for the whole year in December 2025 (Notice 2026-10). In July 2026, Announcement 2026-11 raised the business rate to 76 cents for miles driven on or after July 1, 2026, because of the rise in fuel prices. The charity rate is fixed by law at 14 cents, so it did not change.",
            },
          ],
        },
        {
          heading: "How to calculate your deduction with two rates",
          blocks: [
            {
              type: "p",
              text:
                "Because the rate changed on July 1, you multiply each half of the year by its own rate and add the two results. That means your mileage log has to show the date of every business trip, not only a yearly total.",
            },
            {
              type: "table",
              head: ["Business miles", "Rate", "Deduction"],
              rows: [
                ["8,000 miles driven Jan 1 – Jun 30", "× $0.725", "$5,800"],
                ["9,000 miles driven Jul 1 – Dec 31", "× $0.76", "$6,840"],
                ["17,000 miles in 2026", "", "$12,640"],
              ],
            },
            {
              type: "p",
              text:
                "Using 72.5 cents for the whole year in this example would leave $315 on the table; using 76 cents for the whole year would overstate the deduction by $280. Either mistake is easy to avoid when every trip is dated.",
            },
          ],
        },
        {
          heading: "Who can use the standard mileage rate",
          blocks: [
            {
              type: "p",
              text:
                "If you drive for rideshare or delivery apps as an independent contractor, you report your income and expenses on Schedule C, and your business miles are usually your biggest deduction. The standard mileage rate is optional: you can deduct your actual car costs instead. A few IRS rules decide which method you can use:",
            },
            {
              type: "ul",
              items: [
                "For a car you own, you must choose the standard mileage rate in the first year you use the car for business. In later years you can switch between the standard rate and actual expenses.",
                "For a leased car, if you use the standard mileage rate you must keep using it for the entire lease, including renewals.",
                "The rate applies to cars, vans, pickups and panel trucks, including gasoline, diesel, hybrid and fully electric vehicles.",
              ],
            },
          ],
        },
        {
          heading: "What the rate already covers, and what you can add",
          blocks: [
            {
              type: "p",
              text:
                "The per-mile rate stands in for gas, oil, repairs, tires, insurance, registration and depreciation, so you cannot deduct those on top of it. Business parking fees and tolls are not part of the rate: you can deduct them separately, which is why it pays to keep them with each trip.",
            },
          ],
        },
        {
          heading: "Which miles count as business miles",
          blocks: [
            {
              type: "p",
              text:
                "Only miles driven for your business count. Personal driving and regular commuting do not. Gig work has gray areas, such as the miles between the end of one job and the start of the next, so record every trip with its purpose and ask a tax professional how to treat the ones you are unsure about. A log that shows each trip separately lets them decide trip by trip instead of guessing from a total.",
            },
          ],
        },
        {
          heading: "What about 2027?",
          blocks: [
            {
              type: "p",
              text:
                "The IRS usually announces the next year's rates in late December. We will update this guide as soon as the 2027 rate is published. Until then, keep using 76 cents for business miles driven from July 1 to December 31, 2026.",
            },
          ],
        },
      ],
      ctaTitle: "Let your phone keep the dated log",
      ctaBody:
        "ControlMiles records each trip with its date, route and the gig app it was for, and keeps an odometer photo as proof. Splitting your miles at July 1 is then just a date filter. Free for 15 days on Android.",
      ctaButton: "Get ControlMiles on Google Play",
      sourcesHeading: "Sources",
      sources: [
        { label: "IRS: Standard mileage rates", href: IRS_RATES },
        { label: "IRS news release IR-2025-128 (2026 rates)", href: IRS_2026_RELEASE },
        { label: "Internal Revenue Bulletin 2026-29 (Announcement 2026-11)", href: IRS_ANN_2026_11 },
        { label: "IRS: About Schedule C (Form 1040)", href: IRS_SCHEDULE_C },
      ],
      disclaimer:
        "This guide is general information, not tax advice. Tax rules depend on your situation; check with a tax professional before you file.",
      relatedHeading: "Keep reading",
    },
    "mileage-log-for-taxes": {
      title: "How to keep a mileage log for taxes: a guide for gig drivers",
      metaTitle: "How to Keep a Mileage Log for Taxes (Gig Drivers) | ControlMiles",
      metaDescription:
        "What the IRS expects in a mileage log, the four details every trip needs, common mistakes that cost gig drivers their deduction, and a simple checklist for the year.",
      lede:
        "Your mileage deduction is only as good as the record behind it. If the IRS asks, you need to show each business trip, not an estimate. This guide covers what a mileage log must include, when to write it and the mistakes that cost drivers the most.",
      updatedLabel: "Updated December 19, 2026",
      sections: [
        {
          heading: "What the IRS expects in a mileage log",
          blocks: [
            {
              type: "p",
              text:
                "IRS Publication 463 asks for adequate records that prove your business use of the car. For each business trip, keep:",
            },
            {
              type: "ul",
              items: [
                "The date of the trip.",
                "Where you went (the destination or route).",
                "The business purpose (for a gig driver, which app or job the trip was for).",
                "The miles driven for that trip.",
              ],
            },
            {
              type: "p",
              text:
                "You also need the total miles you drove the car during the year, business and personal, because the deduction depends on the business share. The easiest proof of the total is an odometer reading at the start and at the end of the year.",
            },
          ],
        },
        {
          heading: "Write it down at the time, not at tax time",
          blocks: [
            {
              type: "p",
              text:
                "The IRS gives more weight to records made at or near the time of the trip. A log rebuilt in March from memory or bank statements is far easier to challenge than one kept as you drive. In 2026 this matters even more: the business rate changed on July 1, so every trip needs its real date to land in the right half of the year.",
            },
          ],
        },
        {
          heading: "Paper, spreadsheet or app",
          blocks: [
            {
              type: "table",
              head: ["Method", "Good", "Watch out for"],
              rows: [
                ["Paper notebook", "Free, nothing to install", "Easy to forget, hard to total, no proof of the route"],
                ["Spreadsheet", "Easy to add up and share", "Usually filled in later, which weakens it"],
                ["GPS app", "Records each trip as it happens, with date and route", "Check what proof it keeps and that you can export it"],
              ],
            },
          ],
        },
        {
          heading: "Gig driver specifics",
          blocks: [
            {
              type: "ul",
              items: [
                "Working several apps at once? Note which app each trip was for. It keeps your log consistent with each app's earnings statement.",
                "Mark personal trips as personal. Mixing them in inflates the business share and is the first thing an auditor looks for.",
                "Keep tolls and business parking with the trip they belong to: you can deduct them on top of the standard rate.",
                "Ask a tax professional how to treat the miles between jobs and the drive to your first job of the day, and log them separately so they can decide.",
              ],
            },
          ],
        },
        {
          heading: "Mistakes that cost drivers their deduction",
          blocks: [
            {
              type: "ul",
              items: [
                "Round numbers like 1,000 miles a month: they read as estimates.",
                "No odometer readings, so the yearly total cannot be checked.",
                "A yearly total with no trip-by-trip detail.",
                "Using one mileage rate for all of 2026 instead of splitting at July 1.",
                "Throwing the log away too soon. Keep it for at least three years after you file, longer if your tax professional advises it.",
              ],
            },
          ],
        },
        {
          heading: "A simple checklist for the year",
          blocks: [
            {
              type: "ul",
              items: [
                "January 1: photograph the odometer.",
                "Every shift: let each trip be recorded with date, route, purpose and miles.",
                "Every month: check that personal trips are marked and tolls are attached.",
                "December 31: photograph the odometer again.",
                "Tax time: total business miles by rate period and hand the report to whoever files your return.",
              ],
            },
          ],
        },
      ],
      ctaTitle: "A mileage log that proves itself",
      ctaBody:
        "ControlMiles detects trips on its own, tags each one with the gig app it was for, reads your odometer photo automatically and builds a report anyone can verify. Free for 15 days on Android.",
      ctaButton: "Get ControlMiles on Google Play",
      sourcesHeading: "Sources",
      sources: [
        { label: "IRS Publication 463: Travel, Gift, and Car Expenses", href: IRS_PUB_463 },
        { label: "IRS: Standard mileage rates", href: IRS_RATES },
        { label: "IRS: About Schedule C (Form 1040)", href: IRS_SCHEDULE_C },
      ],
      disclaimer:
        "This guide is general information, not tax advice. Tax rules depend on your situation; check with a tax professional before you file.",
      relatedHeading: "Keep reading",
    },
  },
  es: {
    "irs-mileage-rate-2026": {
      title: "Tarifa de millaje del IRS 2026: 72.5¢ y 76¢ por milla, explicada",
      metaTitle: "Tarifa de millaje del IRS 2026: 72.5¢ y 76¢ por milla | ControlMiles",
      metaDescription:
        "La tarifa de millaje de negocio del IRS para 2026 es 72.5¢ por milla hasta el 30 de junio y 76¢ desde el 1 de julio. Cómo usar las dos tarifas, un ejemplo y qué necesitas para deducirlas.",
      lede:
        "Para 2026 el IRS fijó dos tarifas de millaje de negocio: 72.5 centavos por milla para las millas manejadas del 1 de enero al 30 de junio, y 76 centavos por milla del 1 de julio al 31 de diciembre. El aumento a mitad de año se debió a la subida del combustible. Así se usan las dos en tu declaración.",
      updatedLabel: "Actualizado el 19 de diciembre de 2026",
      sections: [
        {
          heading: "Las tarifas estándar de millaje de 2026",
          blocks: [
            {
              type: "table",
              head: ["Periodo", "Negocio", "Médico y mudanza militar", "Caridad"],
              rows: [
                ["1 ene – 30 jun 2026", "72.5¢", "20.5¢", "14¢"],
                ["1 jul – 31 dic 2026", "76¢", "23.5¢", "14¢"],
                ["Todo 2025", "70¢", "21¢", "14¢"],
              ],
            },
            {
              type: "p",
              text:
                "El IRS anunció primero 72.5 centavos para todo el año en diciembre de 2025 (Notice 2026-10). En julio de 2026, el Announcement 2026-11 subió la tarifa de negocio a 76 centavos para las millas manejadas desde el 1 de julio de 2026, por el aumento del precio del combustible. La tarifa de caridad la fija la ley en 14 centavos, así que no cambió.",
            },
          ],
        },
        {
          heading: "Cómo calcular tu deducción con dos tarifas",
          blocks: [
            {
              type: "p",
              text:
                "Como la tarifa cambió el 1 de julio, multiplicas cada mitad del año por su propia tarifa y sumas los dos resultados. Por eso tu registro de millas tiene que mostrar la fecha de cada viaje de negocio, no solo un total anual.",
            },
            {
              type: "table",
              head: ["Millas de negocio", "Tarifa", "Deducción"],
              rows: [
                ["8,000 millas del 1 ene al 30 jun", "× $0.725", "$5,800"],
                ["9,000 millas del 1 jul al 31 dic", "× $0.76", "$6,840"],
                ["17,000 millas en 2026", "", "$12,640"],
              ],
            },
            {
              type: "p",
              text:
                "Usar 72.5 centavos para todo el año en este ejemplo dejaría $315 sin deducir; usar 76 centavos para todo el año inflaría la deducción en $280. Los dos errores se evitan fácilmente si cada viaje tiene su fecha.",
            },
          ],
        },
        {
          heading: "Quién puede usar la tarifa estándar",
          blocks: [
            {
              type: "p",
              text:
                "Si manejas para apps de rideshare o delivery como contratista independiente, declaras tus ingresos y gastos en el Schedule C, y tus millas de negocio suelen ser tu mayor deducción. La tarifa estándar es opcional: puedes deducir los costos reales del carro en su lugar. Algunas reglas del IRS deciden qué método puedes usar:",
            },
            {
              type: "ul",
              items: [
                "Para un carro propio, tienes que elegir la tarifa estándar el primer año que lo usas para el negocio. En los años siguientes puedes cambiar entre la tarifa estándar y los gastos reales.",
                "Para un carro arrendado (leasing), si usas la tarifa estándar tienes que mantenerla durante todo el contrato, incluidas las renovaciones.",
                "La tarifa sirve para carros, vans, pickups y camionetas de carga, ya sean de gasolina, diésel, híbridos o totalmente eléctricos.",
              ],
            },
          ],
        },
        {
          heading: "Qué cubre ya la tarifa y qué puedes sumar",
          blocks: [
            {
              type: "p",
              text:
                "La tarifa por milla reemplaza la gasolina, el aceite, las reparaciones, las llantas, el seguro, el registro y la depreciación, así que no puedes deducir esos gastos además de ella. El estacionamiento y los peajes de negocio no forman parte de la tarifa: se deducen aparte, por eso conviene guardarlos con cada viaje.",
            },
          ],
        },
        {
          heading: "Qué millas cuentan como de negocio",
          blocks: [
            {
              type: "p",
              text:
                "Solo cuentan las millas manejadas para tu negocio. Los viajes personales y el trayecto habitual de casa al trabajo no. El trabajo gig tiene zonas grises, como las millas entre el final de un servicio y el inicio del siguiente, así que registra cada viaje con su propósito y pregunta a un profesional de impuestos cómo tratar los que te generen dudas. Un registro que muestra cada viaje por separado le permite decidir viaje por viaje en lugar de adivinar desde un total.",
            },
          ],
        },
        {
          heading: "¿Y en 2027?",
          blocks: [
            {
              type: "p",
              text:
                "El IRS suele anunciar las tarifas del año siguiente a finales de diciembre. Actualizaremos esta guía en cuanto se publique la tarifa de 2027. Mientras tanto, usa 76 centavos para las millas de negocio manejadas del 1 de julio al 31 de diciembre de 2026.",
            },
          ],
        },
      ],
      ctaTitle: "Deja que tu teléfono lleve el registro con fechas",
      ctaBody:
        "ControlMiles registra cada viaje con su fecha, su ruta y la app gig a la que corresponde, y guarda una foto del odómetro como prueba. Separar tus millas al 1 de julio es solo un filtro por fecha. Gratis durante 15 días en Android.",
      ctaButton: "Descarga ControlMiles en Google Play",
      sourcesHeading: "Fuentes",
      sources: [
        { label: "IRS: Standard mileage rates (en inglés)", href: IRS_RATES },
        { label: "Comunicado del IRS IR-2025-128, tarifas 2026 (en inglés)", href: IRS_2026_RELEASE },
        { label: "Internal Revenue Bulletin 2026-29, Announcement 2026-11 (en inglés)", href: IRS_ANN_2026_11 },
        { label: "IRS: Schedule C (Form 1040) (en inglés)", href: IRS_SCHEDULE_C },
      ],
      disclaimer:
        "Esta guía es información general, no asesoría fiscal. Las reglas dependen de tu situación; consulta a un profesional de impuestos antes de declarar.",
      relatedHeading: "Sigue leyendo",
    },
    "mileage-log-for-taxes": {
      title: "Cómo llevar un registro de millas para impuestos: guía para conductores gig",
      metaTitle: "Cómo llevar un registro de millas para impuestos | ControlMiles",
      metaDescription:
        "Qué espera el IRS de un registro de millas, los cuatro datos que necesita cada viaje, los errores que les cuestan la deducción a los conductores gig y una lista para todo el año.",
      lede:
        "Tu deducción por millaje vale lo que vale el registro que la respalda. Si el IRS te lo pide, tienes que mostrar cada viaje de negocio, no un cálculo aproximado. Esta guía explica qué debe incluir un registro de millas, cuándo anotarlo y los errores que más les cuestan a los conductores.",
      updatedLabel: "Actualizado el 19 de diciembre de 2026",
      sections: [
        {
          heading: "Qué espera el IRS de un registro de millas",
          blocks: [
            {
              type: "p",
              text:
                "La Publicación 463 del IRS pide registros adecuados que prueben el uso del carro para el negocio. Para cada viaje de negocio, guarda:",
            },
            {
              type: "ul",
              items: [
                "La fecha del viaje.",
                "A dónde fuiste (el destino o la ruta).",
                "El propósito de negocio (para un conductor gig, a qué app o servicio correspondía el viaje).",
                "Las millas de ese viaje.",
              ],
            },
            {
              type: "p",
              text:
                "También necesitas el total de millas que manejaste el carro en el año, de negocio y personales, porque la deducción depende de la parte de negocio. La prueba más sencilla del total es una lectura del odómetro al inicio y al final del año.",
            },
          ],
        },
        {
          heading: "Anótalo en el momento, no cuando toque declarar",
          blocks: [
            {
              type: "p",
              text:
                "El IRS da más peso a los registros hechos en el momento del viaje o poco después. Un registro reconstruido en marzo de memoria o con estados de cuenta es mucho más fácil de cuestionar que uno llevado mientras manejas. En 2026 importa todavía más: la tarifa de negocio cambió el 1 de julio, así que cada viaje necesita su fecha real para caer en la mitad correcta del año.",
            },
          ],
        },
        {
          heading: "Papel, hoja de cálculo o app",
          blocks: [
            {
              type: "table",
              head: ["Método", "A favor", "Cuidado con"],
              rows: [
                ["Libreta de papel", "Gratis, nada que instalar", "Fácil de olvidar, difícil de sumar, sin prueba de la ruta"],
                ["Hoja de cálculo", "Fácil de sumar y compartir", "Suele llenarse después, y eso la debilita"],
                ["App con GPS", "Registra cada viaje en el momento, con fecha y ruta", "Revisa qué prueba guarda y que puedas exportarla"],
              ],
            },
          ],
        },
        {
          heading: "Lo propio del conductor gig",
          blocks: [
            {
              type: "ul",
              items: [
                "¿Trabajas con varias apps a la vez? Anota a qué app correspondía cada viaje. Así tu registro cuadra con el resumen de ganancias de cada app.",
                "Marca los viajes personales como personales. Mezclarlos infla la parte de negocio y es lo primero que revisa un auditor.",
                "Guarda los peajes y el estacionamiento de negocio con su viaje: se deducen además de la tarifa estándar.",
                "Pregunta a un profesional de impuestos cómo tratar las millas entre servicios y el trayecto hasta tu primer servicio del día, y regístralas aparte para que pueda decidir.",
              ],
            },
          ],
        },
        {
          heading: "Errores que cuestan la deducción",
          blocks: [
            {
              type: "ul",
              items: [
                "Números redondos como 1,000 millas al mes: se leen como estimaciones.",
                "Sin lecturas del odómetro, el total anual no se puede comprobar.",
                "Un total anual sin el detalle viaje por viaje.",
                "Usar una sola tarifa para todo 2026 en lugar de separar al 1 de julio.",
                "Tirar el registro demasiado pronto. Guárdalo al menos tres años después de declarar, o más si tu profesional de impuestos lo recomienda.",
              ],
            },
          ],
        },
        {
          heading: "Una lista sencilla para todo el año",
          blocks: [
            {
              type: "ul",
              items: [
                "1 de enero: toma una foto del odómetro.",
                "Cada turno: que cada viaje quede registrado con fecha, ruta, propósito y millas.",
                "Cada mes: revisa que los viajes personales estén marcados y los peajes adjuntos.",
                "31 de diciembre: vuelve a fotografiar el odómetro.",
                "Al declarar: suma las millas de negocio por periodo de tarifa y entrega el reporte a quien prepare tu declaración.",
              ],
            },
          ],
        },
      ],
      ctaTitle: "Un registro de millas que se comprueba solo",
      ctaBody:
        "ControlMiles detecta los viajes por sí sola, etiqueta cada uno con la app gig a la que corresponde, lee la foto del odómetro automáticamente y arma un reporte que cualquiera puede verificar. Gratis durante 15 días en Android.",
      ctaButton: "Descarga ControlMiles en Google Play",
      sourcesHeading: "Fuentes",
      sources: [
        { label: "IRS Publicación 463: gastos de viaje, regalos y automóvil (en inglés)", href: IRS_PUB_463 },
        { label: "IRS: Standard mileage rates (en inglés)", href: IRS_RATES },
        { label: "IRS: Schedule C (Form 1040) (en inglés)", href: IRS_SCHEDULE_C },
      ],
      disclaimer:
        "Esta guía es información general, no asesoría fiscal. Las reglas dependen de tu situación; consulta a un profesional de impuestos antes de declarar.",
      relatedHeading: "Sigue leyendo",
    },
  },
};

export function getGuide(locale: string, slug: string): Guide | null {
  const byLocale = GUIDES[locale === "es" ? "es" : "en"];
  return (GUIDE_SLUGS as readonly string[]).includes(slug) ? byLocale[slug as GuideSlug] : null;
}
