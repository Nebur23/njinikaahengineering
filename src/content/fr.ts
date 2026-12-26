import type { ProductCopy, ProductId, ProductSpec } from "./products"

export type Content = {
  language: "fr" | "en"
  title: string
  description: string
  nav: {
    homeAriaLabel: string
    capabilities: string
    products: string
    about: string
    contact: string
    menuLabel: string
    menuTitle: string
    quote: string
    languageLabel: string
    wordmark: string
    seeProducts: string
    closeMenu: string
  }
  ctaBand: {
    title: string
    button: string
    gearsPauseLabel: string
    gearsPlayLabel: string
  }
  footer: {
    headingBrand: string
    headingServices: string
    headingContact: string
    tagline: string
    services: readonly [string, string, string]
    location: string
  }
  hero: {
    eyebrow: string
    title: string
    sentence: string
    productName: string
    capacity: string
    cta: string
    imageAlt: string
    productLabel: string
    capacityLabel: string
    workshopLabel: string
    workshop: string
    callouts: readonly [
      { number: string; label: string; buttonLabel: string },
      { number: string; label: string; buttonLabel: string },
      { number: string; label: string; buttonLabel: string },
      { number: string; label: string; buttonLabel: string },
    ]
  }
  specStrip: {
    pelletingName: string
    pelletingValue: string
    shellerName: string
    shellerValue: string
    fittingsName: string
    fittingsValue: string
  }
  products: {
    heading: string
    quoteButton: string
    specLabels: Record<ProductSpec, string>
    items: Record<ProductId, ProductCopy>
  }
  capabilities: {
    heading: string
    items: readonly [
      { title: string; description: string },
      { title: string; description: string },
      { title: string; description: string },
      { title: string; description: string },
    ]
  }
  process: {
    heading: string
    steps: readonly [
      { number: string; title: string; description: string },
      { number: string; title: string; description: string },
      { number: string; title: string; description: string },
      { number: string; title: string; description: string },
    ]
  }
  workshop: {
    heading: string
    photos: readonly [
      { alt: string; caption: string },
      { alt: string; caption: string },
    ]
  }
  about: {
    heading: string
    description: string
    founderLabel: string
    founderName: string
    roleLabel: string
    role: string
    institutionLabel: string
    institution: string
  }
  quote: {
    heading: string
    introduction: string
    contactHeading: string
    phoneLabel: string
    phoneNumber: string
    emailLabel: string
    emailAddress: string
    nameLabel: string
    phoneFieldLabel: string
    emailFieldLabel: string
    subjectLabel: string
    descriptionLabel: string
    placeholders: {
      name: string
      phone: string
      email: string
      subject: string
      description: string
    }
    options: Record<QuoteSubject, string>
    errors: {
      required: string
      phone: string
      email: string
      descriptionMax: string
    }
    maxDescriptionLength: number
    sendViaWhatsApp: string
    sendByEmail: string
    sendInstructions: string
    messageGreeting: string
    emailSubject: string
    messageLabels: {
      name: string
      phone: string
      email: string
      subject: string
      description: string
    }
  }
}

export type QuoteSubject =
  | "pelleting"
  | "sheller"
  | "hose-barb"
  | "mechanical-design"
  | "electronic-design"
  | "industrial-fabrication"
  | "custom-manufacturing"

const fr: Content = {
  language: "fr",
  title: "Njinikaah Engineering | Fabrication à Douala",
  description: "Conception de machines, égreneuses de maïs et fabrication sur mesure à Douala, Cameroun.",
  nav: {
    homeAriaLabel: "Accueil Njinikaah Engineering",
    capabilities: "Compétences",
    products: "Produits",
    about: "À propos",
    contact: "Contact",
    menuLabel: "Ouvrir le menu",
    menuTitle: "Navigation",
    quote: "Demander un devis",
    languageLabel: "Passer au contenu anglais",
    wordmark: "Njinikaah Engineering",
    seeProducts: "Voir les produits",
    closeMenu: "Fermer le menu",
  },
  hero: {
    eyebrow: "Bringing Potentials for Excellence",
    title: "Du concept à la réalisation",
    sentence: "Conception mécanique et électronique, fabrication industrielle et fabrication sur mesure à Douala.",
    productName: "Machine à pellets",
    capacity: "700–1000 kg/h",
    cta: "Demander un devis",
    imageAlt: "Machine à pellets (rendu)",
    productLabel: "Produit",
    capacityLabel: "Capacité",
    workshopLabel: "Atelier",
    workshop: "Douala, Cameroun",
    callouts: [
      { number: "01", label: "Trémie", buttonLabel: "Afficher le repère 01 : trémie" },
      { number: "02", label: "Goulotte de décharge", buttonLabel: "Afficher le repère 02 : goulotte de décharge" },
      { number: "03", label: "Moteur électrique", buttonLabel: "Afficher le repère 03 : moteur électrique" },
      { number: "04", label: "Carter de courroie", buttonLabel: "Afficher le repère 04 : carter de courroie" },
    ],
  },
  specStrip: {
    pelletingName: "Machine à pellets",
    pelletingValue: "700–1000 kg/h",
    shellerName: "Égreneuse de maïs",
    shellerValue: "300–400 kg/h",
    fittingsName: "Raccords barbette",
    fittingsValue: "Sur mesure",
  },
  products: {
    heading: "Nos produits",
    quoteButton: "Demander un devis",
    specLabels: {
      capacity: "Capacité",
      type: "Type",
    },
    items: {
      pelleting: {
        name: "Machine à pellets",
        description: "Machine destinée à la production de pellets.",
        imageAlt: "Machine à pellets alimentaires, 700–1000 kg/h",
        specValue: "700–1000 kg/h",
        quoteMessage: "Bonjour Njinikaah Engineering, je souhaite demander un devis pour la machine à pellets.",
      },
      sheller: {
        name: "Égreneuse à maïs",
        description: "Machine destinée à égrener et broyer le maïs.",
        imageAlt: "Machine égreneuse, 300–400 kg/h",
        specValue: "300–400 kg/h",
        quoteMessage: "Bonjour Njinikaah Engineering, je souhaite demander un devis pour l’égreneuse à maïs.",
      },
      "hose-barb": {
        name: "Raccord barbette",
        description: "Raccord destiné à relier un tuyau.",
        imageAlt: "Raccord barbette sur mesure",
        specValue: "Sur mesure",
        quoteMessage: "Bonjour Njinikaah Engineering, je souhaite demander un devis pour un raccord barbette.",
      },
    },
  },
  capabilities: {
    heading: "Nos compétences",
    items: [
      {
        title: "Conception mécanique",
        description: "Des machines et des pièces conçues pour répondre à vos besoins.",
      },
      {
        title: "Conception électronique",
        description: "De l’électronique pour les équipements et les machines.",
      },
      {
        title: "Fabrication industrielle",
        description: "La fabrication de machines et d’ensembles.",
      },
      {
        title: "Fabrication sur mesure",
        description: "Des pièces réalisées selon vos spécifications.",
      },
    ],
  },
  process: {
    heading: "Notre processus",
    steps: [
      {
        number: "01",
        title: "Concept",
        description: "Le besoin et le résultat attendu sont définis.",
      },
      {
        number: "02",
        title: "Conception",
        description: "La conception mécanique et électronique est établie.",
      },
      {
        number: "03",
        title: "Fabrication",
        description: "La machine ou la pièce est fabriquée.",
      },
      {
        number: "04",
        title: "Livraison",
        description: "L’équipement est remis au client.",
      },
    ],
  },
  workshop: {
    heading: "À l’atelier",
    photos: [
      {
        alt: "Pièce usinée montée sur pompe",
        caption: "Pièce usinée montée sur pompe",
      },
      {
        alt: "Égreneuse de maïs en fonctionnement",
        caption: "Égreneuse de maïs en fonctionnement",
      },
    ],
  },
  ctaBand: {
    title: "Une machine ou une pièce à fabriquer ?",
    button: "Demander un devis",
    gearsPauseLabel: "Mettre les engrenages en pause",
    gearsPlayLabel: "Relancer les engrenages",
  },
  footer: {
    headingBrand: "Entreprise",
    headingServices: "Services",
    headingContact: "Contact",
    tagline: "Bringing Potentials for Excellence",
    services: [
      "Conception mécanique",
      "Conception électronique",
      "Fabrication industrielle sur mesure",
    ],
    location: "Douala, Cameroun",
  },
  about: {
    heading: "À propos",
    description: "Njinikaah Engineering conçoit des systèmes mécaniques et électroniques, fabrique des machines et réalise des pièces sur mesure à Douala.",
    founderLabel: "Fondateur",
    founderName: "Njinika Princely Ndipnu",
    roleLabel: "Fonction",
    role: "Ingénieur électromécanicien",
    institutionLabel: "Établissement",
    institution: "IUC Douala",
  },
  quote: {
    heading: "Demander un devis",
    introduction: "Décrivez votre projet et choisissez comment préparer votre demande.",
    contactHeading: "Contact direct",
    phoneLabel: "Téléphone",
    phoneNumber: "+237 6 41 59 15 65",
    emailLabel: "E-mail",
    emailAddress: "njinikaheng@gmail.com",
    nameLabel: "Nom",
    phoneFieldLabel: "Téléphone",
    emailFieldLabel: "E-mail (facultatif)",
    subjectLabel: "Produit ou service (facultatif)",
    descriptionLabel: "Description du projet",
    placeholders: {
      name: "Votre nom",
      phone: "Votre numéro de téléphone",
      email: "Votre adresse e-mail",
      subject: "Choisir un produit ou service",
      description: "Décrivez votre projet.",
    },
    options: {
      pelleting: "Machine à pellets",
      sheller: "Égreneuse à maïs",
      "hose-barb": "Raccord barbette sur mesure",
      "mechanical-design": "Conception mécanique",
      "electronic-design": "Conception électronique",
      "industrial-fabrication": "Fabrication industrielle",
      "custom-manufacturing": "Fabrication sur mesure",
    },
    errors: {
      required: "Ce champ est obligatoire.",
      phone: "Entrez un numéro de téléphone valide.",
      email: "Entrez une adresse e-mail valide.",
      descriptionMax: "La description ne peut pas dépasser 800 caractères.",
    },
    maxDescriptionLength: 800,
    sendViaWhatsApp: "Envoyer via WhatsApp",
    sendByEmail: "Envoyer par e-mail",
    sendInstructions: "Ce formulaire prépare uniquement un message. Pour l’envoyer, vous devez appuyer sur Envoyer dans WhatsApp ou dans votre application e-mail.",
    messageGreeting: "Bonjour Njinikaah Engineering, je souhaite demander un devis.",
    emailSubject: "Demande de devis — Njinikaah Engineering",
    messageLabels: {
      name: "Nom",
      phone: "Téléphone",
      email: "E-mail",
      subject: "Produit ou service",
      description: "Description du projet",
    },
  },
}

export default fr
