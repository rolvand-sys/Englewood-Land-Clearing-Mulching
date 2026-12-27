import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'elc-v1',
  updatedAt: '2026-12-27T14:50:00.000Z',
  theme: {
    primaryColor: '#2B7A1B',
    primaryDarkColor: '#1A4F11',
    accentColor: '#F2C15A',
    lightGreenColor: '#6AD142',
    darkSurfaceColor: '#132412',
    darkCardColor: '#1A3118',
  },
  business: {
    businessName: 'Englewood Land Clearing',
    shortName: 'Englewood Land Clearing',
    brandMonogram: 'ELC',
    ownerName: 'Rex Reid',
    assistantName: 'Alicia',
    primaryKeyword: {
      en: 'Forestry Mulching, Stump Grinding & Land Clearing',
      es: 'Triturado Forestal, Destoconado y Limpieza de Terrenos',
    },
    cityState: 'Englewood, FL',
    serviceArea:
      'Charlotte, Sarasota & Lee Counties — Englewood, Rotonda West, North Port, Port Charlotte, Venice, Punta Gorda, Grove City, Placida, Boca Grande, Gulf Cove, El Jobean, Nokomis, Sarasota & Arcadia',
    serviceCities: [
      'Englewood, FL',
      'Rotonda West, FL',
      'North Port, FL',
      'Port Charlotte, FL',
      'Venice, FL',
      'Punta Gorda, FL',
    ],
    phone: '(941) 323-7339',
    phoneHref: 'tel:+19413237339',
    email: 'rexreid1111@yahoo.com',
    operatingHours: {
      en: 'Mon – Sat 7:00 AM – 6:00 PM · Licensed & Insured · Free Estimates',
      es: 'Lun – Sáb 7:00 AM – 6:00 PM · Con Licencia y Seguro · Cotizaciones Gratis',
    },
    googleRating: 4.9,
    googleReviewCount: 35,
    googleRatingLabel: {
      en: '4.9★ Rated (35+ Reviews) · A+ BBB Accredited · Proof of Insurance Included',
      es: '4.9★ Calificación (35+ Reseñas) · Acreditación A+ BBB · Licencia y Seguro',
    },
    logoUrl: '/assets/elc/logo.jpg',
    heroImageUrl: '/assets/elc/hero.jpg',
    assistantAvatarUrl: '/assets/elc/alicia-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 1100,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Standard residential lot, fence line or stump & brush clearing',
        subtitleEs: 'Lote residencial estándar, linderos o desbroce y tocones',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Double residential lot clearing, forestry mulching or fire buffer',
        subtitleEs: 'Doble lote residencial, triturado forestal o franja cortafuegos',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full 1-acre forestry mulching, bush hogging & Brazilian pepper removal',
        subtitleEs: 'Triturado forestal completo, chapoleo y eliminación de pimentero',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Estate parcel, canal-front tract, pasture or wildfire perimeter prep',
        subtitleEs: 'Parcela amplia, lote frente al canal, potrero o perímetro cortafuegos',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: 'Multi-acre discount · Acreage, ranches, HOAs & commercial tracts',
        subtitleEs: 'Descuento multi-acre · Fincas, ranchos, asociaciones y lotes comerciales',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush, Grass & Bush Hogging',
        labelEs: 'Maleza Ligera, Pasto y Chapoleo',
        descriptionEn: 'Overgrown pastures, tall weeds, small palmettos & tractor rotary mowing',
        descriptionEs: 'Potreros altos, maleza ligera, palma baja y chapoleo con tractor',
        fixedRates: {
          '0.25': [1100, 1350],
          '0.50': [1350, 1750],
          '1.00': [1800, 2300],
          '2.00': [3200, 4100],
        },
        perAcreRange: [1550, 1950],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Saw Palmetto, Brazilian Pepper & Underbrush',
        labelEs: 'Palma Sierra, Pimentero Brasileño y Matorral',
        descriptionEn: 'Typical Southwest Florida flatwoods, invasive pepper trees, vines & saplings',
        descriptionEs: 'Vegetación típica del suroeste de Florida, pimentero invasor y enredaderas',
        fixedRates: {
          '0.25': [1250, 1600],
          '0.50': [1600, 2100],
          '1.00': [2250, 2950],
          '2.00': [4100, 5200],
        },
        perAcreRange: [1950, 2500],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Timber, Large Stumps & Dense Overgrowth',
        labelEs: 'Arboleda Densa, Tocones Grandes y Maleza Pesada',
        descriptionEn: '30-ft invasive canopy, deep root systems, driveway-lifting stumps & storm blowdowns',
        descriptionEs: 'Arboleda invasora de hasta 30 pies, raíces profundas, tocones grandes y tormentas',
        fixedRates: {
          '0.25': [1450, 1900],
          '0.50': [1950, 2550],
          '1.00': [2850, 3650],
          '2.00': [5250, 6750],
        },
        perAcreRange: [2550, 3300],
      },
    ],
    addons: [
      {
        id: 'stump-grinding',
        icon: 'disc',
        price: 550,
        labelEn: 'Deep Commercial Stump Grinding',
        labelEs: 'Destoconado Comercial Profundo',
        descriptionEn: 'Grinds stumps & surface roots deep enough to replant a 30-gallon sapling',
        descriptionEs: 'Tritura cepas y raíces a profundidad suficiente para replantar un árbol joven',
      },
      {
        id: 'bush-hogging',
        icon: 'shovel',
        price: 500,
        labelEn: 'Tractor Bush Hogging & Rough Mowing',
        labelEs: 'Chapoleo con Tractor John Deere',
        descriptionEn: 'John Deere rotary bush hog finish mowing across open lots & pastures',
        descriptionEs: 'Corte rotativo con tractor John Deere para lotes abiertos y potreros',
      },
      {
        id: 'fire-buffer',
        icon: 'wrench',
        price: 650,
        labelEn: '30-Ft Defensible Wildfire Buffer',
        labelEs: 'Franja Cortafuegos de 30 Pies',
        descriptionEn: 'Perimeter ladder-fuel & palmetto reduction to protect structures from wildfire',
        descriptionEs: 'Reducción perimetral de combustible vegetal para proteger tu propiedad',
      },
      {
        id: 'debris-hauling',
        icon: 'truck',
        price: 600,
        labelEn: '25-Yard Dump Truck Debris Hauling',
        labelEs: 'Acarreo en Camión de 25 Yardas',
        descriptionEn: 'Oversized 25-yd dump truck & 16-ft trailer haul-off of bulky vegetative waste',
        descriptionEs: 'Retiro completo de desechos vegetales en camión de 25 yardas y remolque',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Nothing But Land Clearing Inc. · Englewood & SW Florida',
        es: 'Nothing But Land Clearing Inc. · Englewood y Suroeste de Florida',
      },
      licensedLabel: {
        en: 'A+ BBB · Licensed & Insured · Englewood, FL',
        es: 'A+ BBB · Con Licencia y Seguro · Englewood, FL',
      },
      spanishBadge: {
        en: 'Charlotte, Sarasota & Lee Counties',
        es: 'Condados Charlotte, Sarasota y Lee',
      },
      subheadline: {
        en: 'Family-operated forestry mulching with our Kubota SVL 97-2 & Fecon head, commercial stump grinding, brush & Brazilian pepper clearing, John Deere bush hogging, wildfire buffers, and 25-yard debris hauling across Englewood, Rotonda West, North Port, Port Charlotte, Venice & Punta Gorda. Proof of insurance emailed within one day.',
        es: 'Triturado forestal familiar con Kubota SVL 97-2 y cabezal Fecon, destoconado comercial profundo, limpieza de palma sierra y pimentero brasileño, chapoleo con tractor John Deere, franjas cortafuegos y acarreo en camión de 25 yardas en Englewood, Rotonda West, North Port, Port Charlotte, Venice y Punta Gorda.',
      },
      ctaEstimate: {
        en: 'Calculate Lot Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call (941) 323-7339',
        es: 'Llamar (941) 323-7339',
      },
      serviceAreaPrefix: {
        en: 'Serving Charlotte, Sarasota & Lee Counties',
        es: 'Sirviendo Condados Charlotte, Sarasota y Lee',
      },
      formTitle: {
        en: 'Request Your Free On-Site Estimate',
        es: 'Solicita Tu Cotización Gratis en Sitio',
      },
      formSubtitle: {
        en: 'Send Rex Reid and the Englewood Land Clearing crew your parcel details — or call (941) 323-7339!',
        es: 'Envía los detalles de tu terreno a Rex Reid y al equipo de Englewood Land Clearing — ¡o llama al (941) 323-7339!',
      },
    },
    estimator: {
      kicker: {
        en: 'Fast Ballpark Pricing · Proof of Insurance Within 1 Day',
        es: 'Presupuestos Claros · Prueba de Seguro en 1 Día',
      },
      title: {
        en: 'Englewood Land Clearing Lot Estimator',
        es: 'Calculadora de Limpieza y Triturado',
      },
      subtitle: {
        en: 'Estimate forestry mulching, stump grinding, bush hogging, defensible fire buffers, or 25-yard debris haul-off across Englewood, North Port, Rotonda West, Port Charlotte & Venice.',
        es: 'Calcula tu proyecto de triturado forestal, destoconado, chapoleo, franja cortafuegos o acarreo en camión de 25 yardas en Englewood, North Port, Rotonda West, Port Charlotte y Venice.',
      },
      bulkDiscountBadge: {
        en: 'Multi-Acre Discount (5+ Acres)',
        es: 'Descuento Multi-Acre (5+ Acres)',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures only. Palmetto/Brazilian pepper density, stump diameters, fire-buffer width, and haul-off volume are confirmed during Rex’s free on-site walkthrough.',
        es: 'Cifras preliminares de referencia. La densidad vegetal, tamaño de tocones, ancho de franja cortafuegos y volumen de acarreo se confirman durante la visita gratuita de Rex.',
      },
      lockFormTitle: {
        en: 'Lock In Your Free Site Evaluation',
        es: 'Solicita Tu Evaluación Gratuita',
      },
      lockFormSubtitle: {
        en: 'Send this ballpark range straight to Rex Reid and the Englewood Land Clearing team to schedule your walkthrough.',
        es: 'Envía este rango preliminar directamente a Rex Reid y al equipo de Englewood Land Clearing para agendar tu visita.',
      },
    },
    calendar: {
      kicker: {
        en: 'Mon – Sat 7 AM – 6 PM · Southwest Florida',
        es: 'Lun – Sáb 7 AM – 6 PM · Suroeste de Florida',
      },
      title: {
        en: 'Schedule Your Free Property Walkthrough',
        es: 'Agenda Tu Inspección Gratuita',
      },
      subtitle: {
        en: 'Pick a time for Rex Reid to walk your lot, bring proof of insurance, review forestry mulching or stump grinding goals, and provide an honest written quote.',
        es: 'Elige un horario para que Rex Reid recorra tu terreno, lleve su prueba de seguro, revise tus necesidades de triturado o destoconado y te entregue un presupuesto claro.',
      },
    },
    services: {
      kicker: {
        en: '6 Specialized Services · Commercial Equipment, Family Values',
        es: '6 Especialidades · Maquinaria Comercial y Trato Familiar',
      },
      title: {
        en: 'Forestry Mulching, Stump Grinding & Lot Clearing',
        es: 'Triturado Forestal, Destoconado y Limpieza de Lotes',
      },
      subtitle: {
        en: 'Powered by our SVL 97-2 Kubota with Fecon mulcher, John Deere tractor bush hog, Bobcat & Cat skid steers, commercial stump grinders, and 25-cubic-yard dump truck.',
        es: 'Equipados con Kubota SVL 97-2 con trituradora Fecon, tractor John Deere con chapoleadora, minicargadores Bobcat y Cat, destoconadoras comerciales y camión de volteo de 25 yardas.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: '9 Project Highlights · Englewood & Southwest Florida',
        es: '9 Proyectos en Fotos · Englewood y Suroeste de Florida',
      },
      title: {
        en: 'See Englewood Land Clearing in Action',
        es: 'Nuestra Maquinaria y Trabajos en Acción',
      },
      subtitle: {
        en: 'Nine project highlights featuring our Kubota SVL 97-2 Fecon forestry mulcher, deep stump grinding, John Deere bush hogging, 30-ft fire buffers, Brazilian pepper clearing, and 25-yard dump hauling.',
        es: 'Nueve fotografías de nuestro triturado forestal Fecon, destoconado profundo, chapoleo con tractor John Deere, franjas cortafuegos, limpieza de pimentero y acarreo de 25 yardas.',
      },
    },
    reviews: {
      kicker: {
        en: '4.9★ Rated (35+ Reviews) · A+ BBB Accredited',
        es: '4.9★ (35+ Reseñas) · Acreditación A+ BBB',
      },
      title: {
        en: 'What Southwest Florida Property Owners Say',
        es: 'Lo Que Dicen Nuestros Clientes en el Suroeste de Florida',
      },
      subtitle: {
        en: 'Verified homeowners, arborists, and landowners across Englewood, North Port, Venice, Port Charlotte, and Arcadia praise Rex Reid for honest pricing, punctuality, and spotless cleanups.',
        es: 'Propietarios y arboristas en Englewood, North Port, Venice, Port Charlotte y Arcadia destacan a Rex Reid por su honestidad, puntualidad, precios justos y limpieza impecable.',
      },
      leaveReviewNote: {
        en: 'Worked with Rex Reid & Englewood Land Clearing? Read or leave a review on Google and follow our latest jobs on Facebook.',
        es: '¿Trabajaste con Rex Reid y Englewood Land Clearing? Lee o déjanos una reseña en Google y síguenos en Facebook.',
      },
    },
    faq: {
      kicker: {
        en: 'Frequently Asked Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Forestry Mulching, Stump Grinding & Englewood Area FAQ',
        es: 'Preguntas Sobre Triturado, Destoconado y Cobertura',
      },
      subtitle: {
        en: 'Straightforward answers on Nothing But Land Clearing Inc., service cities from Sarasota to Arcadia, Brazilian pepper & palmetto mulching, deep stump grinding, insurance verification, and free quotes.',
        es: 'Respuestas claras sobre Nothing But Land Clearing Inc., cobertura de Sarasota a Arcadia, triturado de pimentero y palma sierra, destoconado profundo, seguro y cotizaciones gratis.',
      },
    },
    footer: {
      tagline: {
        en: 'Englewood Land Clearing (Nothing But Land Clearing Inc.) — Family-owned forestry mulching, commercial stump grinding, brush clearing, bush hogging, fire buffers & 25-yd debris hauling based at 1157 South Lane, Englewood, FL 34224.',
        es: 'Englewood Land Clearing (Nothing But Land Clearing Inc.) — Empresa familiar especializada en triturado forestal, destoconado comercial, limpieza de maleza, chapoleo, franjas cortafuegos y acarreo en 1157 South Lane, Englewood, FL 34224.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Alicia with Englewood Land Clearing in Englewood, FL. Ask me about Fecon forestry mulching, stump grinding, bush hogging, ballpark pricing, or booking a free walkthrough with Rex Reid!",
      welcomeEs:
        '¡Hola! Soy Alicia de Englewood Land Clearing en Englewood, FL. Pregúntame sobre triturado forestal Fecon, destoconado, chapoleo, precios aproximados o agenda una visita gratis con Rex Reid.',
      extraInstructions:
        'You are Alicia, the friendly bilingual virtual assistant for Englewood Land Clearing (Nothing But Land Clearing Inc.) based at 1157 South Lane, Englewood, FL 34224. Owner / Lead Operator: Rex Reid (12+ years dedicated land-clearing experience, trained alongside brother Mike Reid with 30 years in tree care). A+ BBB Accredited, Licensed & Insured (proof of insurance emailed within 1 day). Phone: (941) 323-7339. Email: rexreid1111@yahoo.com. Hours: Mon–Sat 7:00 AM – 6:00 PM. Google Business: https://share.google/Rc0dXXJ09cJoKw6Ui. Facebook: https://www.facebook.com/englewoodtree. Service Area: Charlotte, Sarasota & Lee Counties — Englewood, Rotonda West, North Port, Port Charlotte, Venice, Punta Gorda, Grove City, Placida, Boca Grande, Gulf Cove, El Jobean, Nokomis, Sarasota & Arcadia. Equipment: Kubota SVL 97-2 track loader with Fecon forestry mulcher (mulches up to 30-ft Brazilian pepper trees), commercial Bandit stump grinders (grinds stumps and roots deep enough to replant a 30-gallon sapling), John Deere tractor with rotary bush hog, Bobcat & Cat skid steers, 16-ft vegetation trailer, 25-cubic-yard oversized debris dump truck. Services: Forestry Mulching & Brazilian Pepper Clearing, Commercial Stump Grinding, Lot & Brush Clearing, Tractor Bush Hogging, 30-Ft Defensible Wildfire Buffers, Storm Cleanup & 25-Yd Dump Hauling. Estimator ballpark figures: Minimum mobilization $1,100; 1/4 acre ~$1,100–$1,900, 1/2 acre ~$1,350–$2,550, 1 acre ~$1,800–$3,650, 2 acres ~$3,200–$6,750, 5+ acres get a 12% bulk discount ($1,550–$3,300/acre before discount). IMPORTANT CHAT FORMAT: Keep every bubble short (1–2 brief sentences) and split your response into 2–3 separate short bubbles using `|||` instead of one long block.',
    },
  },
  services: [
    {
      id: 'forestry-mulching',
      number: '01',
      icon: 'trees',
      titleEn: 'Forestry Mulching (SVL 97-2 & Fecon)',
      titleEs: 'Triturado Forestal (SVL 97-2 y Fecon)',
      summaryEn:
        'Our Kubota SVL 97-2 track loader with a high-flow Fecon mulcher turns thick saw palmetto, scrub brush, vines, and up to 30-ft Brazilian pepper trees into fine organic mulch in a single pass.',
      summaryEs:
        'Nuestra Kubota SVL 97-2 con cabezal Fecon de alto flujo convierte palma sierra densa, matorral y pimentero brasileño de hasta 30 pies en mantillo orgánico en una sola pasada.',
      highlightsEn: [
        'Preserves healthy live oaks, pines & ornamental trees',
        'Shreds invasive Brazilian pepper trees up to 30 ft tall',
        'Zero burn piles, zero topsoil stripping & instant erosion cover',
      ],
      highlightsEs: [
        'Conserva robles vivos, pinos y árboles deseados intactos',
        'Tritura pimentero brasileño invasor de hasta 30 pies',
        'Sin quemas, sin dañar la capa superficial y frena la erosión',
      ],
    },
    {
      id: 'stump-grinding',
      number: '02',
      icon: 'wrench',
      titleEn: 'Commercial Stump Grinding & Root Removal',
      titleEs: 'Destoconado Comercial y Raíces',
      summaryEn:
        'Fast, deep commercial stump grinding that removes stubborn tree stumps and driveway-lifting surface roots cleanly—deep enough to plant a new 30-gallon sapling right in place.',
      summaryEs:
        'Destoconado comercial rápido y profundo que elimina cepas grandes y raíces que levantan entradas o patios, dejando profundidad suficiente para plantar un nuevo árbol.',
      highlightsEn: [
        'Handles oversized oaks, palms & driveway-lifting roots',
        'Grinds below grade ready for sod, concrete or replanting',
        'Safe around structures, seawalls, fences & landscaping',
      ],
      highlightsEs: [
        'Elimina cepas grandes de roble, palma y raíces superficiales',
        'Tritura bajo nivel listo para césped, concreto o replantar',
        'Trabajo seguro cerca de casas, cercas, muros y jardines',
      ],
    },
    {
      id: 'lot-brush-clearing',
      number: '03',
      icon: 'layers',
      titleEn: 'Lot, Fence-Line & Overgrowth Clearing',
      titleEs: 'Limpieza de Lotes, Cercas y Maleza',
      summaryEn:
        'Complete residential lot clearing, perimeter fence corridors, canal-front sightline opening, and backyard reclamation across Englewood, Rotonda West, North Port, and Port Charlotte.',
      summaryEs:
        'Limpieza integral de lotes residenciales, corredores rectos para cercas, apertura de vistas frente al canal y recuperación de patios en Englewood, Rotonda West, North Port y Port Charlotte.',
      highlightsEn: [
        'Bobcat & Cat skid steers for tight residential access',
        'Clear fence corridors ready for vinyl, wood or chain-link',
        'Selective clearing tailored to homeowner walkthrough notes',
      ],
      highlightsEs: [
        'Minicargadores Bobcat y Cat ideales para accesos residenciales',
        'Linderos despejados listos para instalar cerca nueva',
        'Limpieza selectiva siguiendo tus indicaciones en sitio',
      ],
    },
    {
      id: 'bush-hogging',
      number: '04',
      icon: 'wheat',
      titleEn: 'Tractor Bush Hogging & Acreage Mowing',
      titleEs: 'Chapoleo con Tractor John Deere',
      summaryEn:
        'Heavy-duty John Deere tractor and rotary bush hog mower built for overgrown pastures, vacant lots, HOA buffers, and multi-acre tracts across Charlotte and Sarasota Counties.',
      summaryEs:
        'Tractor John Deere con chapoleadora rotativa de uso pesado para potreros altos, lotes baldíos, áreas comunes y fincas en los condados de Charlotte y Sarasota.',
      highlightsEn: [
        'Knocks down tall grass, weeds & woody stems fast',
        'Keeps vacant build lots compliant with city/HOA codes',
        'Ideal recurring maintenance for estates & rural parcels',
      ],
      highlightsEs: [
        'Corta pasto alto, maleza y brotes leñosos con rapidez',
        'Mantiene lotes baldíos cumpliendo códigos municipales/HOA',
        'Ideal para mantenimiento periódico de fincas y parcelas',
      ],
    },
    {
      id: 'fire-buffers',
      number: '05',
      icon: 'shield',
      titleEn: '30-Ft Defensible Fire Buffers & Storm Cleanup',
      titleEs: 'Franjas Cortafuegos y Limpieza por Tormentas',
      summaryEn:
        'Florida Division of Forestry inspired 30-ft defensible perimeter buffers that strip volatile palmetto and ladder fuels away from homes, plus rapid hurricane & storm debris cleanup.',
      summaryEs:
        'Franjas cortafuegos defensivas de 30 pies inspiradas en normas forestales para alejar palma sierra y maleza combustible de tu vivienda, además de limpieza rápida tras tormentas.',
      highlightsEn: [
        'Eliminates wildfire ladder fuels around homes & outbuildings',
        'Rapid storm-downed limb & tree clearing after hurricanes',
        'Insured operation with proof emailed within 24 hours',
      ],
      highlightsEs: [
        'Reduce combustible vegetal alrededor de casas y galpones',
        'Despeje rápido de árboles y ramas caídas por huracanes',
        'Empresa asegurada con certificado enviado en menos de 24 h',
      ],
    },
    {
      id: 'debris-hauling',
      number: '06',
      icon: 'shovel',
      titleEn: '25-Yd Dump Truck & Vegetation Hauling',
      titleEs: 'Camión de 25 Yardas y Acarreo Vegetal',
      summaryEn:
        'Unlike small pickup operators, our 25-cubic-yard oversized dump truck and 16-ft vegetation trailer haul bulky logs, stumps, and brush off your property in fewer trips.',
      summaryEs:
        'A diferencia de operadores con camionetas pequeñas, nuestro camión de volteo de 25 yardas cúbicas y remolque de 16 pies retiran troncos, cepas y maleza en menos viajes.',
      highlightsEn: [
        'High-capacity 25-yd dump truck cuts hauling time & cost',
        '16-ft vegetation trailer for residential pile pickups',
        'Thorough final sweep leaves yards spotless & rake-ready',
      ],
      highlightsEs: [
        'Camión de 25 yardas que reduce viajes, tiempo y costo',
        'Remolque de 16 pies para retiro rápido de pilas residenciales',
        'Limpieza final minuciosa que deja tu propiedad impecable',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'elc-work-01',
      url: '/assets/elc/work-01.jpg',
      titleEn: 'Kubota SVL 97-2 & Fecon Forestry Mulching',
      titleEs: 'Kubota SVL 97-2 con Trituradora Fecon',
      locationEn: 'Englewood, FL · Wooded Lot',
      locationEs: 'Englewood, FL · Terreno Arbolado',
      captionEn:
        'High-flow Kubota SVL 97-2 with Fecon mulcher shredding thick saw palmetto and invasive underbrush beneath mature live oaks without leaving burn piles.',
      captionEs:
        'Kubota SVL 97-2 de alto flujo con cabezal Fecon triturando palma sierra y maleza invasora bajo robles maduros sin dejar pilas de quema.',
    },
    {
      id: 'elc-work-02',
      url: '/assets/elc/work-02.jpg',
      titleEn: 'Deep Commercial Stump & Root Grinding',
      titleEs: 'Destoconado Comercial y Raíces Profundas',
      locationEn: 'Englewood Isles, FL · Residential Stump Removal',
      locationEs: 'Englewood Isles, FL · Extracción de Tocones',
      captionEn:
        'Commercial stump grinder chewing down an oversized oak stump and driveway-lifting roots well below grade, ready for fresh soil and sod or replanting.',
      captionEs:
        'Destoconadora comercial triturando una cepa grande de roble y raíces superficiales por debajo del nivel del suelo, listo para tierra vegetal o césped.',
    },
    {
      id: 'elc-work-03',
      url: '/assets/elc/work-03.jpg',
      titleEn: 'John Deere Tractor Bush Hogging',
      titleEs: 'Chapoleo con Tractor John Deere',
      locationEn: 'North Port, FL · Acreage Mowing',
      locationEs: 'North Port, FL · Chapoleo de Terreno',
      captionEn:
        'Rotary bush hog mowing across a sprawling Southwest Florida parcel to knock down tall overgrowth cleanly and maintain code compliance.',
      captionEs:
        'Chapoleo rotativo con tractor John Deere en una parcela amplia del suroeste de Florida para mantener el terreno despejado y en regla.',
    },
    {
      id: 'elc-work-04',
      url: '/assets/elc/work-04.jpg',
      titleEn: '30-Ft Defensible Wildfire Buffer Clearing',
      titleEs: 'Franja Cortafuegos Defensiva de 30 Pies',
      locationEn: 'Rotonda West, FL · Perimeter Protection',
      locationEs: 'Rotonda West, FL · Protección Perimetral',
      captionEn:
        '30-foot perimeter fire buffer stripped of dense palmettos and ladder fuels along wooded acreage while preserving healthy canopy pines and oaks.',
      captionEs:
        'Franja cortafuegos de 30 pies libre de palma sierra y combustible vegetal junto a un área boscosa protegiendo pinos y robles sanos.',
    },
    {
      id: 'elc-work-05',
      url: '/assets/elc/work-05.jpg',
      titleEn: 'Brazilian Pepper & Thick Brush Mulching',
      titleEs: 'Eliminación de Pimentero Brasileño y Maleza',
      locationEn: 'Port Charlotte, FL · Lot Reclamation',
      locationEs: 'Port Charlotte, FL · Recuperación de Lote',
      captionEn:
        'Converting 30-ft invasive Brazilian pepper stands and overgrown brush into clean, walkable wood-chip ground cover in a single day.',
      captionEs:
        'Conversión de pimentero brasileño invasor y maleza densa en una superficie limpia y transitable cubierta de mantillo en un solo día.',
    },
    {
      id: 'elc-work-06',
      url: '/assets/elc/work-06.jpg',
      titleEn: 'Perimeter Fence-Line Corridor Clearing',
      titleEs: 'Despeje Recto para Lindero y Cercado',
      locationEn: 'Arcadia & Punta Gorda, FL · Ranch & Yard Fence',
      locationEs: 'Arcadia y Punta Gorda, FL · Cercado y Rancho',
      captionEn:
        'Clean boundary corridor mulched right along the property line so homeowners and fencing crews have unobstructed access.',
      captionEs:
        'Corredor limpio triturado a lo largo del lindero para facilitar la instalación y mantenimiento de cercas perimetrales.',
    },
    {
      id: 'elc-work-07',
      url: '/assets/elc/work-07.jpg',
      titleEn: 'Selective Acreage Clearing & Trails',
      titleEs: 'Desmonte Selectivo y Senderos en Finca',
      locationEn: 'Venice, FL · Park-Like Clearing',
      locationEs: 'Venice, FL · Limpieza Tipo Parque',
      captionEn:
        'Overgrown wooded lot opened into a park-like property and clean trail corridor—preserving favorite specimen trees throughout the parcel.',
      captionEs:
        'Terreno arbolado convertido en espacio limpio tipo parque con senderos despejados, protegiendo los árboles favoritos del propietario.',
    },
    {
      id: 'elc-work-08',
      url: '/assets/elc/work-08.jpg',
      titleEn: 'Canal & Waterfront Sightline Opening',
      titleEs: 'Apertura de Lote Frente al Canal',
      locationEn: 'Gulf Cove & Placida, FL · Coastal Lot',
      locationEs: 'Gulf Cove y Placida, FL · Lote Costero',
      captionEn:
        'Coastal overgrown residential tract cleared cleanly to restore canal sightlines, breeze, and usable outdoor living space.',
      captionEs:
        'Lote costero invadido por maleza despejado con precisión para recuperar vistas al canal, ventilación y espacio útil.',
    },
    {
      id: 'elc-work-09',
      url: '/assets/elc/work-09.jpg',
      titleEn: '25-Cubic-Yard Dump Truck Debris Hauling',
      titleEs: 'Acarreo en Camión de 25 Yardas Cúbicas',
      locationEn: 'Sarasota County, FL · Storm & Brush Haul-Off',
      locationEs: 'Condado de Sarasota, FL · Retiro de Escombro',
      captionEn:
        'High-capacity 25-yard dump truck and vegetation trailer loading bulky tree trunks, stumps, and storm debris for fast off-site disposal.',
      captionEs:
        'Camión de 25 yardas y remolque cargando troncos voluminosos, cepas y restos de tormenta para un retiro rápido y limpio.',
    },
  ],
  reviews: [
    {
      id: 'rev-patrick-graham',
      author: 'Patrick Graham',
      location: 'Arcadia & Port Charlotte, FL · Land Clearing & Mulching',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        "We've hired them twice now, both times have been an absolute joy to work with. Had some land cleared in Arcadia, FL as well as some work done in Port Charlotte. Not only will I hire again, I'm looking for projects they can handle for me. Prices were fair and the work ethic is beyond reproach.",
      textEs:
        'Los hemos contratado dos veces y ambas ha sido un gusto trabajar con ellos. Limpiaron terreno en Arcadia y también realizaron trabajos en Port Charlotte. Sin duda volveré a contratarlos; precios justos y una ética de trabajo intachable.',
    },
    {
      id: 'rev-andrea-d',
      author: 'Andrea D.',
      location: 'North Port, FL · Brush Clearing & Fence Line',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Rex and his helper were terrific. They cleared a very large stretch of palmettos for my fence to be installed along with other bushes and a few trees. I highly recommend them—very professional at a reasonable price.',
      textEs:
        'Rex y su ayudante fueron excelentes. Despejaron un tramo enorme de palma sierra para poder instalar mi cerca junto con otros arbustos y árboles. Muy recomendados: súper profesionales y a un precio razonable.',
    },
    {
      id: 'rev-jack-short',
      author: 'Jack Short (Climbing Green Arborist)',
      location: 'North Port, FL · Stump Grinding',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        "Rex is a consummate professional. I've hired his company twice to grind stumps—including a very large stump whose roots were lifting up a driveway. His prices are fair and his work is excellent. It's a pleasure to deal with an honest, straightforward, reliable person in this business.",
      textEs:
        'Rex es todo un profesional. Lo he contratado dos veces para destoconado, incluyendo una cepa enorme cuyas raíces estaban levantando una entrada. Sus precios son justos y su trabajo excelente. Da gusto tratar con alguien honesto, directo y confiable.',
    },
    {
      id: 'rev-bette-h',
      author: 'Bette H.',
      location: 'Englewood, FL · Tree & Stump Removal',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Great business and service. From estimate to work completion, no worries and complete satisfaction. Rare to find someone as reliable, trustworthy and hardworking as Rex, the owner is. I had six 60–70\' trees and four stumps removed. Great company, A+ in my book!',
      textEs:
        'Gran empresa y servicio. Desde el presupuesto hasta terminar, cero preocupaciones y satisfacción total. Es raro encontrar a alguien tan confiable, honrado y trabajador como Rex. Retiraron seis árboles de 60–70 pies y cuatro tocones. ¡Compañía A+!',
    },
    {
      id: 'rev-rebecca-holborn',
      author: 'Rebecca Bruno Holborn',
      location: 'Englewood Isles, Englewood, FL · Stump Grinding',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        "Wow. What a nice and honest man. I called him for a quote on our oak and a tree stump. He arrived on time, offered helpful suggestions to save us money, brought a copy of his insurance, and did the best stump grinding job I've ever seen.",
      textEs:
        'Qué hombre tan amable y honesto. Lo llamé por un presupuesto para nuestro roble y un tocón. Llegó puntual, nos dio sugerencias útiles para ahorrar dinero, trajo copia de su seguro e hizo el mejor destoconado que he visto.',
    },
    {
      id: 'rev-robert-c',
      author: 'Robert C.',
      location: 'Venice, FL · Brush Removal & Land Clearing',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Rex R., the owner, does a fine job at a fair price. He comes when he said that he will, works hard, and does a nice job with the clean up. I would recommend him to others.',
      textEs:
        'Rex R., el dueño, hace un excelente trabajo a un precio justo. Llega cuando promete, trabaja duro y deja todo muy limpio al terminar. Lo recomiendo ampliamente a los demás.',
    },
  ],
  faqs: [
    {
      id: 'faq-area',
      questionEn: 'What cities and counties do you serve around Englewood, FL?',
      questionEs: '¿Qué ciudades y condados atienden desde Englewood, FL?',
      answerEn:
        'Based at 1157 South Lane in Englewood, FL 34224, we serve Charlotte, Sarasota, and Lee Counties—including Englewood, Rotonda West, North Port, Port Charlotte, Venice, Punta Gorda, Grove City, Placida, Boca Grande, Gulf Cove, El Jobean, Nokomis, Sarasota, and Arcadia.',
      answerEs:
        'Con base en 1157 South Lane, Englewood, FL 34224, atendemos los condados de Charlotte, Sarasota y Lee: Englewood, Rotonda West, North Port, Port Charlotte, Venice, Punta Gorda, Grove City, Placida, Boca Grande, Gulf Cove, El Jobean, Nokomis, Sarasota y Arcadia.',
    },
    {
      id: 'faq-experience',
      questionEn: 'Are you licensed, insured, and BBB accredited?',
      questionEs: '¿Tienen licencia, seguro y acreditación BBB?',
      answerEn:
        'Yes—Nothing But Land Clearing Inc. (Englewood Land Clearing) holds an A+ BBB accreditation with over 12 years of hands-on land clearing experience led by Rex Reid. We email verified proof of insurance within one day and bring copies right to your walkthrough.',
      answerEs:
        'Sí. Nothing But Land Clearing Inc. (Englewood Land Clearing) cuenta con calificación A+ del BBB y más de 12 años de experiencia con Rex Reid al frente. Enviamos prueba de seguro verificada en menos de un día y la llevamos personalmente a la visita.',
    },
    {
      id: 'faq-mulching',
      questionEn: 'How does your Fecon forestry mulcher handle Brazilian pepper and saw palmetto?',
      questionEs: '¿Cómo maneja su trituradora Fecon el pimentero brasileño y la palma sierra?',
      answerEn:
        'Our Kubota SVL 97-2 track loader paired with a Fecon forestry mulching head mulches up to 30-foot invasive Brazilian pepper trees, dense saw palmetto, and thick underbrush into a clean organic blanket—without burning, soil stripping, or heavy hauling fees.',
      answerEs:
        'Nuestra Kubota SVL 97-2 con cabezal forestal Fecon tritura árboles invasores de pimentero brasileño de hasta 30 pies, palma sierra y maleza espesa convirtiéndolos en mantillo limpio sin quemas ni dañar el terreno.',
    },
    {
      id: 'faq-stumps',
      questionEn: 'How deep do you grind tree stumps and surface roots?',
      questionEs: '¿Qué tan profundo trituran los tocones y raíces superficiales?',
      answerEn:
        'Our commercial stump grinders clear stubborn oak, pine, and palm stumps plus driveway-lifting roots well below grade—deep enough for you to plant a new 30-gallon sapling, lay sod, or pour concrete.',
      answerEs:
        'Nuestras destoconadoras comerciales eliminan cepas grandes y raíces superficiales muy por debajo del nivel del suelo, suficiente para replantar un árbol de 30 galones, colocar césped o colar concreto.',
    },
    {
      id: 'faq-fire-hauling',
      questionEn: 'Do you offer 30-ft wildfire buffers, bush hogging, and debris haul-off?',
      questionEs: '¿Ofrecen franjas cortafuegos, chapoleo con tractor y acarreo de escombro?',
      answerEn:
        'Yes! We create 30-foot defensible wildfire buffers around structures, mow tall overgrowth with our John Deere rotary bush hog tractor, and haul away bulky brush using our 25-cubic-yard dump truck and 16-foot vegetation trailer.',
      answerEs:
        '¡Sí! Creamos franjas cortafuegos de 30 pies alrededor de viviendas, realizamos chapoleo con tractor John Deere y retiramos maleza voluminosa con nuestro camión de volteo de 25 yardas y remolque de 16 pies.',
    },
    {
      id: 'faq-quote',
      questionEn: 'How do I get a free on-site estimate?',
      questionEs: '¿Cómo solicito una cotización gratuita en mi propiedad?',
      answerEn:
        'Use our instant Lot Estimator above for a quick ballpark range, book a free walkthrough on our calendar, chat with Alicia right here on the page, or call Rex Reid directly at (941) 323-7339.',
      answerEs:
        'Usa la calculadora arriba para un estimado rápido, agenda una visita gratis en nuestro calendario, chatea con Alicia aquí mismo o llama directo a Rex Reid al (941) 323-7339.',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.updatedAt = new Date().toISOString();
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 1100;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[0] * lot.acres)
    : fixed[0];
  const rawBaseMax = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[1] * lot.acres)
    : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
