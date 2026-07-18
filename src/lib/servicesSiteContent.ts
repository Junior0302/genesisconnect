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
      about: "A propos",
      faq: "FAQ",
      contact: "Contact",
      mainSite: "Retour au studio",
    },
    home: {
      eyebrow: "Services",
      title: "Sites web premium et experiences 3D.",
      subtitle: "Deux expertises. Une meme exigence.",
      description:
        "Genesis Connect conçoit des sites internet haut de gamme et des experiences 3D immersives, penses pour des marques exigeantes.",
      primaryCta: "Demarrer un projet",
      secondaryCta: "Voir les domaines",
      needsTitle: "Pour qui",
      needs: [
        {
          title: "Presence digitale",
          text: "Un site vitrine ou corporate qui porte l'image, clarifie l'offre et convertit.",
        },
        {
          title: "Immersion",
          text: "Une experience 3D memorable pour lancer, raconter ou distinguer une marque.",
        },
        {
          title: "Exigence",
          text: "Design, narration et performance dans une execution soignee de bout en bout.",
        },
      ],
      servicesTitle: "Domaines",
      servicesLead: "Ce que nous concevons.",
      methodTitle: "Methode",
      method: [
        { title: "Cadrage", text: "Comprendre l'intention, l'audience et le niveau d'impact attendu." },
        { title: "Conception", text: "Direction artistique, structure, narration et prototype." },
        { title: "Production", text: "Developpement soigne, animation, 3D et optimisation." },
        { title: "Livraison", text: "Mise en ligne, affinage et transmission claire." },
      ],
      faqTitle: "FAQ",
      faq: [
        {
          question: "Quels services proposez-vous ?",
          answer: "Uniquement la creation de sites internet premium et les experiences 3D immersives.",
        },
        {
          question: "Travaillez-vous hors sites web et 3D ?",
          answer: "Non. Le studio se concentre uniquement sur les sites premium et les experiences 3D.",
        },
        {
          question: "Pouvez-vous combiner site et experience 3D ?",
          answer: "Oui. Beaucoup de projets melangent site premium et immersion 3D dans une meme presence.",
        },
      ],
      finalTitle: "Un site ou une experience qui laisse une empreinte.",
      finalText: "Parlez-nous de votre marque, de votre intention et du niveau d'immersion souhaite.",
    },
    about: {
      eyebrow: "A propos",
      title: "Un studio oriente web et immersion.",
      description:
        "Genesis Connect travaille l'image digitale avec precision : sites internet premium et experiences 3D. Moins de dispersion, plus d'impact.",
      valuesTitle: "Valeurs",
      values: [
        { title: "Clarte", text: "Chaque decision sert la lecture, l'emotion et la conversion." },
        { title: "Craft", text: "Design, mouvement et technologie sont traites avec le meme soin." },
        { title: "Presence", text: "Le resultat doit etre memorable, pas seulement fonctionnel." },
      ],
      approachTitle: "Approche",
      approach: [
        "Partir de l'intention de marque avant la technique.",
        "Concevoir des experiences lisibles, elegantes et performantes.",
        "Livrer un resultat durable, sans surcharge inutile.",
      ],
    },
    faqPage: {
      eyebrow: "FAQ",
      title: "Questions frequentes.",
      description: "Les reponses essentielles sur nos services sites et experiences 3D.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Parlons de votre site ou de votre experience 3D.",
      description:
        "Decrivez le projet, le ton, le delai et le niveau d'immersion souhaite. Nous revenons avec un cadrage clair.",
      cards: [
        { title: "Projet", text: "Site internet, experience 3D, ou les deux." },
        { title: "Intention", text: "Lancement, refonte, storytelling, presence premium." },
        { title: "Cadre", text: "Delais, budget estime et contraintes principales." },
      ],
      emailCta: "Ecrire a Genesis Connect",
      backToMain: "Retour au studio",
      mailSubject: "Projet site / experience 3D - Genesis Connect",
      mailBody:
        "Nom :\nEntreprise :\nProjet (site / 3D / les deux) :\nIntention :\nDelais :\nBudget estime :\nInformations complementaires :",
    },
    domains: {
      eyebrow: "Domaines",
      title: "Sites internet et experiences 3D.",
      description: "Deux expertises concentrees, sans dispersion.",
      cta: "Decouvrir",
    },
    common: {
      discover: "Decouvrir",
      deliverables: "Livrables",
      audience: "Pour qui",
      process: "Processus",
      faq: "FAQ",
      contactCta: "Discuter du projet",
    },
    services: [
      {
        slug: "creation-sites-internet",
        title: "Creation de sites internet",
        summary: "Sites vitrines et plateformes premium, penses pour l'image, la clarte et la performance.",
        problem:
          "Quand la presence en ligne ne porte plus la marque, mais ne fait que l'exposer, il faut une refonte ou une creation plus exigeante.",
        deliverables: [
          "Site vitrine ou corporate premium",
          "Direction artistique et UX",
          "Developpement soigne",
          "Base SEO technique",
        ],
        audience: ["Marques", "Studios", "Fondateurs", "Structures premium"],
        process: [
          { title: "Intention", text: "Clarifier le message, l'audience et le ton." },
          { title: "Design", text: "Composer une presence elegante et lisible." },
          { title: "Build", text: "Developper avec precision, fluidite et performance." },
        ],
        faq: [
          {
            question: "Faites-vous aussi le developpement ?",
            answer: "Oui. Design et developpement sont penses ensemble pour garder coherence et qualite.",
          },
          {
            question: "Un site peut-il integrer de la 3D ?",
            answer: "Oui, quand l'immersion sert vraiment la marque et reste performante.",
          },
        ],
      },
      {
        slug: "experiences-3d",
        title: "Experiences 3D",
        summary: "Univers immersifs, narration interactive et presence digitale memorable.",
        problem:
          "Quand un projet doit se differencier fortement, la 3D peut creer une empreinte bien plus forte qu'une page classique.",
        deliverables: [
          "Experience 3D immersive",
          "Narration et direction artistique",
          "Integration web performante",
          "Optimisation desktop / mobile",
        ],
        audience: ["Marques premium", "Lancements", "Campagnes", "Studios creatifs"],
        process: [
          { title: "Concept", text: "Definir l'emotion, le rythme et le monde a explorer." },
          { title: "Prototype", text: "Tester la narration, la camera et l'interaction." },
          { title: "Production", text: "Modeles, lumiere, animation et integration finale." },
        ],
        faq: [
          {
            question: "La 3D reste-t-elle fluide sur mobile ?",
            answer: "Oui, si elle est concue avec des contraintes de performance des le depart.",
          },
          {
            question: "Peut-elle vivre dans un site existant ?",
            answer: "Oui, en page dediee, en hero immersif ou en experience autonome.",
          },
        ],
      },
    ],
  },
  en: {
    nav: {
      home: "Home",
      domaines: "Domains",
      about: "About",
      faq: "FAQ",
      contact: "Contact",
      mainSite: "Back to studio",
    },
    home: {
      eyebrow: "Services",
      title: "Premium websites and 3D experiences.",
      subtitle: "Two crafts. One standard.",
      description:
        "Genesis Connect designs high-end websites and immersive 3D experiences for demanding brands.",
      primaryCta: "Start a project",
      secondaryCta: "View domains",
      needsTitle: "Who it is for",
      needs: [
        {
          title: "Digital presence",
          text: "A showcase or corporate site that carries the brand, clarifies the offer and converts.",
        },
        {
          title: "Immersion",
          text: "A memorable 3D experience to launch, narrate or distinguish a brand.",
        },
        {
          title: "Craft",
          text: "Design, storytelling and performance executed with care from end to end.",
        },
      ],
      servicesTitle: "Domains",
      servicesLead: "What we create.",
      methodTitle: "Method",
      method: [
        { title: "Framing", text: "Understand intent, audience and expected impact." },
        { title: "Design", text: "Art direction, structure, narrative and prototype." },
        { title: "Production", text: "Careful development, motion, 3D and optimization." },
        { title: "Delivery", text: "Launch, refinement and clear handoff." },
      ],
      faqTitle: "FAQ",
      faq: [
        {
          question: "Which services do you offer?",
          answer: "Only premium website creation and immersive 3D experiences.",
        },
        {
          question: "Do you work beyond websites and 3D?",
          answer: "No. The studio focuses only on premium websites and 3D experiences.",
        },
        {
          question: "Can a project combine website and 3D?",
          answer: "Yes. Many projects blend a premium site with immersive 3D in one presence.",
        },
      ],
      finalTitle: "A site or experience that leaves a mark.",
      finalText: "Tell us about your brand, your intent and the level of immersion you want.",
    },
    about: {
      eyebrow: "About",
      title: "A studio focused on web and immersion.",
      description:
        "Genesis Connect shapes digital presence with precision: premium websites and 3D experiences. Less scatter, more impact.",
      valuesTitle: "Values",
      values: [
        { title: "Clarity", text: "Every decision serves reading, emotion and conversion." },
        { title: "Craft", text: "Design, motion and technology receive the same care." },
        { title: "Presence", text: "The result should be memorable, not just functional." },
      ],
      approachTitle: "Approach",
      approach: [
        "Start from brand intent before technique.",
        "Design experiences that are readable, elegant and performant.",
        "Deliver lasting results without unnecessary noise.",
      ],
    },
    faqPage: {
      eyebrow: "FAQ",
      title: "Frequently asked questions.",
      description: "Essential answers about our website and 3D services.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's talk about your website or 3D experience.",
      description:
        "Describe the project, tone, timeline and immersion level. We reply with clear framing.",
      cards: [
        { title: "Project", text: "Website, 3D experience, or both." },
        { title: "Intent", text: "Launch, redesign, storytelling, premium presence." },
        { title: "Frame", text: "Timeline, estimated budget and main constraints." },
      ],
      emailCta: "Email Genesis Connect",
      backToMain: "Back to studio",
      mailSubject: "Website / 3D project - Genesis Connect",
      mailBody:
        "Name:\nCompany:\nProject (website / 3D / both):\nIntent:\nTimeline:\nEstimated budget:\nAdditional notes:",
    },
    domains: {
      eyebrow: "Domains",
      title: "Websites and 3D experiences.",
      description: "Two focused crafts. No dilution.",
      cta: "Discover",
    },
    common: {
      discover: "Discover",
      deliverables: "Deliverables",
      audience: "Audience",
      process: "Process",
      faq: "FAQ",
      contactCta: "Discuss the project",
    },
    services: [
      {
        slug: "creation-sites-internet",
        title: "Website creation",
        summary: "Premium showcase and corporate websites built for image, clarity and performance.",
        problem:
          "When an online presence no longer carries the brand and only exposes it, a more demanding redesign or creation is needed.",
        deliverables: [
          "Premium showcase or corporate site",
          "Art direction and UX",
          "Careful development",
          "Technical SEO foundation",
        ],
        audience: ["Brands", "Studios", "Founders", "Premium organizations"],
        process: [
          { title: "Intent", text: "Clarify message, audience and tone." },
          { title: "Design", text: "Compose an elegant, readable presence." },
          { title: "Build", text: "Develop with precision, fluidity and performance." },
        ],
        faq: [
          {
            question: "Do you also handle development?",
            answer: "Yes. Design and development are crafted together to keep coherence and quality.",
          },
          {
            question: "Can a website include 3D?",
            answer: "Yes, when immersion truly serves the brand and stays performant.",
          },
        ],
      },
      {
        slug: "experiences-3d",
        title: "3D experiences",
        summary: "Immersive worlds, interactive storytelling and memorable digital presence.",
        problem:
          "When a project needs strong differentiation, 3D can create a much deeper imprint than a classic page.",
        deliverables: [
          "Immersive 3D experience",
          "Narrative and art direction",
          "Performant web integration",
          "Desktop / mobile optimization",
        ],
        audience: ["Premium brands", "Launches", "Campaigns", "Creative studios"],
        process: [
          { title: "Concept", text: "Define emotion, pace and the world to explore." },
          { title: "Prototype", text: "Test narrative, camera and interaction." },
          { title: "Production", text: "Models, lighting, animation and final integration." },
        ],
        faq: [
          {
            question: "Does 3D stay smooth on mobile?",
            answer: "Yes, when performance constraints are designed in from the start.",
          },
          {
            question: "Can it live inside an existing site?",
            answer: "Yes, as a dedicated page, immersive hero or standalone experience.",
          },
        ],
      },
    ],
  },
  zh: {
    nav: {
      home: "首页",
      domaines: "领域",
      about: "关于",
      faq: "FAQ",
      contact: "联系",
      mainSite: "返回工作室",
    },
    home: {
      eyebrow: "服务",
      title: "高端网站与 3D 沉浸体验。",
      subtitle: "两项专长。同一标准。",
      description:
        "Genesis Connect 专注高端网站与沉浸式 3D 体验，服务高要求品牌。",
      primaryCta: "开始项目",
      secondaryCta: "查看领域",
      needsTitle: "适合谁",
      needs: [
        {
          title: "数字形象",
          text: "能承载品牌、澄清产品并促进转化的官网或品牌站。",
        },
        {
          title: "沉浸",
          text: "用于发布、叙事或建立差异的难忘 3D 体验。",
        },
        {
          title: "品质",
          text: "设计、叙事与性能自始至终精心执行。",
        },
      ],
      servicesTitle: "领域",
      servicesLead: "我们创造什么。",
      methodTitle: "方法",
      method: [
        { title: "定位", text: "明确意图、受众与期望影响。" },
        { title: "设计", text: "艺术方向、结构、叙事与原型。" },
        { title: "制作", text: "精细开发、动效、3D 与优化。" },
        { title: "交付", text: "上线、打磨与清晰交接。" },
      ],
      faqTitle: "FAQ",
      faq: [
        {
          question: "你们提供哪些服务？",
          answer: "仅提供高端网站建设与沉浸式 3D 体验。",
        },
        {
          question: "是否只做网站与 3D？",
          answer: "是。工作室只专注高端网站与沉浸式 3D 体验。",
        },
        {
          question: "网站和 3D 可以结合吗？",
          answer: "可以。许多项目会把高端网站与沉浸 3D 融为一体。",
        },
      ],
      finalTitle: "留下印记的网站或体验。",
      finalText: "告诉我们你的品牌、意图与期望的沉浸程度。",
    },
    about: {
      eyebrow: "关于",
      title: "专注网页与沉浸的工作室。",
      description:
        "Genesis Connect 以精准塑造数字形象：高端网站与 3D 体验。更少分散，更大影响。",
      valuesTitle: "价值",
      values: [
        { title: "清晰", text: "每个决定都服务于阅读、情感与转化。" },
        { title: "工艺", text: "设计、动效与技术同样用心。" },
        { title: "存在感", text: "结果应令人难忘，而不仅是可用。" },
      ],
      approachTitle: "方法",
      approach: [
        "先从品牌意图出发，再谈技术。",
        "设计可读、优雅且高性能的体验。",
        "交付可长久使用的结果，不堆叠无用噪音。",
      ],
    },
    faqPage: {
      eyebrow: "FAQ",
      title: "常见问题。",
      description: "关于网站与 3D 服务的关键回答。",
    },
    contact: {
      eyebrow: "联系",
      title: "聊聊你的网站或 3D 体验。",
      description: "描述项目、调性、时间与期望沉浸程度，我们会给出清晰框架。",
      cards: [
        { title: "项目", text: "网站、3D 体验，或两者结合。" },
        { title: "意图", text: "发布、改版、叙事、高端形象。" },
        { title: "框架", text: "时间、预算估算与主要限制。" },
      ],
      emailCta: "邮件联系 Genesis Connect",
      backToMain: "返回工作室",
      mailSubject: "网站 / 3D 项目 - Genesis Connect",
      mailBody:
        "姓名：\n公司：\n项目（网站 / 3D / 两者）：\n意图：\n时间：\n预算估算：\n补充信息：",
    },
    domains: {
      eyebrow: "领域",
      title: "网站与 3D 体验。",
      description: "两项专注专长，不分散。",
      cta: "了解",
    },
    common: {
      discover: "了解",
      deliverables: "交付内容",
      audience: "适合人群",
      process: "流程",
      faq: "FAQ",
      contactCta: "讨论项目",
    },
    services: [
      {
        slug: "creation-sites-internet",
        title: "网站建设",
        summary: "面向形象、清晰度与性能的高端官网与品牌站。",
        problem: "当线上形象不再承载品牌、只是勉强展示时，需要更有要求的建设或改版。",
        deliverables: ["高端官网或品牌站", "艺术方向与 UX", "精细开发", "技术 SEO 基础"],
        audience: ["品牌", "工作室", "创始人", "高端机构"],
        process: [
          { title: "意图", text: "明确信息、受众与调性。" },
          { title: "设计", text: "构建优雅可读的数字形象。" },
          { title: "实现", text: "以精度、流畅与性能完成开发。" },
        ],
        faq: [
          {
            question: "你们也负责开发吗？",
            answer: "是的。设计与开发一体推进，保证一致性与品质。",
          },
          {
            question: "网站可以融入 3D 吗？",
            answer: "可以，前提是沉浸真正服务品牌且保持性能。",
          },
        ],
      },
      {
        slug: "experiences-3d",
        title: "3D 体验",
        summary: "沉浸世界、互动叙事与令人难忘的数字存在。",
        problem: "当项目需要强烈差异化时，3D 能比普通页面留下更深印记。",
        deliverables: ["沉浸式 3D 体验", "叙事与艺术方向", "高性能网页集成", "桌面 / 移动优化"],
        audience: ["高端品牌", "发布会", "活动战役", "创意工作室"],
        process: [
          { title: "概念", text: "定义情绪、节奏与可探索世界。" },
          { title: "原型", text: "测试叙事、镜头与互动。" },
          { title: "制作", text: "模型、灯光、动画与最终集成。" },
        ],
        faq: [
          {
            question: "移动端也能保持流畅吗？",
            answer: "可以，只要从一开始就按性能约束设计。",
          },
          {
            question: "可以嵌入现有网站吗？",
            answer: "可以，作为独立页、沉浸英雄区或独立体验。",
          },
        ],
      },
    ],
  },
};

export function getServicesSiteContent(locale: string) {
  return content[getServicesLocale(locale)];
}

export function getServicesSiteService(locale: string, slug: string) {
  return getServicesSiteContent(locale).services.find((service) => service.slug === slug);
}
