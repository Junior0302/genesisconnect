export type ServicesLocale = "fr" | "en" | "zh";

export type ServicesFaqItem = {
  question: string;
  answer: string;
};

export type ServicesStepItem = {
  title: string;
  text: string;
};

export type ServicesServiceItem = {
  slug: string;
  title: string;
  summary: string;
  problem: string;
  deliverables: string[];
  audience: string[];
  process: ServicesStepItem[];
  faq: ServicesFaqItem[];
};

type ServicesSiteContent = {
  nav: {
    home: string;
    domaines: string;
    about: string;
    faq: string;
    contact: string;
    mainSite: string;
  };
  home: {
    eyebrow: string;
    title: string;
    subtitle: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    needsTitle: string;
    needs: Array<{ title: string; text: string }>;
    servicesTitle: string;
    servicesLead: string;
    methodTitle: string;
    method: ServicesStepItem[];
    faqTitle: string;
    faq: ServicesFaqItem[];
    finalTitle: string;
    finalText: string;
  };
  about: {
    eyebrow: string;
    title: string;
    description: string;
    valuesTitle: string;
    values: Array<{ title: string; text: string }>;
    approachTitle: string;
    approach: string[];
  };
  faqPage: {
    eyebrow: string;
    title: string;
    description: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    cards: Array<{ title: string; text: string }>;
    emailCta: string;
    backToMain: string;
    mailSubject: string;
    mailBody: string;
  };
  domains: {
    eyebrow: string;
    title: string;
    description: string;
    cta: string;
  };
  common: {
    discover: string;
    deliverables: string;
    audience: string;
    process: string;
    faq: string;
    contactCta: string;
  };
  services: ServicesServiceItem[];
};

export const serviceSlugs = [
  "creation-sites-internet",
  "developpement-web-applications",
  "depannage-informatique",
  "maintenance-informatique",
  "cybersecurite",
  "reseaux-wifi",
  "seo-visibilite-locale",
  "solutions-cloud",
  "experiences-3d",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export function getServicesLocale(locale: string): ServicesLocale {
  return (["fr", "en", "zh"].includes(locale) ? locale : "fr") as ServicesLocale;
}

const content: Record<ServicesLocale, ServicesSiteContent> = {
  fr: {
    nav: {
      home: "Accueil",
      domaines: "Domaines",
      about: "À propos",
      faq: "FAQ",
      contact: "Contact",
      mainSite: "Retour à l'accueil",
    },
    home: {
      eyebrow: "Genesis Connect",
      title: "L'expertise numérique claire, structurée et actionnable.",
      subtitle: "Sites, développement, support IT et accompagnement technique.",
      description:
        "Genesis Connect accompagne les entreprises, entrepreneurs et organisations sur le site internet, le développement, le support IT, le SEO local, le cloud, la cybersécurité, les réseaux et les expériences numériques avancées.",
      primaryCta: "Demander un diagnostic",
      secondaryCta: "Voir les domaines",
      needsTitle: "Besoins couverts",
      needs: [
        {
          title: "Visibilité et image",
          text: "Création de sites internet, refonte, SEO local et mise en valeur de l'offre.",
        },
        {
          title: "Outils et plateforme",
          text: "Développement web, outils métier, automatisation et expériences sur mesure.",
        },
        {
          title: "IT et organisation",
          text: "Dépannage, maintenance, cloud, réseaux et structuration technique du quotidien.",
        },
        {
          title: "Protection et fiabilité",
          text: "Cybersécurité, sauvegarde, hygiène numérique et réduction des risques.",
        },
      ],
      servicesTitle: "Domaines d'intervention",
      servicesLead:
        "Chaque domaine a sa page : le problème, les livrables, le public concerné et la méthode.",
      methodTitle: "Notre méthode",
      method: [
        {
          title: "Diagnostic",
          text: "Nous cadrons le besoin, le contexte, les contraintes et le niveau de priorité.",
        },
        {
          title: "Priorisation",
          text: "Nous définissons un plan réaliste, lisible et adapté aux ressources disponibles.",
        },
        {
          title: "Exécution",
          text: "Nous concevons, configurons, corrigeons ou déployons avec un niveau d'exigence professionnel.",
        },
        {
          title: "Suivi",
          text: "Nous assurons la lisibilité des prochaines étapes, la stabilité et la continuité du projet.",
        },
      ],
      faqTitle: "Questions fréquentes",
      faq: [
        {
          question: "Comment démarrer une demande ?",
          answer:
            "Décrivez votre besoin, le contexte et le niveau d'urgence. Nous vous répondons avec un cadrage clair et les prochaines étapes.",
        },
        {
          question: "Peut-on combiner site internet, cloud et maintenance dans une même demande ?",
          answer:
            "Oui. Vous pouvez rassembler les besoins web, techniques et organisationnels dans une seule demande. Nous les cadrons ensuite dans un plan lisible.",
        },
        {
          question: "Est-ce adapté aux petites entreprises et entrepreneurs ?",
          answer:
            "Oui. L'offre est pensée pour être lisible et applicable autant pour des TPE, indépendants et associations que pour des structures plus établies.",
        },
      ],
      finalTitle: "Un interlocuteur clair pour des besoins réels.",
      finalText:
        "Décrivez votre besoin. Nous cadrons la demande, clarifions l'offre adaptée et proposons un plan d'action concret.",
    },
    about: {
      eyebrow: "À propos",
      title: "Une lecture claire de l'offre Genesis Connect.",
      description:
        "Genesis Connect présente ici ses services web, informatiques et d'accompagnement. L'objectif est de rendre chaque offre lisible, afin que vous puissiez juger rapidement si elle correspond à votre besoin.",
      valuesTitle: "Ce qui guide cette offre",
      values: [
        {
          title: "Clarté",
          text: "Chaque page doit permettre de comprendre rapidement si le service répond au besoin.",
        },
        {
          title: "Utilité",
          text: "Le contenu doit aider à décider, pas seulement impressionner.",
        },
        {
          title: "Exécution",
          text: "Le positionnement reste premium, mais la priorité devient l'action et le résultat.",
        },
      ],
      approachTitle: "Approche",
      approach: [
        "Un langage clair, précis et orienté vers l'action.",
        "Des pages structurées par problème, livrables, audience et méthode.",
        "Un contact simple, par email structuré et demande de diagnostic.",
      ],
    },
    faqPage: {
      eyebrow: "FAQ",
      title: "Les réponses essentielles avant de prendre contact.",
      description:
        "Cette FAQ rassemble les questions les plus utiles pour comprendre les services et la manière de travailler.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Parlons de votre besoin technique, web ou organisationnel.",
      description:
        "Décrivez votre demande avec le contexte utile. Nous qualifions le besoin et vous répondons avec un cadrage clair.",
      cards: [
        {
          title: "Pour qui",
          text: "Entrepreneurs, TPE, PME, associations et structures qui ont besoin d'un cadrage concret.",
        },
        {
          title: "Pour quoi",
          text: "Site internet, support IT, cloud, sécurité, SEO local, automatisation ou besoin transverse.",
        },
        {
          title: "Comment",
          text: "Par email structuré, priorisation du besoin et proposition d'un plan de travail lisible.",
        },
      ],
      emailCta: "Envoyer une demande",
      backToMain: "Retour à l'accueil",
      mailSubject: "Demande - Genesis Connect",
      mailBody:
        "Nom :\nEntreprise :\nSecteur :\nBesoin principal :\nContexte :\nObjectifs :\nBudget :\nDélais :\nInformations complémentaires :",
    },
    domains: {
      eyebrow: "Domaines",
      title: "Une page par domaine pour clarifier l'offre.",
      description:
        "Chaque domaine dispose d'une page détaillée, simple à parcourir et orientée vers l'action.",
      cta: "Voir le domaine",
    },
    common: {
      discover: "Découvrir",
      deliverables: "Livrables",
      audience: "Pour qui",
      process: "Processus",
      faq: "FAQ",
      contactCta: "Demander un diagnostic",
    },
    services: [
      {
        slug: "creation-sites-internet",
        title: "Création de sites internet",
        summary: "Sites vitrines, sites professionnels, refonte, maintenance et base SEO solide.",
        problem:
          "Quand une présence en ligne ne reflète pas le niveau réel de l'activité, il faut une base plus claire, plus crédible et plus performante.",
        deliverables: ["Site vitrine ou corporate", "Refonte UX/UI", "Base SEO technique", "Maintenance et hébergement"],
        audience: ["TPE / PME", "Indépendants", "Associations", "Marques locales"],
        process: [
          { title: "Cadrage", text: "Positionnement, objectifs, arborescence et conversion." },
          { title: "Design", text: "Interface plus lisible, premium et structurée." },
          { title: "Mise en ligne", text: "Intégration, performance, SEO technique et suivi." },
        ],
        faq: [
          { question: "Le SEO est-il prévu ?", answer: "Oui, une base SEO propre est intégrée dès la conception." },
        ],
      },
      {
        slug: "developpement-web-applications",
        title: "Développement web et applications",
        summary: "Outils métier, automatisation, interfaces internes et plateformes sur mesure.",
        problem:
          "Quand les outils existants ralentissent l'activité, un produit sur mesure peut simplifier les opérations et la circulation de l'information.",
        deliverables: ["Application web", "Automatisation", "Back-office", "Intégration des processus internes"],
        audience: ["Entreprises", "Structures en croissance", "Équipes opérationnelles"],
        process: [
          { title: "Analyse", text: "Comprendre les flux, utilisateurs et points de friction." },
          { title: "Prototype", text: "Poser une base claire avant l'exécution complète." },
          { title: "Livraison", text: "Construire par priorités et itérations utiles." },
        ],
        faq: [
          { question: "Peut-on partir d'un besoin flou ?", answer: "Oui, le cadrage sert précisément à clarifier le besoin réel." },
        ],
      },
      {
        slug: "depannage-informatique",
        title: "Dépannage informatique",
        summary: "Résolution d'incidents, assistance, nettoyage, remise en service et support rapide.",
        problem:
          "Quand le poste, le logiciel ou l'environnement bloque l'activité, il faut une intervention pragmatique et rassurante.",
        deliverables: ["Diagnostic d'incident", "Remise en service", "Nettoyage logiciel", "Support utilisateur"],
        audience: ["Petites entreprises", "Indépendants", "Associations"],
        process: [
          { title: "Diagnostic", text: "Identifier l'origine du blocage et la criticité." },
          { title: "Correction", text: "Résoudre rapidement avec la solution la plus stable." },
          { title: "Prévention", text: "Mettre en place quelques protections simples pour éviter la récurrence." },
        ],
        faq: [
          { question: "Travaillez-vous à distance ?", answer: "Oui, quand le contexte le permet, l'assistance à distance est privilégiée." },
        ],
      },
      {
        slug: "maintenance-informatique",
        title: "Maintenance informatique",
        summary: "Maintenance préventive, corrective, mises à jour et stabilité au quotidien.",
        problem:
          "Quand tout fonctionne seulement jusqu'au prochain incident, il faut une base de maintenance plus régulière et plus anticipée.",
        deliverables: ["Suivi de postes", "Mises à jour", "Contrôle de stabilité", "Base de sécurité"],
        audience: ["TPE", "Petites équipes", "Structures locales"],
        process: [
          { title: "État des lieux", text: "Lister les points fragiles et les habitudes de travail." },
          { title: "Routine", text: "Définir une maintenance légère mais régulière." },
          { title: "Suivi", text: "Ajuster selon les priorités et incidents observés." },
        ],
        faq: [
          { question: "Est-ce utile pour une petite structure ?", answer: "Oui, c'est souvent la petite structure qui gagne le plus à éviter les interruptions." },
        ],
      },
      {
        slug: "cybersecurite",
        title: "Cybersécurité",
        summary: "Protection des accès, hygiène numérique, sauvegarde et réduction des risques.",
        problem:
          "Quand les accès, les mots de passe, les postes ou les habitudes sont fragiles, le risque augmente très vite.",
        deliverables: ["Audit simple", "MFA et accès", "Sauvegarde", "Sensibilisation"],
        audience: ["TPE / PME", "Entrepreneurs", "Équipes admin"],
        process: [
          { title: "Priorités", text: "Commencer par les failles les plus critiques." },
          { title: "Protection", text: "Mettre en place des garde-fous simples et efficaces." },
          { title: "Adoption", text: "Faire en sorte que les bonnes pratiques soient applicables." },
        ],
        faq: [
          { question: "Faut-il un gros budget pour commencer ?", answer: "Non, beaucoup d'améliorations prioritaires sont surtout une question de méthode." },
        ],
      },
      {
        slug: "reseaux-wifi",
        title: "Réseaux et Wi-Fi",
        summary: "Configuration réseau, Wi-Fi, couverture, sécurisation et stabilité.",
        problem:
          "Quand la connectivité ralentit l'activité ou crée des zones instables, il faut une base réseau plus propre et plus fiable.",
        deliverables: ["Audit réseau", "Configuration Wi-Fi", "Optimisation de la couverture", "Sécurisation minimale"],
        audience: ["Bureaux", "Commerces", "Petites structures", "Espaces d'accueil"],
        process: [
          { title: "Audit", text: "Observer la couverture, la configuration et les usages." },
          { title: "Réglages", text: "Corriger l'architecture et les points faibles." },
          { title: "Stabilisation", text: "Vérifier la tenue dans les usages réels." },
        ],
        faq: [
          { question: "Pouvez-vous intervenir sur une installation existante ?", answer: "Oui, l'optimisation de l'existant fait partie des cas les plus courants." },
        ],
      },
      {
        slug: "seo-visibilite-locale",
        title: "SEO et visibilité locale",
        summary: "SEO local, GBP, contenu structuré, signal local et meilleure visibilité.",
        problem:
          "Quand une activité est peu visible localement malgré la qualité de l'offre, il faut une base SEO plus claire et plus régulière.",
        deliverables: ["Base technique SEO", "Google Business Profile", "Pages claires", "FAQ et structure locale"],
        audience: ["Commerces", "Prestataires", "Entrepreneurs locaux", "Structures de proximité"],
        process: [
          { title: "État initial", text: "Mesurer la visibilité actuelle et les écarts." },
          { title: "Fondations", text: "Corriger structure, contenu et signaux prioritaires." },
          { title: "Renforcement", text: "Améliorer la cohérence locale et la lisibilité du site." },
        ],
        faq: [
          { question: "Google Maps fait-il partie du travail ?", answer: "Oui, la cohérence locale inclut aussi la fiche et les signaux de confiance." },
        ],
      },
      {
        slug: "solutions-cloud",
        title: "Solutions cloud",
        summary: "Microsoft 365, Google Workspace, sauvegarde, collaboration et structuration.",
        problem:
          "Quand les fichiers, emails et droits d'accès sont mal organisés, le cloud doit devenir un outil de clarté, pas une source de confusion.",
        deliverables: ["Organisation cloud", "Messagerie", "Partage documentaire", "Sauvegarde et droits"],
        audience: ["Petites équipes", "Structures en croissance", "Entrepreneurs organisés"],
        process: [
          { title: "Choix", text: "Sélectionner la bonne base entre usages, outils et contraintes." },
          { title: "Mise en place", text: "Configurer correctement comptes, fichiers et accès." },
          { title: "Transmission", text: "Rendre l'usage simple pour l'équipe." },
        ],
        faq: [
          { question: "Microsoft 365 ou Google Workspace ?", answer: "La réponse dépend surtout des usages et du mode de travail de l'équipe." },
        ],
      },
      {
        slug: "experiences-3d",
        title: "Expériences 3D",
        summary: "Univers interactifs, narration immersive et expériences digitales avancées.",
        problem:
          "Quand un projet doit se différencier fortement, la 3D et l'immersion peuvent donner une présence plus mémorable et plus distinctive.",
        deliverables: ["Direction d'expérience", "Scène immersive", "Intégration web", "Optimisation de la performance"],
        audience: ["Marques", "Studios", "Lancements premium", "Projets à forte désirabilité"],
        process: [
          { title: "Concept", text: "Définir l'effet recherché et la place de l'immersion." },
          { title: "Prototype", text: "Valider l'intention visuelle et technique." },
          { title: "Intégration", text: "Assurer une exécution premium sans sacrifier la fluidité." },
        ],
        faq: [
          { question: "Peut-on garder un site rapide avec de la 3D ?", answer: "Oui, si la 3D est pensée comme un levier d'identité et non comme une surcharge." },
        ],
      },
    ],
  },
  en: {
    nav: {
      home: "Home",
      domaines: "Services",
      about: "About",
      faq: "FAQ",
      contact: "Contact",
      mainSite: "Back to home",
    },
    home: {
      eyebrow: "Genesis Connect",
      title: "Clear, structured and actionable digital expertise.",
      subtitle: "Websites, development, IT support and technical guidance.",
      description:
        "Genesis Connect supports companies, founders and organizations with websites, development, IT support, local SEO, cloud, cybersecurity, networking and advanced digital experiences.",
      primaryCta: "Request an audit",
      secondaryCta: "View services",
      needsTitle: "Needs we cover",
      needs: [
        { title: "Visibility", text: "Websites, redesigns, local SEO and clearer offer presentation." },
        { title: "Tools", text: "Web apps, automation and tailored platforms." },
        { title: "IT", text: "Troubleshooting, maintenance, cloud and daily technical structure." },
        { title: "Protection", text: "Cybersecurity, backups and risk reduction." },
      ],
      servicesTitle: "Service areas",
      servicesLead: "Each area has its own page: the problem, the deliverables, the audience and the method.",
      methodTitle: "How we work",
      method: [
        { title: "Audit", text: "We frame the need, constraints and priority level." },
        { title: "Prioritization", text: "We define a realistic, readable plan." },
        { title: "Execution", text: "We build, configure or fix with professional standards." },
        { title: "Follow-up", text: "We keep next steps clear and useful." },
      ],
      faqTitle: "FAQ",
      faq: [
        {
          question: "How do we start a request?",
          answer:
            "Describe the need, the context and the level of urgency. We reply with a clear framing and the next steps.",
        },
        {
          question: "Can one request include web, cloud and IT?",
          answer: "Yes. Related web, technical and organizational needs can be framed in one readable plan.",
        },
        {
          question: "Is it suitable for small businesses?",
          answer: "Yes. The structure is designed for founders, small teams and local organizations.",
        },
      ],
      finalTitle: "One clear contact for real service needs.",
      finalText: "Describe the need. We frame the request, clarify the relevant offer and propose a concrete action plan.",
    },
    about: {
      eyebrow: "About",
      title: "A clear reading of the Genesis Connect offer.",
      description:
        "Genesis Connect presents its web, IT and support services here. Each offer is written so you can quickly judge whether it matches your need.",
      valuesTitle: "What guides this offer",
      values: [
        { title: "Clarity", text: "Each page should help visitors understand whether the service fits." },
        { title: "Usefulness", text: "The content should support decisions, not only aesthetics." },
        { title: "Execution", text: "The tone stays premium, but the priority becomes action and outcomes." },
      ],
      approachTitle: "Approach",
      approach: [
        "Clear, precise wording oriented toward action.",
        "Pages structured by problem, deliverables, audience and method.",
        "Simple contact through a structured email and an audit request.",
      ],
    },
    faqPage: {
      eyebrow: "FAQ",
      title: "Key answers before getting in touch.",
      description: "A focused FAQ to explain the services and the working method.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Let us discuss your technical, web or organizational needs.",
      description: "Share the useful context. We qualify the request and reply with a clear framing.",
      cards: [
        { title: "Who", text: "Founders, small businesses, associations and structured local organizations." },
        { title: "What", text: "Websites, IT, cloud, security, SEO, automation or mixed needs." },
        { title: "How", text: "Structured email, prioritization and a readable action plan." },
      ],
      emailCta: "Send a request",
      backToMain: "Back to home",
      mailSubject: "Request - Genesis Connect",
      mailBody:
        "Name :\nCompany :\nIndustry :\nMain need :\nContext :\nGoals :\nBudget :\nTimeline :\nAdditional information :",
    },
    domains: {
      eyebrow: "Services",
      title: "One page per service area.",
      description: "Each area has a detailed page that is simple to browse and oriented toward action.",
      cta: "View service",
    },
    common: {
      discover: "Discover",
      deliverables: "Deliverables",
      audience: "Audience",
      process: "Process",
      faq: "FAQ",
      contactCta: "Request an audit",
    },
    services: [
      {
        slug: "creation-sites-internet",
        title: "Website creation",
        summary: "Showcase sites, professional websites, redesigns, maintenance and a solid SEO base.",
        problem:
          "When an online presence does not reflect the real level of the activity, a clearer, more credible and more effective base is needed.",
        deliverables: ["Showcase or corporate website", "UX/UI redesign", "Technical SEO base", "Maintenance and hosting"],
        audience: ["Small businesses", "Independents", "Associations", "Local brands"],
        process: [
          { title: "Framing", text: "Positioning, goals, site structure and conversion." },
          { title: "Design", text: "A clearer, premium and structured interface." },
          { title: "Launch", text: "Integration, performance, technical SEO and follow-up." },
        ],
        faq: [
          { question: "Is SEO included?", answer: "Yes, a clean SEO base is built in from the start." },
        ],
      },
      {
        slug: "developpement-web-applications",
        title: "Web development and applications",
        summary: "Business tools, automation, internal interfaces and custom platforms.",
        problem:
          "When existing tools slow the activity down, a custom product can simplify operations and the flow of information.",
        deliverables: ["Web application", "Automation", "Back office", "Internal process integration"],
        audience: ["Companies", "Growing organizations", "Operational teams"],
        process: [
          { title: "Analysis", text: "Understand flows, users and friction points." },
          { title: "Prototype", text: "Set a clear base before full execution." },
          { title: "Delivery", text: "Build by priorities and useful iterations." },
        ],
        faq: [
          { question: "Can we start from a vague need?", answer: "Yes. Framing is precisely there to clarify the real need." },
        ],
      },
      {
        slug: "depannage-informatique",
        title: "IT troubleshooting",
        summary: "Incident resolution, support, cleanup, recovery and fast assistance.",
        problem:
          "When a computer, software or environment blocks the activity, a pragmatic and reassuring intervention is needed.",
        deliverables: ["Incident diagnosis", "Service recovery", "Software cleanup", "User support"],
        audience: ["Small businesses", "Independents", "Associations"],
        process: [
          { title: "Diagnosis", text: "Identify the cause of the blockage and how critical it is." },
          { title: "Fix", text: "Resolve quickly with the most stable solution." },
          { title: "Prevention", text: "Put a few simple protections in place to avoid recurrence." },
        ],
        faq: [
          { question: "Do you work remotely?", answer: "Yes. When the context allows it, remote support is preferred." },
        ],
      },
      {
        slug: "maintenance-informatique",
        title: "IT maintenance",
        summary: "Preventive and corrective maintenance, updates and day-to-day stability.",
        problem:
          "When everything works only until the next incident, a more regular and anticipatory maintenance base is needed.",
        deliverables: ["Device follow-up", "Updates", "Stability checks", "Security baseline"],
        audience: ["Small businesses", "Small teams", "Local organizations"],
        process: [
          { title: "Assessment", text: "List weak points and working habits." },
          { title: "Routine", text: "Define light but regular maintenance." },
          { title: "Follow-up", text: "Adjust according to priorities and observed incidents." },
        ],
        faq: [
          { question: "Is it useful for a small organization?", answer: "Yes. Small structures often gain the most from avoiding interruptions." },
        ],
      },
      {
        slug: "cybersecurite",
        title: "Cybersecurity",
        summary: "Access protection, digital hygiene, backups and risk reduction.",
        problem:
          "When access, passwords, devices or habits are fragile, risk rises very quickly.",
        deliverables: ["Simple audit", "MFA and access", "Backup", "Awareness"],
        audience: ["Small businesses", "Founders", "Admin teams"],
        process: [
          { title: "Priorities", text: "Start with the most critical gaps." },
          { title: "Protection", text: "Put simple and effective safeguards in place." },
          { title: "Adoption", text: "Make good practices actually usable." },
        ],
        faq: [
          { question: "Do we need a large budget to start?", answer: "No. Many priority improvements are mainly a matter of method." },
        ],
      },
      {
        slug: "reseaux-wifi",
        title: "Networks and Wi-Fi",
        summary: "Network setup, Wi-Fi, coverage, security and stability.",
        problem:
          "When connectivity slows the activity or creates unstable areas, a cleaner and more reliable network base is needed.",
        deliverables: ["Network audit", "Wi-Fi setup", "Coverage optimization", "Minimum security"],
        audience: ["Offices", "Shops", "Small organizations", "Welcome spaces"],
        process: [
          { title: "Audit", text: "Observe coverage, configuration and usage." },
          { title: "Settings", text: "Correct the architecture and weak points." },
          { title: "Stabilization", text: "Check that it holds in real use." },
        ],
        faq: [
          { question: "Can you work on an existing setup?", answer: "Yes. Optimizing what already exists is one of the most common cases." },
        ],
      },
      {
        slug: "seo-visibilite-locale",
        title: "SEO and local visibility",
        summary: "Local SEO, Google Business Profile, structured content, local signals and better visibility.",
        problem:
          "When an activity is hard to find locally despite a strong offer, a clearer and more regular SEO base is needed.",
        deliverables: ["Technical SEO base", "Google Business Profile", "Clear pages", "FAQ and local structure"],
        audience: ["Shops", "Local providers", "Local founders", "Neighborhood organizations"],
        process: [
          { title: "Baseline", text: "Measure current visibility and gaps." },
          { title: "Foundations", text: "Fix structure, content and priority signals." },
          { title: "Reinforcement", text: "Improve local consistency and site readability." },
        ],
        faq: [
          { question: "Is Google Maps part of the work?", answer: "Yes. Local consistency also includes the listing and trust signals." },
        ],
      },
      {
        slug: "solutions-cloud",
        title: "Cloud solutions",
        summary: "Microsoft 365, Google Workspace, backup, collaboration and structure.",
        problem:
          "When files, emails and access rights are poorly organized, the cloud should become a tool for clarity, not confusion.",
        deliverables: ["Cloud organization", "Email", "Document sharing", "Backup and rights"],
        audience: ["Small teams", "Growing organizations", "Organized founders"],
        process: [
          { title: "Choice", text: "Select the right base for usage, tools and constraints." },
          { title: "Setup", text: "Configure accounts, files and access correctly." },
          { title: "Handover", text: "Make daily use simple for the team." },
        ],
        faq: [
          { question: "Microsoft 365 or Google Workspace?", answer: "The answer depends mainly on usage and how the team works." },
        ],
      },
      {
        slug: "experiences-3d",
        title: "3D experiences",
        summary: "Interactive worlds, immersive storytelling and advanced digital experiences.",
        problem:
          "When a project needs to stand out strongly, 3D and immersion can create a more memorable and distinctive presence.",
        deliverables: ["Experience direction", "Immersive scene", "Web integration", "Performance optimization"],
        audience: ["Brands", "Studios", "Premium launches", "High-desire projects"],
        process: [
          { title: "Concept", text: "Define the intended effect and the role of immersion." },
          { title: "Prototype", text: "Validate the visual and technical intention." },
          { title: "Integration", text: "Deliver a premium execution without sacrificing fluidity." },
        ],
        faq: [
          { question: "Can a site stay fast with 3D?", answer: "Yes, if 3D is treated as an identity lever rather than extra weight." },
        ],
      },
    ],
  },
  zh: {
    nav: {
      home: "首页",
      domaines: "服务",
      about: "关于",
      faq: "FAQ",
      contact: "联系",
      mainSite: "返回首页",
    },
    home: {
      eyebrow: "Genesis Connect",
      title: "更清晰、更结构化、更可执行的专业服务。",
      subtitle: "网站、开发、IT 支持与技术陪伴。",
      description:
        "Genesis Connect 为企业、创业者与组织提供网站建设、开发、IT 支持、本地 SEO、云协作、网络安全、网络配置与高级数字体验。",
      primaryCta: "申请诊断",
      secondaryCta: "查看服务",
      needsTitle: "覆盖的需求",
      needs: [
        { title: "可见度", text: "网站、改版、本地 SEO 与更清晰的品牌呈现。" },
        { title: "工具", text: "Web 应用、自动化与定制平台。" },
        { title: "IT", text: "故障处理、维护、云协作与日常技术组织。" },
        { title: "保护", text: "网络安全、备份与风险降低。" },
      ],
      servicesTitle: "服务领域",
      servicesLead: "每个领域都有独立说明页：问题、交付内容、适用对象与方法。",
      methodTitle: "工作方式",
      method: [
        { title: "诊断", text: "明确需求、限制与优先级。" },
        { title: "排序", text: "建立可执行、可理解的计划。" },
        { title: "执行", text: "以专业标准进行建设、配置或修复。" },
        { title: "跟进", text: "保持后续步骤清晰可控。" },
      ],
      faqTitle: "常见问题",
      faq: [
        {
          question: "如何开始提出需求？",
          answer: "请说明需求、背景与紧急程度。我们会回复清晰的范围说明与后续步骤。",
        },
        {
          question: "一个需求可以同时涉及网站、云与 IT 吗？",
          answer: "可以。相关的网站、技术与组织需求可以放在同一次沟通中，再整理成一份可读的计划。",
        },
        { question: "适合小企业吗？", answer: "适合，特别适合创业者、小团队与本地组织。" },
      ],
      finalTitle: "把真实需求交给一位清楚的对接人。",
      finalText: "请说明您的需求。我们会界定范围、明确对应服务，并提出可执行的行动计划。",
    },
    about: {
      eyebrow: "关于",
      title: "清楚了解 Genesis Connect 的服务内容。",
      description:
        "Genesis Connect 在此介绍网站、IT 与陪伴类服务。每一项内容都写得足够清楚，方便您判断是否符合当前需求。",
      valuesTitle: "这项服务的核心",
      values: [
        { title: "清晰", text: "每个页面都要帮助访客快速判断是否匹配需求。" },
        { title: "实用", text: "内容优先帮助决策，而不是只做展示。" },
        { title: "执行", text: "保持高级感，同时更重视结果与可落地性。" },
      ],
      approachTitle: "方法",
      approach: [
        "语言清楚、准确，并指向可执行的下一步。",
        "页面按问题、交付内容、适用对象与流程组织。",
        "通过联系页、结构化邮件与诊断请求完成沟通。",
      ],
    },
    faqPage: {
      eyebrow: "FAQ",
      title: "联系之前最重要的答案。",
      description: "聚焦说明服务内容与合作方式。",
    },
    contact: {
      eyebrow: "联系",
      title: "讨论您的技术、网站或组织需求。",
      description: "请补充有用的背景。我们会界定需求，并给出清晰的回复。",
      cards: [
        { title: "适合谁", text: "创业者、小企业、协会与本地组织。" },
        { title: "适合什么", text: "网站、IT、云、安全、SEO、自动化或混合需求。" },
        { title: "如何进行", text: "结构化邮件、优先级判断与清晰行动计划。" },
      ],
      emailCta: "发送需求",
      backToMain: "返回首页",
      mailSubject: "需求 - Genesis Connect",
      mailBody:
        "姓名：\n公司：\n行业：\n核心需求：\n背景：\n目标：\n预算：\n时间：\n补充信息：",
    },
    domains: {
      eyebrow: "服务",
      title: "每个服务领域都有独立页面。",
      description: "每个领域都有详细、清晰、便于浏览并指向行动的说明页。",
      cta: "查看服务",
    },
    common: {
      discover: "了解更多",
      deliverables: "交付内容",
      audience: "适合对象",
      process: "流程",
      faq: "FAQ",
      contactCta: "申请诊断",
    },
    services: [
      {
        slug: "creation-sites-internet",
        title: "网站建设",
        summary: "展示型网站、专业网站、改版、维护与扎实的 SEO 基础。",
        problem: "当线上形象无法体现业务真实水平时，需要一个更清晰、更可信、更有效的基础。",
        deliverables: ["展示型或企业网站", "UX/UI 改版", "技术 SEO 基础", "维护与托管"],
        audience: ["小微企业", "独立从业者", "协会", "本地品牌"],
        process: [
          { title: "梳理", text: "定位、目标、信息架构与转化。" },
          { title: "设计", text: "更清晰、更高级、更有结构的界面。" },
          { title: "上线", text: "集成、性能、技术 SEO 与跟进。" },
        ],
        faq: [{ question: "是否包含 SEO？", answer: "是的，从设计阶段就会纳入干净的 SEO 基础。" }],
      },
      {
        slug: "developpement-web-applications",
        title: "Web 开发与应用",
        summary: "业务工具、自动化、内部界面与定制平台。",
        problem: "当现有工具拖慢业务时，定制产品可以简化运营与信息流转。",
        deliverables: ["Web 应用", "自动化", "后台", "内部流程集成"],
        audience: ["企业", "成长中的组织", "运营团队"],
        process: [
          { title: "分析", text: "理解流程、用户与摩擦点。" },
          { title: "原型", text: "在完整执行前先建立清晰基础。" },
          { title: "交付", text: "按优先级与有效迭代推进。" },
        ],
        faq: [{ question: "可以从模糊需求开始吗？", answer: "可以，梳理阶段正是为了澄清真实需求。" }],
      },
      {
        slug: "depannage-informatique",
        title: "IT 故障处理",
        summary: "故障排查、协助、清理、恢复与快速支持。",
        problem: "当电脑、软件或环境阻塞业务时，需要务实且令人安心的处理。",
        deliverables: ["故障诊断", "恢复运行", "软件清理", "用户支持"],
        audience: ["小微企业", "独立从业者", "协会"],
        process: [
          { title: "诊断", text: "找出阻塞原因及其严重程度。" },
          { title: "修复", text: "用最稳定的方案尽快解决。" },
          { title: "预防", text: "落实简单防护，避免再次发生。" },
        ],
        faq: [{ question: "可以远程处理吗？", answer: "可以。在条件允许时，优先远程协助。" }],
      },
      {
        slug: "maintenance-informatique",
        title: "IT 维护",
        summary: "预防性与纠正性维护、更新与日常稳定。",
        problem: "如果系统只能撑到下一次故障，就需要更规律、更提前的维护基础。",
        deliverables: ["设备跟进", "更新", "稳定性检查", "安全基础"],
        audience: ["小微企业", "小团队", "本地组织"],
        process: [
          { title: "现状评估", text: "列出薄弱点与工作习惯。" },
          { title: "例行维护", text: "制定轻量但规律的维护。" },
          { title: "跟进", text: "根据优先级与已观察故障进行调整。" },
        ],
        faq: [{ question: "对小型组织有用吗？", answer: "有用。小型结构往往最能从减少中断中受益。" }],
      },
      {
        slug: "cybersecurite",
        title: "网络安全",
        summary: "访问保护、数字卫生、备份与风险降低。",
        problem: "当访问权限、密码、设备或习惯较脆弱时，风险会迅速上升。",
        deliverables: ["简易审计", "多因素认证与权限", "备份", "意识提升"],
        audience: ["小微企业", "创业者", "行政团队"],
        process: [
          { title: "优先级", text: "先处理最关键的缺口。" },
          { title: "防护", text: "落实简单有效的保护措施。" },
          { title: "落地", text: "让良好实践真正可执行。" },
        ],
        faq: [{ question: "开始是否需要高预算？", answer: "不需要。许多优先改进首先是方法问题。" }],
      },
      {
        slug: "reseaux-wifi",
        title: "网络与 Wi-Fi",
        summary: "网络配置、Wi-Fi、覆盖、安全与稳定。",
        problem: "当连接拖慢业务或出现不稳定区域时，需要更干净、更可靠的网络基础。",
        deliverables: ["网络审计", "Wi-Fi 配置", "覆盖优化", "基础安全"],
        audience: ["办公室", "商铺", "小型组织", "接待空间"],
        process: [
          { title: "审计", text: "观察覆盖、配置与使用情况。" },
          { title: "调整", text: "修正架构与薄弱点。" },
          { title: "稳定", text: "在真实使用中验证效果。" },
        ],
        faq: [{ question: "可以处理现有安装吗？", answer: "可以。优化现有环境是最常见的情况之一。" }],
      },
      {
        slug: "seo-visibilite-locale",
        title: "SEO 与本地可见度",
        summary: "本地 SEO、Google 商家资料、结构化内容、本地信号与更好的可见度。",
        problem: "当业务质量不错却难以被本地用户找到时，需要更清晰、更持续的 SEO 基础。",
        deliverables: ["技术 SEO 基础", "Google 商家资料", "清晰页面", "FAQ 与本地结构"],
        audience: ["商铺", "本地服务商", "本地创业者", "社区组织"],
        process: [
          { title: "起点评估", text: "衡量当前可见度与差距。" },
          { title: "基础建设", text: "修正结构、内容与优先信号。" },
          { title: "强化", text: "提升本地一致性与网站可读性。" },
        ],
        faq: [{ question: "Google Maps 是否包含在内？", answer: "是的。本地一致性也包括商家资料与信任信号。" }],
      },
      {
        slug: "solutions-cloud",
        title: "云解决方案",
        summary: "Microsoft 365、Google Workspace、备份、协作与结构化。",
        problem: "当文件、邮件与权限组织混乱时，云应当成为清晰工具，而不是新的混乱来源。",
        deliverables: ["云组织", "邮箱", "文档共享", "备份与权限"],
        audience: ["小团队", "成长中的组织", "有条理的创业者"],
        process: [
          { title: "选择", text: "根据用途、工具与限制选择合适基础。" },
          { title: "部署", text: "正确配置账户、文件与权限。" },
          { title: "交接", text: "让团队日常使用变得简单。" },
        ],
        faq: [{ question: "选 Microsoft 365 还是 Google Workspace？", answer: "主要取决于实际用途与团队工作方式。" }],
      },
      {
        slug: "experiences-3d",
        title: "3D 体验",
        summary: "互动世界、沉浸叙事与高级数字体验。",
        problem: "当项目需要明显差异化时，3D 与沉浸感可以带来更难忘、更独特的存在感。",
        deliverables: ["体验方向", "沉浸场景", "Web 集成", "性能优化"],
        audience: ["品牌", "工作室", "高端发布", "高期望项目"],
        process: [
          { title: "概念", text: "明确预期效果与沉浸感的位置。" },
          { title: "原型", text: "验证视觉与技术意图。" },
          { title: "集成", text: "在不牺牲流畅度的前提下完成高级执行。" },
        ],
        faq: [{ question: "加入 3D 后网站还能保持快速吗？", answer: "可以，前提是把 3D 当作识别杠杆，而不是额外负担。" }],
      },
    ],
  },
};

export function getServicesSiteContent(locale: string) {
  return content[getServicesLocale(locale)];
}

export function getServicesSiteService(locale: string, slug: string) {
  const site = getServicesSiteContent(locale);
  return site.services.find((service) => service.slug === slug);
}
