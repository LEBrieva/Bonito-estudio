import { Injectable, signal } from '@angular/core';

export interface Translations {
  // Header
  inicio: string;
  atracciones: string;
  actividades: string;
  informacion: string;

  // Hero
  welcomeTitle: string;
  welcomeSubtitle: string;
  exploreButton: string;
  scrollDiscover: string;

  // Attractions
  attractionsTitle: string;
  grutaLagoAzul: {
    name: string;
    description: string;
    features: string[];
  };
  aquarioNatural: {
    name: string;
    description: string;
    features: string[];
  };
  abismoAnhumas: {
    name: string;
    description: string;
    features: string[];
  };
  nascenteRioSucuri: {
    name: string;
    description: string;
    features: string[];
  };
  buracoAraras: {
    name: string;
    description: string;
    features: string[];
  };
  balnearioMunicipal: {
    name: string;
    description: string;
    features: string[];
  };

  // Activities
  activitiesTitle: string;
  duration: string;
  difficulty: string;
  bestTime: string;
  easy: string;
  intermediate: string;
  advanced: string;
  yearRound: string;
  snorkelingActivity: {
    name: string;
    description: string;
    duration: string;
    difficulty: string;
    bestTime: string;
  };
  caveDivingActivity: {
    name: string;
    description: string;
    duration: string;
    difficulty: string;
    bestTime: string;
  };
  rapelActivity: {
    name: string;
    description: string;
    duration: string;
    difficulty: string;
    bestTime: string;
  };
  hikingActivity: {
    name: string;
    description: string;
    duration: string;
    difficulty: string;
    bestTime: string;
  };
  birdWatchingActivity: {
    name: string;
    description: string;
    duration: string;
    difficulty: string;
    bestTime: string;
  };

  // Info
  infoTitle: string;
  howToGet: string;
  location: string;
  distance: string;
  airport: string;
  transport: string;
  bestSeason: string;
  drySeason: string;
  rainySeason: string;
  temperature: string;
  recommendation: string;
  estimatedCosts: string;
  accommodation: string;
  tours: string;
  food: string;
  total: string;
  importantTips: string;
  reservations: string;
  voucher: string;
  sunscreen: string;
  documents: string;
  whatToBring: string;
  clothes: string;
  shoes: string;
  protection: string;
  equipment: string;
  sustainability: string;
  visitorLimit: string;
  preservation: string;
  trash: string;
  respect: string;
  readyForAdventure: string;
  readyDescription: string;
  accreditedAgencies: string;
  accommodations: string;

  // Info Values (specific content)
  locationValue: string;
  distanceValue: string;
  airportValue: string;
  transportValue: string;
  drySeasonValue: string;
  rainySeasonValue: string;
  temperatureValue: string;
  recommendationValue: string;
  accommodationValue: string;
  toursValue: string;
  foodValue: string;
  totalValue: string;
  reservationsValue: string;
  voucherValue: string;
  sunscreenValue: string;
  documentsValue: string;
  clothesValue: string;
  shoesValue: string;
  protectionValue: string;
  equipmentValue: string;
  visitorLimitValue: string;
  preservationValue: string;
  trashValue: string;
  respectValue: string;

  // Footer
  footerDescription: string;
  followUs: string;
  usefulLinks: string;
  contact: string;
  certifications: string;
  sustainableDestination: string;
  greenCertification: string;
  responsibleTourism: string;
  footerRights: string;
  footerDeveloped: string;

  // Footer Values
  businessHours: string;
  tripAdvisorRating: string;
}

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  currentLanguage = signal<'es' | 'pr'>('pr');

  private translations: Record<'es' | 'pr', Translations> = {
    es: {
      // Header
      inicio: 'Inicio',
      atracciones: 'Atracciones',
      actividades: 'Actividades',
      informacion: 'Información',

      // Hero
      welcomeTitle: 'Bienvenido a Bonito',
      welcomeSubtitle:
        'Descubre el paraíso natural de Mato Grosso do Sul - aguas cristalinas, naturaleza preservada y aventuras inolvidables te esperan!',
      exploreButton: 'Explorar Atracciones',
      scrollDiscover: 'Desplázate para descubrir',

      // Attractions
      attractionsTitle: 'Principales Atracciones',
      grutaLagoAzul: {
        name: 'Gruta del Lago Azul',
        description:
          'Una de las más bellas cavernas inundadas del mundo, con aguas azul turquesa cristalinas y formaciones rocosas espectaculares.',
        features: ['Buceo contemplativo', 'Formaciones geológicas', 'Aguas cristalinas'],
      },
      aquarioNatural: {
        name: 'Acuario Natural',
        description:
          'Río de aguas transparentes donde puedes hacer snorkeling entre peces coloridos en su hábitat natural.',
        features: ['Snorkeling', 'Peces nativos', 'Visibilidad increíble'],
      },
      abismoAnhumas: {
        name: 'Abismo Anhumas',
        description:
          'Caverna con lago subterráneo accesible por rapel, ofreciendo una experiencia única de aventura y contemplación.',
        features: ['Rapel 72m', 'Buceo en caverna', 'Aventura extrema'],
      },
      nascenteRioSucuri: {
        name: 'Naciente del Río Sucuri',
        description:
          'Flotación en aguas cristalinas rodeada de mata ciliar preservada, con visibilidad de hasta 50 metros.',
        features: ['Flotación', 'Bosque preservado', 'Aguas termales'],
      },
      buracoAraras: {
        name: 'Hoyo de las Guacamayas',
        description:
          'Dolina gigante que alberga cientos de guacamayas rojas, proporcionando un espectáculo natural único.',
        features: ['Observación de aves', 'Sendero ecológico', 'Amanecer'],
      },
      balnearioMunicipal: {
        name: 'Balneario Municipal',
        description:
          'Área de ocio con aguas termales cristalinas, perfecta para relajación y diversión familiar.',
        features: ['Aguas termales', 'Área familiar', 'Infraestructura completa'],
      },

      // Activities
      activitiesTitle: 'Actividades Imperdibles',
      duration: 'Duración',
      difficulty: 'Dificultad',
      bestTime: 'Mejor época',
      easy: 'Fácil',
      intermediate: 'Intermedio',
      advanced: 'Avanzado',
      yearRound: 'Todo el año',
      snorkelingActivity: {
        name: 'Snorkeling y Flotación',
        description:
          'Explora el mundo subacuático de Bonito con equipos de snorkeling en ríos de aguas cristalinas. Una experiencia única para observar la vida acuática en su hábitat natural.',
        duration: '2-4 horas',
        difficulty: 'Fácil',
        bestTime: 'Todo el año',
      },
      caveDivingActivity: {
        name: 'Buceo en Cavernas',
        description:
          'Aventúrate en las profundidades de las cavernas inundadas de Bonito. Una experiencia para buceadores certificados que buscan algo verdaderamente especial.',
        duration: '4-6 horas',
        difficulty: 'Avanzado',
        bestTime: 'Mayo a Septiembre',
      },
      rapelActivity: {
        name: 'Rapel y Tirolesa',
        description:
          'Desciende en rapel por las cavernas o vuela sobre las copas de los árboles en tirolesas. Actividades de aventura para quienes buscan adrenalina en medio de la naturaleza.',
        duration: '3-5 horas',
        difficulty: 'Intermedio',
        bestTime: 'Abril a Octubre',
      },
      hikingActivity: {
        name: 'Senderos Ecológicos',
        description:
          'Camina por senderos en medio del bosque preservado, observando la flora y fauna locales. Perfecto para apreciar la biodiversidad del Cerrado y Pantanal.',
        duration: '2-3 horas',
        difficulty: 'Fácil',
        bestTime: 'Mayo a Septiembre',
      },
      birdWatchingActivity: {
        name: 'Observación de Aves',
        description:
          'Bonito es un paraíso para observadores de aves, con más de 200 especies catalogadas. Incluye guacamayas rojas, tucanes y muchas otras aves exóticas.',
        duration: '2-4 horas',
        difficulty: 'Fácil',
        bestTime: 'Mayo a Agosto',
      },

      // Info
      infoTitle: 'Información Práctica',
      howToGet: 'Cómo Llegar',
      location: 'Ubicación',
      distance: 'Distancia desde Campo Grande',
      airport: 'Aeropuerto más cercano',
      transport: 'Transporte',
      bestSeason: 'Mejor Época',
      drySeason: 'Seca (May-Sep)',
      rainySeason: 'Lluvia (Oct-Abr)',
      temperature: 'Temperatura',
      recommendation: 'Recomendación',
      estimatedCosts: 'Costos Estimados',
      accommodation: 'Hospedaje',
      tours: 'Paseos',
      food: 'Alimentación',
      total: 'Total (3 días)',
      importantTips: 'Consejos Importantes',
      reservations: 'Reservas',
      voucher: 'Voucher',
      sunscreen: 'Protector solar',
      documents: 'Documentos',
      whatToBring: 'Qué Llevar',
      clothes: 'Ropa',
      shoes: 'Calzado',
      protection: 'Protección',
      equipment: 'Equipamiento',
      sustainability: 'Sustentabilidad',
      visitorLimit: 'Límite de visitantes',
      preservation: 'Preservación',
      trash: 'Basura',
      respect: 'Respeto',
      readyForAdventure: '¿Listo para tu aventura?',
      readyDescription: '¡Contacta con las agencias locales para planificar tu viaje perfecto!',
      accreditedAgencies: 'Agencias Acreditadas',
      accommodations: 'Hospedajes',

      // Info Values (specific content)
      locationValue: 'Bonito, Mato Grosso do Sul',
      distanceValue: '300 km (4h en coche)',
      airportValue: 'Campo Grande (CGR)',
      transportValue: 'Coche propio, transfer o autobús',
      drySeasonValue: 'Aguas más cristalinas',
      rainySeasonValue: 'Naturaleza más exuberante',
      temperatureValue: '20°C a 35°C',
      recommendationValue: 'Mayo a septiembre',
      accommodationValue: 'R$ 150-500/día',
      toursValue: 'R$ 80-400 por actividad',
      foodValue: 'R$ 50-150/día',
      totalValue: 'R$ 800-2500 por persona',
      reservationsValue: 'Agenda con anticipación',
      voucherValue: 'Necesario para todos los paseos',
      sunscreenValue: 'Biodegradable obligatorio',
      documentsValue: 'DNI o licencia con foto',
      clothesValue: 'Ligeras, de baño y protección',
      shoesValue: 'Zapatillas y sandalias acuáticas',
      protectionValue: 'Sombrero, lentes, repelente',
      equipmentValue: 'Cámara a prueba de agua',
      visitorLimitValue: 'Controlado por día',
      preservationValue: 'No toques la fauna/flora',
      trashValue: 'Lleva todo de vuelta',
      respectValue: 'Sigue las orientaciones de los guías',

      // Footer
      footerDescription:
        'Descubre la magia del ecoturismo en el corazón de Brasil. Bonito ofrece experiencias únicas en uno de los destinos más preservados del mundo.',
      followUs: 'Síguenos',
      usefulLinks: 'Enlaces Útiles',
      contact: 'Contacto',
      certifications: 'Certificaciones',
      sustainableDestination: 'Destino Sustentable',
      greenCertification: 'Certificación Verde',
      responsibleTourism: 'Turismo Responsable',
      footerRights: '© 2025 Bonito Brasil - Todos los derechos reservados.',
      footerDeveloped: 'Desarrollado para preservar y promover el ecoturismo sustentable.',

      // Footer Values
      businessHours: 'Lun-Dom: 8h a 18h',
      tripAdvisorRating: '5 estrellas TripAdvisor',
    },
    pr: {
      // Header
      inicio: 'Início',
      atracciones: 'Atrações',
      actividades: 'Atividades',
      informacion: 'Informações',

      // Hero
      welcomeTitle: 'Bem-vindo a Bonito',
      welcomeSubtitle:
        'Descubra o paraíso natural do Mato Grosso do Sul - águas cristalinas, natureza preservada e aventuras inesquecíveis te esperam!',
      exploreButton: 'Explorar Atrações',
      scrollDiscover: 'Role para descobrir',

      // Attractions
      attractionsTitle: 'Principais Atrações',
      grutaLagoAzul: {
        name: 'Gruta do Lago Azul',
        description:
          'Uma das mais belas cavernas inundadas do mundo, com águas azul-turquesa cristalinas e formações rochosas espetaculares.',
        features: ['Mergulho contemplativo', 'Formações geológicas', 'Águas cristalinas'],
      },
      aquarioNatural: {
        name: 'Aquário Natural',
        description:
          'Rio de águas transparentes onde você pode fazer snorkeling entre peixes coloridos em seu habitat natural.',
        features: ['Snorkeling', 'Peixes nativos', 'Visibilidade incrível'],
      },
      abismoAnhumas: {
        name: 'Abismo Anhumas',
        description:
          'Caverna com lago subterrâneo acessível por rapel, oferecendo uma experiência única de aventura e contemplação.',
        features: ['Rapel 72m', 'Mergulho em caverna', 'Aventura extrema'],
      },
      nascenteRioSucuri: {
        name: 'Nascente do Rio Sucuri',
        description:
          'Flutuação em águas cristalinas cercada por mata ciliar preservada, com visibilidade de até 50 metros.',
        features: ['Flutuação', 'Mata preservada', 'Águas termais'],
      },
      buracoAraras: {
        name: 'Buraco das Araras',
        description:
          'Dolina gigante que abriga centenas de araras vermelhas, proporcionando um espetáculo natural único.',
        features: ['Observação de aves', 'Trilha ecológica', 'Nascente do sol'],
      },
      balnearioMunicipal: {
        name: 'Balneário Municipal',
        description:
          'Área de lazer com águas termais cristalinas, perfeita para relaxamento e diversão em família.',
        features: ['Águas termais', 'Área familiar', 'Infraestrutura completa'],
      },

      // Activities
      activitiesTitle: 'Atividades Imperdíveis',
      duration: 'Duração',
      difficulty: 'Dificuldade',
      bestTime: 'Melhor época',
      easy: 'Fácil',
      intermediate: 'Intermediário',
      advanced: 'Avançado',
      yearRound: 'Ano todo',
      snorkelingActivity: {
        name: 'Snorkeling e Flutuação',
        description:
          'Explore o mundo subaquático de Bonito com equipamentos de snorkeling em rios de águas cristalinas. Uma experiência única para observar a vida aquática em seu habitat natural.',
        duration: '2-4 horas',
        difficulty: 'Fácil',
        bestTime: 'Ano todo',
      },
      caveDivingActivity: {
        name: 'Mergulho em Cavernas',
        description:
          'Aventure-se nas profundezas das cavernas inundadas de Bonito. Uma experiência para mergulhadores certificados que buscam algo verdadeiramente especial.',
        duration: '4-6 horas',
        difficulty: 'Avançado',
        bestTime: 'Maio a Setembro',
      },
      rapelActivity: {
        name: 'Rapel e Tirolesa',
        description:
          'Desça em rapel pelas cavernas ou voe sobre as copas das árvores em tirolesas. Atividades de aventura para quem busca adrenalina em meio à natureza.',
        duration: '3-5 horas',
        difficulty: 'Intermediário',
        bestTime: 'Abril a Outubro',
      },
      hikingActivity: {
        name: 'Trilhas Ecológicas',
        description:
          'Caminhe por trilhas em meio à mata preservada, observando a flora e fauna locais. Perfeito para apreciar a biodiversidade do Cerrado e Pantanal.',
        duration: '2-3 horas',
        difficulty: 'Fácil',
        bestTime: 'Maio a Setembro',
      },
      birdWatchingActivity: {
        name: 'Observação de Aves',
        description:
          'Bonito é um paraíso para observadores de aves, com mais de 200 espécies catalogadas. Inclui araras vermelhas, tucanos e muitas outras aves exóticas.',
        duration: '2-4 horas',
        difficulty: 'Fácil',
        bestTime: 'Maio a Agosto',
      },

      // Info
      infoTitle: 'Informações Práticas',
      howToGet: 'Como Chegar',
      location: 'Localização',
      distance: 'Distância de Campo Grande',
      airport: 'Aeroporto mais próximo',
      transport: 'Transporte',
      bestSeason: 'Melhor Época',
      drySeason: 'Seca (Mai-Set)',
      rainySeason: 'Chuva (Out-Abr)',
      temperature: 'Temperatura',
      recommendation: 'Recomendação',
      estimatedCosts: 'Custos Estimados',
      accommodation: 'Hospedagem',
      tours: 'Passeios',
      food: 'Alimentação',
      total: 'Total (3 dias)',
      importantTips: 'Dicas Importantes',
      reservations: 'Reservas',
      voucher: 'Voucher',
      sunscreen: 'Protetor solar',
      documents: 'Documentos',
      whatToBring: 'O que Levar',
      clothes: 'Roupas',
      shoes: 'Calçados',
      protection: 'Proteção',
      equipment: 'Equipamentos',
      sustainability: 'Sustentabilidade',
      visitorLimit: 'Limite de visitantes',
      preservation: 'Preservação',
      trash: 'Lixo',
      respect: 'Respeito',
      readyForAdventure: 'Pronto para sua aventura?',
      readyDescription:
        'Entre em contato com as agências locais para planejar sua viagem perfeita!',
      accreditedAgencies: 'Agências Credenciadas',
      accommodations: 'Hospedagens',

      // Info Values (specific content)
      locationValue: 'Bonito, Mato Grosso do Sul',
      distanceValue: '300 km (4h de carro)',
      airportValue: 'Campo Grande (CGR)',
      transportValue: 'Carro próprio, transfer ou ônibus',
      drySeasonValue: 'Águas mais cristalinas',
      rainySeasonValue: 'Natureza mais exuberante',
      temperatureValue: '20°C a 35°C',
      recommendationValue: 'Maio a setembro',
      accommodationValue: 'R$ 150-500/dia',
      toursValue: 'R$ 80-400 por atividade',
      foodValue: 'R$ 50-150/dia',
      totalValue: 'R$ 800-2500 por pessoa',
      reservationsValue: 'Agende com antecedência',
      voucherValue: 'Necessário para todos os passeios',
      sunscreenValue: 'Biodegradável obrigatório',
      documentsValue: 'RG ou CNH com foto',
      clothesValue: 'Leves, de banho e proteção',
      shoesValue: 'Tênis e sandálias aquáticas',
      protectionValue: 'Chapéu, óculos, repelente',
      equipmentValue: "Câmera à prova d'água",
      visitorLimitValue: 'Controlado por dia',
      preservationValue: 'Não toque na fauna/flora',
      trashValue: 'Leve tudo de volta',
      respectValue: 'Siga as orientações dos guias',

      // Footer
      footerDescription:
        'Descubra a magia do ecoturismo no coração do Brasil. Bonito oferece experiências únicas em um dos destinos mais preservados do mundo.',
      followUs: 'Siga-nos',
      usefulLinks: 'Links Úteis',
      contact: 'Contato',
      certifications: 'Certificações',
      sustainableDestination: 'Destino Sustentável',
      greenCertification: 'Certificação Verde',
      responsibleTourism: 'Turismo Responsável',
      footerRights: '© 2025 Bonito Brasil - Todos os direitos reservados.',
      footerDeveloped: 'Desenvolvido para preservar e promover o ecoturismo sustentável.',

      // Footer Values
      businessHours: 'Seg-Dom: 8h às 18h',
      tripAdvisorRating: '5 estrelas TripAdvisor',
    },
  };

  getTranslations() {
    return this.translations[this.currentLanguage()];
  }

  setLanguage(language: 'es' | 'pr') {
    this.currentLanguage.set(language);
  }

  toggleLanguage() {
    const newLang = this.currentLanguage() === 'es' ? 'pr' : 'es';
    this.setLanguage(newLang);
  }
}
