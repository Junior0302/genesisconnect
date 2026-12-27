import type { SeoLocale } from "@/lib/seo";

export type JournalPost = {
  slug: string;
  date: string;
  citySlugs: string[];
  title: Record<SeoLocale, string>;
  description: Record<SeoLocale, string>;
  body: Record<SeoLocale, string[]>;
};

export const journalPosts: JournalPost[] = [
  {
    slug: "choisir-agence-web-paris",
    date: "2026-12-27",
    citySlugs: ["paris", "aubervilliers"],
    title: {
      fr: "Comment choisir une agence web à Paris sans se tromper de budget",
      en: "How to choose a web agency in Paris without the wrong budget",
      zh: "如何在巴黎选择网络代理并避免预算错配",
    },
    description: {
      fr: "Volumes de recherche, prix médians et questions à poser avant de signer un devis de site internet à Paris.",
      en: "Search demand, median prices and questions to ask before signing a Paris website quote.",
      zh: "签约巴黎网站报价前，需要了解的搜索需求、中位价格与关键问题。",
    },
    body: {
      fr: [
        "À Paris, « agence web Paris » représente environ 390 recherches par mois. Le pack Maps apparaît souvent avant les sites. Une entreprise qui cherche un prestataire compare donc la fiche Google, les avis, puis la page d’offre.",
        "Les prix publics ne racontent pas tous la même chose. Un site vitrine affiché tourne autour de 1 200 € en médiane. En agence, le prix facturé médian observé est plutôt 3 500 €, et 7 500 € pour un projet en Île-de-France. Un développement sur mesure monte beaucoup plus haut.",
        "Avant de signer, demandez ce qui est livré : pages, textes, SEO de départ, propriété du nom de domaine, maintenance. Un devis trop bas sans maintenance laisse souvent un site figé au bout d’un an.",
        "Genesis Connect Studio travaille depuis Aubervilliers pour des entreprises parisiennes. Le contact se fait par téléphone, WhatsApp ou formulaire, avec un budget projet clarifié dès le premier échange.",
      ],
      en: [
        "In Paris, “agence web Paris” is about 390 searches a month. The Maps pack often appears first, so buyers compare the Google listing, reviews, then the offer page.",
        "Public prices do not all describe the same market. Displayed showcase-site medians sit near €1,200. Agency billed medians are closer to €3,500, and €7,500 for an Île-de-France project.",
        "Before signing, ask what is delivered: pages, copy, starter SEO, domain ownership, maintenance.",
        "Genesis Connect Studio works from Aubervilliers for Paris businesses, by phone, WhatsApp or form.",
      ],
      zh: [
        "在巴黎，“agence web Paris”每月约390次搜索。地图结果通常先出现，客户会先比较Google商家、评价，再看服务页。",
        "公开标价并不相同。展示型网站中位标价约1200欧元，代理成交中位价更接近3500欧元，法兰西岛项目约7500欧元。",
        "签约前要问清交付内容：页面、文案、基础SEO、域名归属与维护。",
        "Genesis Connect Studio从欧贝维利耶服务巴黎企业，可通过电话、WhatsApp或表单联系。",
      ],
    },
  },
  {
    slug: "refonte-ancien-site-internet",
    date: "2026-12-27",
    citySlugs: ["paris", "pantin", "montreuil"],
    title: {
      fr: "Refondre un ancien site internet : par où commencer",
      en: "Redesigning an old website: where to start",
      zh: "改版旧网站：从哪里开始",
    },
    description: {
      fr: "Pourquoi une refonte part des URLs, des contenus et de la fiche Google, plutôt que d’une maquette neuve seule.",
      en: "Why a redesign starts from URLs, content and the Google listing, not from a new mockup alone.",
      zh: "为什么改版应从网址、内容与Google商家开始，而不是只做新视觉稿。",
    },
    body: {
      fr: [
        "Beaucoup d’entreprises ont déjà un site. Parmi les TPE et PME de 3 ans et plus, 79 % en disposent. Le besoin n’est donc pas toujours une première création. C’est souvent une refonte : site lent, plus adapté au mobile, ou invisible sur Google.",
        "Une refonte utile commence par l’inventaire : pages qui reçoivent encore des visites, formulaires, mentions légales, nom de domaine, hébergement. Changer toutes les URLs sans redirection fait perdre le peu de visibilité déjà acquise.",
        "Le prix médian facturé d’une refonte observé en agence est autour de 7 000 €. Un one-page à quelques centaines d’euros ne remplace pas un site de plusieurs pages avec contenus, SEO et suivi.",
        "Nous reprenons des sites existants, nous gardons ce qui fonctionne, et nous reconstruisons ce qui bloque le contact ou le référencement.",
      ],
      en: [
        "Many businesses already have a website. Among firms older than three years, 79% have one. The need is often a redesign: slow, weak on mobile, or invisible on Google.",
        "A useful redesign starts with an inventory: pages that still get visits, forms, legal notice, domain and hosting. Changing every URL without redirects loses existing visibility.",
        "The billed median for an agency redesign is around €7,000.",
        "We take over existing sites, keep what works, and rebuild what blocks contact or search.",
      ],
      zh: [
        "许多企业已经有网站。成立三年以上的小微企业中，79%拥有网站。需求往往是改版：速度慢、移动端差，或在Google上不可见。",
        "有效改版从盘点开始：仍有访问的页面、表单、法律声明、域名与主机。随意更换网址且不做跳转，会丢掉已有曝光。",
        "代理改版成交中位价约7000欧元。",
        "我们接手现有网站，保留有效部分，重建阻碍联系或搜索的部分。",
      ],
    },
  },
  {
    slug: "maintenance-informatique-pme-93",
    date: "2026-12-27",
    citySlugs: ["aubervilliers", "saint-denis", "la-courneuve", "bobigny"],
    title: {
      fr: "Maintenance informatique pour une PME en Seine-Saint-Denis",
      en: "IT maintenance for an SME in Seine-Saint-Denis",
      zh: "塞纳-圣但尼省中小企业IT维护",
    },
    description: {
      fr: "Ce qu’une petite entreprise du 93 peut attendre d’un suivi informatique : postes, sauvegardes, messagerie et délais.",
      en: "What a small Seine-Saint-Denis business can expect from IT follow-up: computers, backups, email and response times.",
      zh: "93省小企业可期待的IT跟进：电脑、备份、邮箱与响应时间。",
    },
    body: {
      fr: [
        "« Maintenance informatique » représente environ 1 900 recherches par mois en France. En local, la requête devient « maintenance informatique Paris » ou le nom de la commune. Search Console du site Genesis a déjà montré « maintenance informatique pme », sans clic : la page doit donc répondre clairement.",
        "Pour une PME, la maintenance utile couvre les postes, les mises à jour, les sauvegardes, la messagerie Microsoft 365 ou Google Workspace, et un délai de rappel. Le dépannage grand public, virus ou réparation de PC personnel, n’est pas le même métier.",
        "Depuis Aubervilliers, nous suivons des entreprises de Saint-Denis, La Courneuve, Bobigny et Paris nord. Le premier échange sert à lister le parc, les accès et les urgences.",
      ],
      en: [
        "“Maintenance informatique” is about 1,900 searches a month in France. Locally, the query becomes the city name. The page must answer clearly.",
        "For an SME, useful maintenance covers computers, updates, backups, Microsoft 365 or Google Workspace, and a callback delay.",
        "From Aubervilliers, we support businesses in Saint-Denis, La Courneuve, Bobigny and north Paris.",
      ],
      zh: [
        "“Maintenance informatique”在法国每月约1900次搜索。到了本地，查询会变成城市名。页面必须清楚回答。",
        "对中小企业，有效维护包括电脑、更新、备份、Microsoft 365或Google Workspace，以及回电时限。",
        "我们从欧贝维利耶服务圣但尼、拉库尔讷沃、博比尼与巴黎北部企业。",
      ],
    },
  },
  {
    slug: "seo-local-fiche-google",
    date: "2026-12-27",
    citySlugs: ["aubervilliers", "paris", "saint-denis"],
    title: {
      fr: "SEO local : pourquoi la fiche Google compte autant que le site",
      en: "Local SEO: why the Google listing matters as much as the site",
      zh: "本地SEO：为什么Google商家与网站同样重要",
    },
    description: {
      fr: "Nom, adresse, téléphone, horaires et pages ville : les bases pour apparaître dans le pack local.",
      en: "Name, address, phone, hours and city pages: the basics for the local pack.",
      zh: "名称、地址、电话、营业时间与城市页：进入本地结果的基础。",
    },
    body: {
      fr: [
        "Sur les recherches locales, Google montre souvent trois fiches avant les sites. Si le nom, le téléphone ou les horaires diffèrent entre le site, PagesJaunes et la fiche Google, la confiance baisse.",
        "Genesis Connect Studio publie le même contact partout : 12 rue Henri Murger, 93300 Aubervilliers, 07 76 10 31 57, contact@genesisconnectstudio.com, lundi–vendredi 09:00–19:00. Les pages ville servent à relier chaque commune à cette fiche, sans créer une fausse adresse.",
        "Le SEO local avance en semaines, pas en heures. Les communes du 93, avec moins de concurrence nommée, peuvent entrer plus vite dans le top 3 que « agence web Paris ».",
      ],
      en: [
        "On local searches, Google often shows three listings before websites. If name, phone or hours differ across the site, directories and Google, trust drops.",
        "Genesis Connect Studio publishes the same contact everywhere: 12 rue Henri Murger, 93300 Aubervilliers, 07 76 10 31 57, Monday–Friday 09:00–19:00. City pages connect each town to that listing, without inventing an address.",
        "Local SEO moves in weeks, not hours. Towns in the 93 can enter the top 3 faster than “agence web Paris”.",
      ],
      zh: [
        "本地搜索中，Google常先显示三家商家。如果网站、黄页与Google上的名称、电话或营业时间不一致，信任会下降。",
        "Genesis Connect Studio在各处公布同一联系方式：93300 Aubervilliers，07 76 10 31 57。城市页把各市镇连到这一商家，不虚构地址。",
        "本地SEO以周计，不以小时计。93省城市比“agence web Paris”更容易更快进入前三。",
      ],
    },
  },
  {
    slug: "creation-site-internet-montreuil",
    date: "2026-12-27",
    citySlugs: ["montreuil", "paris"],
    title: {
      fr: "Créer un site internet à Montreuil : ce que cherchent vraiment les clients",
      en: "Building a website in Montreuil: what clients actually search",
      zh: "在蒙特勒伊建站：客户真正搜索什么",
    },
    description: {
      fr: "Montreuil a un volume mesurable sur la création de site. Voici comment une page locale doit y répondre.",
      en: "Montreuil has measurable website-creation demand. Here is how a local page should answer it.",
      zh: "蒙特勒伊的建站搜索量可测量。本地页面应如何回应。",
    },
    body: {
      fr: [
        "« Création site internet Montreuil » tourne autour de 50 recherches par mois. C’est moins que Paris, et c’est justement pour cela qu’une page dédiée peut remonter plus vite.",
        "Les clients de Montreuil cherchent souvent un prestataire de quartier : Bas-Montreuil, Croix-de-Chavaux, proximité de Paris 20. Le site doit montrer le métier, des preuves, et un contact immédiat.",
        "Nous relions la page Montreuil aux pages Paris, Pantin et au journal, pour que Google et les visiteurs comprennent la zone réelle d’intervention depuis Aubervilliers.",
      ],
      en: [
        "“Création site internet Montreuil” is about 50 searches a month. That is less than Paris, which is why a dedicated page can rise faster.",
        "Montreuil clients often look for a neighbourhood provider. The site should show the trade, proof, and immediate contact.",
        "We link the Montreuil page to Paris, Pantin and the journal so the real service area from Aubervilliers is clear.",
      ],
      zh: [
        "“Création site internet Montreuil”每月约50次搜索。少于巴黎，因此独立页面可能更快上升。",
        "蒙特勒伊客户常找街区服务商。网站应展示行业、证明与即时联系。",
        "我们将蒙特勒伊页连接到巴黎、庞坦与日志，说明从欧贝维利耶出发的真实服务范围。",
      ],
    },
  },
  {
    slug: "site-internet-strasbourg-alsace",
    date: "2026-12-27",
    citySlugs: ["strasbourg", "colmar", "mulhouse"],
    title: {
      fr: "Site internet à Strasbourg : demande réelle, travail à distance",
      en: "A website in Strasbourg: real demand, remote delivery",
      zh: "斯特拉斯堡网站：真实需求，远程交付",
    },
    description: {
      fr: "Strasbourg a un volume web élevé. Genesis Connect y intervient à distance depuis Aubervilliers, sans fausse adresse locale.",
      en: "Strasbourg has high web demand. Genesis Connect serves it remotely from Aubervilliers, without a fake local address.",
      zh: "斯特拉斯堡网站需求较高。Genesis Connect从欧贝维利耶远程服务，不虚构本地地址。",
    },
    body: {
      fr: [
        "« Création site internet Strasbourg » représente environ 880 recherches par mois, et « agence web Strasbourg » entre 500 et 1 300. C’est l’un des plus gros volumes hors Paris parmi les villes déjà citées sur le site.",
        "Le studio n’est pas à Strasbourg. Le travail se fait à distance : brief, maquette, mise en ligne, SEO. Une page Strasbourg honnête dit cela clairement, au lieu d’inventer un bureau alsacien.",
        "Les besoins fréquents : site vitrine, parfois bilingue, fiche Google, et reprise d’un ancien site. Colmar et Mulhouse suivent la même organisation à distance.",
      ],
      en: [
        "“Création site internet Strasbourg” is about 880 searches a month. It is one of the strongest volumes outside Paris among cities already named on the site.",
        "The studio is not in Strasbourg. Work is remote: brief, design, launch, SEO. An honest Strasbourg page says so, instead of inventing an Alsace office.",
        "Frequent needs: showcase site, sometimes bilingual, Google listing, and taking over an old site.",
      ],
      zh: [
        "“Création site internet Strasbourg”每月约880次搜索，是网站已提及城市中巴黎以外较强的需求之一。",
        "工作室不在斯特拉斯堡。工作远程完成：需求、设计、上线、SEO。诚实的斯特拉斯堡页面会写明这一点。",
        "常见需求：展示网站、有时双语、Google商家，以及接手旧站。",
      ],
    },
  },
  {
    slug: "instagram-seo-fiche-locale",
    date: "2026-12-27",
    citySlugs: ["aubervilliers", "paris"],
    title: {
      fr: "Instagram et SEO local : le même nom, le même téléphone, le même site",
      en: "Instagram and local SEO: same name, same phone, same website",
      zh: "Instagram与本地SEO：同一名称、电话与网站",
    },
    description: {
      fr: "Pourquoi le compte Instagram doit reprendre le NAP du studio, le lien du site et les villes réellement servies.",
      en: "Why the Instagram account must reuse the studio NAP, the website link and the cities actually served.",
      zh: "为什么Instagram账号必须沿用工作室NAP、网站链接与真实服务城市。",
    },
    body: {
      fr: [
        "Instagram n’est pas un annuaire, mais Google et les clients recoupent le nom, le téléphone et le site. Le compte Genesis Connect Studio est @genesisconnect_studio. La bio cite Aubervilliers, genesisconnectstudio.com et le 07 76 10 31 57.",
        "Un compte utile publie des preuves : avant/après de site, zone d’intervention, horaires. Les hashtags seuls ne font pas remonter une fiche Google. Ce qui compte, c’est la cohérence avec le site, PagesJaunes et la fiche Google.",
        "Les pages villes et ce journal donnent à Instagram une destination claire. Un post Montreuil ou Strasbourg doit renvoyer vers la page ville correspondante, pas seulement vers l’accueil.",
      ],
      en: [
        "Instagram is not a directory, but Google and clients cross-check name, phone and website. The account is @genesisconnect_studio, with Aubervilliers, the site and 07 76 10 31 57 in the bio.",
        "A useful account publishes proof: site before/after, service area, hours. Hashtags alone do not lift a Google listing. Consistency with the site and directories matters more.",
        "City pages and this journal give Instagram a clear destination. A Montreuil or Strasbourg post should point to the matching city page.",
      ],
      zh: [
        "Instagram不是黄页，但Google与客户会核对名称、电话与网站。账号是@genesisconnect_studio，简介含欧贝维利耶、网站与07 76 10 31 57。",
        "有用账号发布证据：网站前后对比、服务范围、营业时间。仅靠标签无法提升Google商家。与网站和黄页保持一致更重要。",
        "城市页与本日志给Instagram明确落地页。蒙特勒伊或斯特拉斯堡帖子应指向对应城市页。",
      ],
    },
  },
  {
    slug: "creation-site-internet-vincennes-creteil",
    date: "2026-12-27",
    citySlugs: ["vincennes", "creteil", "montreuil"],
    title: {
      fr: "Site internet à Vincennes et Créteil : pages locales, contact unique",
      en: "Websites in Vincennes and Créteil: local pages, one contact",
      zh: "万塞讷与克雷泰伊网站：本地页面，统一联系",
    },
    description: {
      fr: "Comment servir le Val-de-Marne depuis Aubervilliers sans inventer une adresse locale.",
      en: "How to serve Val-de-Marne from Aubervilliers without inventing a local address.",
      zh: "如何从欧贝维利耶服务马恩河谷省，而不虚构本地地址。",
    },
    body: {
      fr: [
        "Vincennes et Créteil ont des recherches plus précises que Paris : cabinet, commerce, prise de rendez-vous. Une page dédiée peut donc être plus lisible qu’une page Paris trop large.",
        "Le studio reste au 12 rue Henri Murger, 93300 Aubervilliers. Les pages Vincennes et Créteil le disent clairement. Inventer une adresse dans le 94 ferait perdre la cohérence NAP.",
        "Le contact reste le 07 76 10 31 57, WhatsApp, Instagram et le formulaire. Les pages se relient à Montreuil et Paris pour montrer le bassin réel d’intervention.",
      ],
      en: [
        "Vincennes and Créteil searches are more specific than Paris. A dedicated page can be clearer than a broad Paris page.",
        "The studio stays at 12 rue Henri Murger, 93300 Aubervilliers. The Vincennes and Créteil pages say so. Inventing a Val-de-Marne address would break NAP consistency.",
        "Contact stays 07 76 10 31 57, WhatsApp, Instagram and the form.",
      ],
      zh: [
        "万塞讷与克雷泰伊的搜索比巴黎更具体。独立页面比过宽的巴黎页更清楚。",
        "工作室仍在欧贝维利耶12 rue Henri Murger。虚构94省地址会破坏NAP一致性。",
        "联系方式仍是07 76 10 31 57、WhatsApp、Instagram与表单。",
      ],
    },
  },
];

export const journalSlugs = journalPosts.map((post) => post.slug);

export function getJournalPost(slug: string) {
  return journalPosts.find((post) => post.slug === slug);
}

export function getJournalCopy(post: JournalPost, locale: string) {
  const safeLocale: SeoLocale =
    locale === "en" || locale === "zh" ? locale : "fr";
  return {
    locale: safeLocale,
    title: post.title[safeLocale],
    description: post.description[safeLocale],
    body: post.body[safeLocale],
  };
}
