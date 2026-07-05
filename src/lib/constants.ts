/* ─── Données constantes du site ─── */
import type { NavItem, SocialLink } from "@/types/navigation";
import type { ServiceData } from "@/types/service";
import type { CaseStudy } from "@/types/case-study";
import type { Testimonial } from "@/types/testimonial";

/* ─── NAVIGATION PRINCIPALE ─── */
export const MAIN_NAV: NavItem[] = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Services", href: "/services" },
  { label: "Réalisations", href: "/realisations" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

/* ─── RÉSEAUX SOCIAUX ─── */
export const SOCIAL_LINKS: SocialLink[] = [
  /* TODO: remplacer par les vrais liens */
  { label: "LinkedIn", href: "#", icon: "Linkedin" },
  { label: "Twitter / X", href: "#", icon: "Twitter" },
];

/* ─── INFORMATIONS DU CONSULTANT ─── */
export const CONSULTANT_INFO = {
  /* TODO: remplacer par les vraies informations */
  name: "Jean-Marc Kouassi",
  title: "Consultant Senior — Audit, Expertise Comptable & Business Development",
  email: "contact@jeanmarckouassi.com",
  phone: "+225 00 00 00 00 00",
  location: "Abidjan, Côte d'Ivoire",
  interventionZones: [
    "Côte d'Ivoire",
    "Afrique de l'Ouest (UEMOA, CEDEAO)",
    "Afrique Centrale",
    "International (missions ponctuelles)",
  ],
  languages: [
    { language: "Français", level: "Langue maternelle" },
    { language: "Anglais", level: "Professionnel (TOEIC 900+)" },
  ],
  yearsOfExperience: 15,
  missionsCount: 120,
  sectorsCount: 8,
};

/* ─── PARTENAIRES / CLIENTS (logos bandeau de confiance) ─── */
export const TRUST_LOGOS = [
  /* TODO: remplacer par les vrais logos partenaires */
  { name: "Ordre des Experts-Comptables", file: "client-1.svg" },
  { name: "Chambre de Commerce", file: "client-2.svg" },
  { name: "Banque Régionale", file: "client-3.svg" },
  { name: "Institution Financière", file: "client-4.svg" },
  { name: "Cabinet International", file: "client-5.svg" },
];

/* ─── SERVICES ─── */
export const SERVICES: ServiceData[] = [
  {
    id: "audit-financier",
    title: "Audit Financier et Comptable",
    icon: "SearchCheck",
    shortDescription:
      "Audit légal et contractuel de vos états financiers selon les normes internationales.",
    fullDescription:
      "Nous réalisons des missions d'audit financier conformément aux normes ISA (International Standards on Auditing) et au référentiel OHADA. Notre approche, basée sur l'analyse des risques, garantit une certification rigoureuse de vos comptes et une identification des axes d'amélioration de votre contrôle interne.",
    targetAudience:
      "PME en croissance, groupes de sociétés, institutions financières, ONG et organisations internationales.",
    keyPoints: [
      "Certification des comptes selon les normes ISA",
      "Analyse des risques et du contrôle interne",
      "Recommandations opérationnelles actionnables",
      "Rapport conforme aux exigences OHADA",
    ],
    useCase:
      "Un groupe agro-industriel de 4 filiales a fiabilisé ses comptes consolidés et levé 5 milliards FCFA après notre audit.",
    methodology: [
      {
        step: 1,
        title: "Cadrage et analyse des risques",
        description:
          "Prise de connaissance de l'entité, identification des zones de risque, définition du programme de travail.",
      },
      {
        step: 2,
        title: "Travaux d'audit sur site",
        description:
          "Tests de procédures, contrôles substantifs, entretiens avec les équipes, analyse documentaire.",
      },
      {
        step: 3,
        title: "Synthèse et restitution",
        description:
          "Rédaction du rapport d'audit, présentation des conclusions au management, recommandations opérationnelles.",
      },
      {
        step: 4,
        title: "Suivi des recommandations",
        description:
          "Accompagnement dans la mise en œuvre du plan d'actions correctives.",
      },
    ],
    deliverables: [
      "Rapport d'audit détaillé",
      "Note de synthèse pour la Direction Générale",
      "Matrice des risques et recommandations",
      "Feuille de route de mise en conformité",
    ],
  },
  {
    id: "tenue-comptable",
    title: "Tenue et Supervision Comptable",
    icon: "BookOpenCheck",
    shortDescription:
      "Externalisation de votre fonction comptable, de la tenue courante à la production des états financiers.",
    fullDescription:
      "Nous prenons en charge tout ou partie de votre fonction comptable : saisie, révision, rapprochements bancaires, déclarations fiscales, production des états financiers annuels selon le plan comptable OHADA. Une solution flexible pour vous concentrer sur votre cœur de métier.",
    targetAudience:
      "PME, filiales de groupes internationaux, startups en phase de structuration.",
    keyPoints: [
      "Tenue complète ou partielle de votre comptabilité",
      "Production des états financiers annuels OHADA",
      "Déclarations fiscales (BIC, TVA) et sociales",
      "Tableau de bord de gestion mensuel",
    ],
    useCase:
      "Une PME de 80 salariés a externalisé sa comptabilité et réduit ses coûts de 30% tout en gagnant en fiabilité.",
    methodology: [
      {
        step: 1,
        title: "Diagnostic de l'existant",
        description:
          "Audit rapide de votre organisation comptable actuelle et identification des besoins.",
      },
      {
        step: 2,
        title: "Mise en place des processus",
        description:
          "Définition du plan comptable adapté, mise en place des outils et procédures.",
      },
      {
        step: 3,
        title: "Tenue et révision périodique",
        description:
          "Saisie, lettrage, révision trimestrielle, production des situations intermédiaires.",
      },
      {
        step: 4,
        title: "Clôture et déclarations",
        description:
          "Établissement des comptes annuels, liasse fiscale, déclarations sociales et patronales.",
      },
    ],
    deliverables: [
      "États financiers annuels (Bilan, Compte de Résultat, Annexe)",
      "Situations comptables périodiques",
      "Déclarations fiscales (BIC, TVA, etc.)",
      "Tableau de bord de gestion",
    ],
  },
  {
    id: "business-planning",
    title: "Business Planning et Montage de Projets",
    icon: "Rocket",
    shortDescription:
      "Élaboration de business plans solides pour convaincre vos partenaires financiers.",
    fullDescription:
      "Nous vous accompagnons dans la structuration de vos projets d'investissement : étude de marché, modélisation financière, calcul de rentabilité prévisionnelle, rédaction du business plan exécutif. Notre expertise couvre les secteurs agro-industrie, services, énergie et infrastructures.",
    targetAudience:
      "Porteurs de projets, PME en recherche de financement, groupes en diversification.",
    keyPoints: [
      "Étude de marché et positionnement stratégique",
      "Modélisation financière sur 3 à 5 ans",
      "Business plan exécutif et pitch deck investisseurs",
      "Accompagnement post-financement",
    ],
    useCase:
      "Une ONG a obtenu 8,2 millions d'euros de l'UE pour un projet d'électrification rurale au Sénégal.",
    methodology: [
      {
        step: 1,
        title: "Étude d'opportunité",
        description:
          "Analyse sectorielle, étude de marché, identification du positionnement stratégique.",
      },
      {
        step: 2,
        title: "Modélisation financière",
        description:
          "Construction du modèle économique, projections financières sur 3-5 ans, analyse de sensibilité.",
      },
      {
        step: 3,
        title: "Rédaction du business plan",
        description:
          "Document exécutif complet, synthèse pour investisseurs, pitch deck.",
      },
      {
        step: 4,
        title: "Accompagnement post-financement",
        description:
          "Suivi budgétaire, reporting investisseurs, ajustements stratégiques.",
      },
    ],
    deliverables: [
      "Business plan complet (document écrit + Excel)",
      "Pitch deck investisseurs (10-15 slides)",
      "Modèle financier dynamique",
      "Note d'analyse sectorielle",
    ],
  },
  {
    id: "developpement-commercial",
    title: "Développement Commercial et Partenariats",
    icon: "Handshake",
    shortDescription:
      "Stratégie de croissance commerciale et identification de partenaires stratégiques en Afrique.",
    fullDescription:
      "Fort d'une connaissance approfondie du marché ouest-africain, nous vous aidons à développer votre présence commerciale : analyse de marché, identification de partenaires locaux, due diligence, négociation de joint-ventures, stratégie d'implantation.",
    targetAudience:
      "Entreprises internationales souhaitant s'implanter en Afrique de l'Ouest, PME locales en phase de scale-up.",
    keyPoints: [
      "Analyse de marché et cartographie concurrentielle",
      "Identification et due diligence de partenaires",
      "Stratégie d'implantation et négociation",
      "Plan d'action commercial sur 12 mois",
    ],
    useCase:
      "Un groupe industriel français a créé sa filiale ivoirienne en 6 mois et sécurisé un partenariat local stratégique.",
    methodology: [
      {
        step: 1,
        title: "Analyse de marché",
        description:
          "Cartographie concurrentielle, étude de la demande, identification des canaux de distribution.",
      },
      {
        step: 2,
        title: "Recherche de partenaires",
        description:
          "Identification et qualification de partenaires potentiels, prise de contact.",
      },
      {
        step: 3,
        title: "Due diligence et négociation",
        description:
          "Analyse juridique et financière des cibles, accompagnement à la négociation.",
      },
      {
        step: 4,
        title: "Mise en œuvre opérationnelle",
        description:
          "Structuration juridique, plan d'action commercial, suivi des premiers mois d'activité.",
      },
    ],
    deliverables: [
      "Étude de marché détaillée",
      "Cartographie des partenaires potentiels",
      "Rapport de due diligence",
      "Plan d'action commercial sur 12 mois",
    ],
  },
  {
    id: "structuration-financiere",
    title: "Structuration Financière et Levée de Fonds",
    icon: "Landmark",
    shortDescription:
      "Préparation et accompagnement à la levée de fonds auprès des banques et investisseurs.",
    fullDescription:
      "Nous structurons votre projet de financement : diagnostic financier, optimisation de la structure de capital, préparation du dossier de financement, mise en relation avec les institutions financières régionales et internationales. Expertise des guichets de financement : banques commerciales, institutions de développement (IFC, BAD, BOAD), fonds d'investissement.",
    targetAudience:
      "PME en croissance, projets d'infrastructure, startups à fort potentiel.",
    keyPoints: [
      "Diagnostic financier et optimisation du capital",
      "Mémorandum d'investissement professionnel",
      "Mise en relation avec banques et fonds",
      "Due diligence et négociation du term sheet",
    ],
    useCase:
      "Une startup fintech ivoirienne a levé 600 000 EUR auprès d'un fonds VC panafricain et s'est déployée dans 3 pays.",
    methodology: [
      {
        step: 1,
        title: "Diagnostic financier",
        description:
          "Analyse de la structure financière actuelle, identification des besoins de financement.",
      },
      {
        step: 2,
        title: "Structuration du projet",
        description:
          "Choix des instruments (dette, equity, quasi-equity), optimisation fiscale.",
      },
      {
        step: 3,
        title: "Préparation du dossier",
        description:
          "Mémorandum d'investissement, prévisionnel financier, data room.",
      },
      {
        step: 4,
        title: "Négociation et closing",
        description:
          "Mise en relation, accompagnement en due diligence, revue de la documentation juridique.",
      },
    ],
    deliverables: [
      "Mémorandum d'investissement",
      "Prévisionnel financier 5 ans",
      "Dossier de financement bancaire",
      "Term sheet commenté",
    ],
  },
  {
    id: "formation",
    title: "Formation et Accompagnement d'Équipes",
    icon: "GraduationCap",
    shortDescription:
      "Renforcement des compétences de vos équipes en finance, contrôle interne et gestion.",
    fullDescription:
      "Nous concevons et animons des sessions de formation sur mesure pour vos collaborateurs : comptabilité OHADA, analyse financière, contrôle interne, gestion budgétaire, fiscalité. Nos formations allient théorie et cas pratiques issus de notre expérience terrain.",
    targetAudience:
      "Directions financières, responsables administratifs et comptables, chefs d'entreprise.",
    keyPoints: [
      "Programmes sur mesure adaptés à votre secteur",
      "Formations animées par un ancien auditeur Big 4",
      "Cas pratiques issus de missions réelles",
      "Évaluation des acquis et plan de montée en compétences",
    ],
    useCase:
      "Une institution publique a formé 45 cadres financiers en 6 semaines, avec un taux de satisfaction de 94%.",
    methodology: [
      {
        step: 1,
        title: "Analyse des besoins",
        description:
          "Entretien avec la direction, évaluation du niveau des équipes, définition des objectifs.",
      },
      {
        step: 2,
        title: "Conception du programme",
        description:
          "Élaboration du contenu, des études de cas et des supports pédagogiques.",
      },
      {
        step: 3,
        title: "Animation des sessions",
        description:
          "Formation en présentiel ou distanciel, travaux pratiques, évaluations.",
      },
      {
        step: 4,
        title: "Suivi et évaluation",
        description:
          "Test des acquis, rapport de formation, recommandations pour l'approfondissement.",
      },
    ],
    deliverables: [
      "Support de formation complet",
      "Études de cas et corrigés",
      "Rapport d'évaluation des acquis",
      "Plan de montée en compétences",
    ],
  },
];

/* ─── ÉTUDES DE CAS ─── */
export const CASE_STUDIES: CaseStudy[] = [
  /* TODO: remplacer par les vraies réalisations */
  {
    id: "audit-groupe-agro",
    title: "Audit financier d'un groupe agro-industriel en Côte d'Ivoire",
    client: "Groupe agro-industriel, Côte d'Ivoire",
    sector: "Agro-industrie",
    context:
      "Groupe familial en forte croissance (CA > 30 milliards FCFA) souhaitant renforcer sa gouvernance financière avant une levée de fonds internationale.",
    problem:
      "Processus de clôture longs, faiblesses du contrôle interne identifiées par les auditeurs précédents, reporting non harmonisé entre les filiales.",
    intervention:
      "Mission d'audit de 8 semaines couvrant l'ensemble des filiales (4 entités en Côte d'Ivoire et au Mali). Revue du contrôle interne, audit des comptes consolidés, recommandations sur la structure de reporting.",
    results: [
      "Clôture annuelle ramenée de 90 à 45 jours",
      "Renforcement du contrôle interne : 12 procédures formalisées",
      "Levée de fonds de 5 milliards FCFA facilitée par la fiabilisation des comptes",
      "Mise en conformité OHADA des 4 filiales",
    ],
    year: 2024,
    featured: true,
  },
  {
    id: "business-plan-ong",
    title: "Business plan pour un projet d'électrification rurale au Sénégal",
    client: "ONG internationale, Sénégal",
    sector: "Énergie & Infrastructures",
    context:
      "ONG internationale développant un programme d'électrification solaire pour 50 villages dans la région de Tambacounda.",
    problem:
      "Besoin d'un business plan solide pour obtenir un financement de 8 millions d'euros auprès des bailleurs de fonds (Union Européenne, AFD).",
    intervention:
      "Modélisation financière du projet sur 10 ans, analyse de la capacité contributive des bénéficiaires, structuration du modèle de maintenance, rédaction du dossier de financement.",
    results: [
      "Financement obtenu : 8,2 millions d'euros",
      "50 villages et 15 000 bénéficiaires",
      "Modèle économique pérenne sans subvention après 3 ans",
    ],
    year: 2023,
    featured: true,
  },
  {
    id: "controle-interne-pme",
    title: "Mise en place du contrôle interne pour une PME en croissance",
    client: "Entreprise de services, Abidjan",
    sector: "PME & Startups",
    context:
      "PME de 80 collaborateurs en transition d'une structure entrepreneuriale vers une organisation managériale.",
    problem:
      "Absence de séparation des fonctions, risques de fraude, reporting financier non fiable.",
    intervention:
      "Cartographie des risques, conception du dispositif de contrôle interne, rédaction du manuel de procédures, formation des équipes.",
    results: [
      "25 procédures de contrôle interne déployées",
      "Zéro incident de fraude en 2 ans post-intervention",
      "Amélioration du score de due diligence de la banque principale",
    ],
    year: 2023,
    featured: false,
  },
  {
    id: "levee-fonds-startup",
    title: "Levée de fonds pour une startup fintech en zone UEMOA",
    client: "Startup Fintech, Abidjan",
    sector: "Technologie",
    context:
      "Startup ivoirienne développant une solution de paiement mobile pour les commerçants informels, en phase d'amorçage.",
    problem:
      "Besoin de 500 000 EUR pour le développement technique et le déploiement commercial sur 3 pays.",
    intervention:
      "Structuration du business plan, modélisation des projections financières, préparation du pitch deck, mise en relation avec 3 fonds VC régionaux.",
    results: [
      "Levée de 600 000 EUR auprès d'un fonds VC panafricain",
      "Déploiement commercial au Sénégal et au Burkina Faso",
      "Triplement du volume de transactions en 18 mois",
    ],
    year: 2024,
    featured: true,
  },
  {
    id: "formation-controle-interne",
    title: "Formation des équipes financières d'une institution publique",
    client: "Institution publique, Burkina Faso",
    sector: "ONG & Institutions",
    context:
      "Institution publique lançant un programme de renforcement des capacités de ses directions financières.",
    problem:
      "Équipes financières maîtrisant mal les normes internationales et les outils modernes de gestion budgétaire.",
    intervention:
      "Conception et animation d'un programme de formation de 6 semaines (3 modules) : comptabilité publique modernisée, contrôle interne, gestion budgétaire par objectifs.",
    results: [
      "45 cadres formés sur 3 promotions",
      "Taux de satisfaction : 94 %",
      "Mise en œuvre effective des nouvelles procédures dans 80 % des directions",
    ],
    year: 2022,
    featured: false,
  },
  {
    id: "implantation-groupe-francais",
    title: "Accompagnement à l'implantation d'un groupe français en Côte d'Ivoire",
    client: "Groupe industriel français",
    sector: "Agro-industrie",
    context:
      "ETI française (CA 150 M€) souhaitant créer une filiale en Côte d'Ivoire pour la transformation locale de produits agricoles.",
    problem:
      "Méconnaissance du cadre juridique OHADA, identification difficile de partenaires locaux fiables, risques de change et réglementaires.",
    intervention:
      "Étude de marché et de faisabilité, identification et due diligence des partenaires potentiels, structuration juridique et fiscale de la filiale, recrutement du directeur local.",
    results: [
      "Filiale créée en 6 mois (délai standard : 12-18 mois)",
      "Partenariat avec un acteur local majeur du secteur",
      "Investissement total : 12 millions d'euros",
    ],
    year: 2022,
    featured: false,
  },
];

/* ─── TÉMOIGNAGES ─── */
export const TESTIMONIALS: Testimonial[] = [
  /* TODO: remplacer par de vrais témoignages clients */
  {
    id: "1",
    quote:
      "La rigueur et le professionnalisme de Jean-Marc ont été déterminants dans la réussite de notre levée de fonds. Son business plan a convaincu nos investisseurs dès la première présentation.",
    author: "Amadou Diallo",
    position: "Directeur Général",
    company: "Groupe agro-industriel, Côte d'Ivoire",
    location: "Abidjan",
  },
  {
    id: "2",
    quote:
      "Une expertise pointue des normes OHADA et une grande capacité à former nos équipes. L'audit a révélé des axes d'amélioration concrets que nous avons pu mettre en œuvre rapidement.",
    author: "Fatoumata Koné",
    position: "Directrice Administrative et Financière",
    company: "ONG internationale, Mali",
    location: "Bamako",
  },
  {
    id: "3",
    quote:
      "Nous avons fait appel à Jean-Marc pour structurer notre implantation en Côte d'Ivoire. Sa connaissance du tissu économique local et son réseau nous ont fait gagner un temps précieux.",
    author: "Pierre Dubois",
    position: "Directeur Développement Afrique",
    company: "Groupe industriel, France",
    location: "Paris",
  },
  {
    id: "4",
    quote:
      "Un consultant qui allie parfaitement la rigueur d'un auditeur Big 4 et le pragmatisme d'un entrepreneur. Je recommande sans réserve.",
    author: "Yves Zongo",
    position: "Fondateur & CEO",
    company: "Startup Fintech, Burkina Faso",
    location: "Ouagadougou",
  },
];

/* ─── CATÉGORIES DU BLOG ─── */
export const BLOG_CATEGORIES = [
  "Audit",
  "Expertise Comptable",
  "Business Development",
  "Fiscalité",
  "Actualité Économique",
  "Conseil Stratégique",
] as const;

/* ─── SECTEURS D'ACTIVITÉ ─── */
export const SECTORS = [
  "Agro-industrie",
  "PME & Startups",
  "ONG & Institutions",
  "Services Financiers",
  "Énergie & Infrastructures",
  "Santé",
  "Technologie",
] as const;
