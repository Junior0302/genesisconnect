import type { SeoLocale } from "@/lib/seo";

export type CityPage = {
  slug: string;
  name: string;
  postalCode: string;
  department: string;
  region: "idf" | "alsace" | "hdf";
  nearby: string[];
  title: Record<SeoLocale, string>;
  description: Record<SeoLocale, string>;
  intro: Record<SeoLocale, string>;
  localFocus: Record<SeoLocale, string>;
  searches: Record<SeoLocale, string[]>;
};

export const cityPages: CityPage[] = [
  {
    slug: "aubervilliers",
    name: "Aubervilliers",
    postalCode: "93300",
    department: "Seine-Saint-Denis",
    region: "idf",
    nearby: ["paris", "saint-denis", "pantin", "la-courneuve"],
    title: {
      fr: "Agence web et informatique à Aubervilliers | Genesis Connect Studio",
      en: "Web studio and IT support in Aubervilliers | Genesis Connect Studio",
      zh: "欧贝维利耶网站与IT服务 | Genesis Connect Studio",
    },
    description: {
      fr: "Studio à Aubervilliers (93300) : création de site internet, SEO local, maintenance informatique et cybersécurité pour les entreprises du 93 et de Paris.",
      en: "Studio in Aubervilliers (93300): websites, local SEO, IT maintenance and cybersecurity for businesses in Seine-Saint-Denis and Paris.",
      zh: "工作室位于欧贝维利耶（93300）：网站建设、本地SEO、IT维护与网络安全，服务93省与巴黎企业。",
    },
    intro: {
      fr: "Genesis Connect Studio est installé à Aubervilliers. C’est ici que nous recevons les briefs, que nous maintenons les sites et que nous intervenons sur le parc informatique des entreprises locales.",
      en: "Genesis Connect Studio is based in Aubervilliers. This is where briefs are handled, websites are maintained, and local business IT is supported.",
      zh: "Genesis Connect Studio位于欧贝维利耶。我们在此对接需求、维护网站，并为本地企业提供IT支持。",
    },
    localFocus: {
      fr: "À Aubervilliers, beaucoup d’entreprises travaillent autour des Quatre-Chemins, du commerce de gros et du Campus Condorcet. Un site utile ici doit montrer le contact rapide, les horaires, la zone d’intervention et une fiche Google alignée sur le 93300. Nous créons ou reprenons ces sites, et nous suivons aussi le parc informatique local, sans copier une page Paris.",
      en: "In Aubervilliers, many firms work around Quatre-Chemins, wholesale trade and Campus Condorcet. A useful site here shows fast contact, hours, service area and a Google listing aligned with 93300. We build pages for local queries without copying a Paris page.",
      zh: "在欧贝维利耶，许多企业围绕Quatre-Chemins、批发贸易与Campus Condorcet运转。实用网站需要清晰联系方式、营业时间、服务范围，以及与93300一致的Google商家信息。",
    },
    searches: {
      fr: [
        "création site internet Aubervilliers",
        "agence web Aubervilliers",
        "maintenance informatique Aubervilliers",
        "dépannage informatique 93300",
      ],
      en: [
        "website creation Aubervilliers",
        "web agency Aubervilliers",
        "IT maintenance Aubervilliers",
      ],
      zh: ["欧贝维利耶网站建设", "欧贝维利耶IT维护"],
    },
  },
  {
    slug: "paris",
    name: "Paris",
    postalCode: "Paris",
    department: "Paris",
    region: "idf",
    nearby: ["aubervilliers", "saint-denis", "pantin", "montreuil"],
    title: {
      fr: "Création de site internet et SEO à Paris | Genesis Connect Studio",
      en: "Website creation and SEO in Paris | Genesis Connect Studio",
      zh: "巴黎网站建设与SEO | Genesis Connect Studio",
    },
    description: {
      fr: "Création de site, refonte, SEO local et maintenance pour les entreprises parisiennes, depuis le studio d’Aubervilliers, aux portes de Paris.",
      en: "Website creation, redesign, local SEO and maintenance for Paris businesses, from the Aubervilliers studio at the edge of Paris.",
      zh: "为巴黎企业提供网站建设、改版、本地SEO与维护，工作室位于巴黎门口的欧贝维利耶。",
    },
    intro: {
      fr: "Paris concentre la demande de création, de refonte et de SEO local. Nous intervenons pour des structures parisiennes depuis Aubervilliers, sans inventer une adresse parisienne. Les arrondissements du nord et de l’est, proches du studio, sont les plus simples à suivre.",
      en: "Paris concentrates demand for website creation, redesigns and local SEO. We serve Paris businesses from Aubervilliers, without inventing a Paris street address. Northern and eastern arrondissements, close to the studio, are the easiest to follow.",
      zh: "巴黎集中了建站、改版与本地SEO需求。我们从欧贝维利耶服务巴黎企业，不虚构巴黎街道地址。靠近工作室的北部与东部城区最便于跟进。",
    },
    localFocus: {
      fr: "À Paris, le pack Maps sort avant le reste, et les fiches concurrentes ont souvent des dizaines d’avis. Une page Paris doit donc être précise : type de site, délai, budget réaliste, et lien vers le contact. Nous ciblons aussi la refonte d’anciens sites, le SEO local et la maintenance, pas seulement la création. Les arrondissements du nord et de l’est, proches du studio, sont les plus simples à suivre.",
      en: "In Paris, the Maps pack appears first and competing listings often have dozens of reviews. A Paris page must be precise: site type, timeline, realistic budget, and a clear contact path. We also cover redesigns, local SEO and maintenance.",
      zh: "在巴黎，地图结果通常排在前面。巴黎页面需要写清网站类型、周期、合理预算和联系方式。我们也做旧站改版、本地SEO与维护。",
    },
    searches: {
      fr: [
        "création site internet Paris",
        "agence web Paris",
        "refonte site internet Paris",
        "SEO local Paris",
      ],
      en: ["website creation Paris", "web agency Paris", "local SEO Paris"],
      zh: ["巴黎网站建设", "巴黎网络代理", "巴黎本地SEO"],
    },
  },
  {
    slug: "saint-denis",
    name: "Saint-Denis",
    postalCode: "93200",
    department: "Seine-Saint-Denis",
    region: "idf",
    nearby: ["aubervilliers", "paris", "saint-ouen", "la-courneuve"],
    title: {
      fr: "Site internet et informatique à Saint-Denis | Genesis Connect Studio",
      en: "Websites and IT support in Saint-Denis | Genesis Connect Studio",
      zh: "圣但尼网站与IT服务 | Genesis Connect Studio",
    },
    description: {
      fr: "Création de site, SEO local et maintenance informatique pour les entreprises de Saint-Denis, de la Plaine et du centre-ville, depuis Aubervilliers.",
      en: "Websites, local SEO and IT maintenance for Saint-Denis businesses, from nearby Aubervilliers.",
      zh: "为圣但尼企业提供网站、本地SEO与IT维护，工作室位于邻近的欧贝维利耶。",
    },
    intro: {
      fr: "Saint-Denis mélange un centre commerçant autour de la basilique et un quartier d’affaires à la Plaine. Les recherches locales portent souvent sur un métier plus la ville, pas sur le département.",
      en: "Saint-Denis combines a trading centre around the basilica and a business district at La Plaine. Local searches usually name the trade and the city.",
      zh: "圣但尼既有大教堂周边商业中心，也有平原商务区。本地搜索通常是行业加城市名。",
    },
    localFocus: {
      fr: "Pour une entreprise de Saint-Denis, le site doit dire où l’on intervient, comment venir depuis Pleyel ou la ligne 13, et comment joindre quelqu’un. Nous créons ou reprenons des sites pour commerces, cabinets et PME, puis nous tenons la fiche Google et les pages locales. Le studio d’Aubervilliers est à quelques minutes, ce qui permet un rendez-vous ou une intervention sur site.",
      en: "A Saint-Denis business site should say where you work, how to arrive from Pleyel or line 13, and how to reach someone. We create or take over sites, then keep the Google listing and local pages aligned.",
      zh: "圣但尼企业网站应说明服务范围、如何从Pleyel或13号线到达，以及如何联系。我们创建或接手网站，并保持Google商家与本地页面一致。",
    },
    searches: {
      fr: [
        "création site internet Saint-Denis",
        "agence web Saint-Denis",
        "maintenance informatique Saint-Denis",
      ],
      en: ["website Saint-Denis", "IT support Saint-Denis"],
      zh: ["圣但尼网站建设", "圣但尼IT维护"],
    },
  },
  {
    slug: "pantin",
    name: "Pantin",
    postalCode: "93500",
    department: "Seine-Saint-Denis",
    region: "idf",
    nearby: ["aubervilliers", "paris", "montreuil", "bobigny"],
    title: {
      fr: "Site internet et SEO pour les entreprises de Pantin | Genesis Connect Studio",
      en: "Websites and SEO for Pantin businesses | Genesis Connect Studio",
      zh: "庞坦网站、SEO与IT | Genesis Connect Studio",
    },
    description: {
      fr: "Sites internet, refonte et SEO local pour les entreprises de Pantin, le long du canal de l’Ourcq, depuis le studio d’Aubervilliers.",
      en: "Websites, redesigns and local SEO for Pantin businesses along the Ourcq canal, from the Aubervilliers studio.",
      zh: "为庞坦乌尔克运河沿线企业提供网站、改版与本地SEO。",
    },
    intro: {
      fr: "Pantin accueille des agences, des ateliers et des commerces autour du canal. L’image du site compte autant que le référencement local.",
      en: "Pantin hosts agencies, workshops and shops around the canal. Site image matters as much as local search.",
      zh: "庞坦运河周边有许多代理公司、工作室与商店。网站形象与本地搜索同样重要。",
    },
    localFocus: {
      fr: "À Pantin, un site trop générique se noie. Nous travaillons l’identité, les pages services, le contact mobile et le SEO local vers Paris 19, Aubervilliers et Montreuil. Pour un ancien site WordPress ou Wix, la refonte commence par l’existant : contenus, URLs, fiche Google. L’objectif est d’être trouvé par un client de Pantin qui cherche un site clair et un contact réel.",
      en: "In Pantin, a generic site disappears. We work on identity, service pages, mobile contact and local SEO toward Paris 19, Aubervilliers and Montreuil. Redesigns start from the existing URLs and Google listing.",
      zh: "在庞坦，过于普通的网站很难被看见。我们处理品牌形象、服务页、移动联系与本地SEO，改版从现有网址和Google商家开始。",
    },
    searches: {
      fr: [
        "création site internet Pantin",
        "agence web Pantin",
        "refonte site Pantin",
      ],
      en: ["website Pantin", "web agency Pantin"],
      zh: ["庞坦网站建设", "庞坦网络代理"],
    },
  },
  {
    slug: "montreuil",
    name: "Montreuil",
    postalCode: "93100",
    department: "Seine-Saint-Denis",
    region: "idf",
    nearby: ["paris", "pantin", "aubervilliers", "vincennes"],
    title: {
      fr: "Création de site internet à Montreuil | Genesis Connect Studio",
      en: "Website creation in Montreuil | Genesis Connect Studio",
      zh: "蒙特勒伊网站建设 | Genesis Connect Studio",
    },
    description: {
      fr: "Sites vitrines, refonte et SEO local pour artisans, commerces et studios de Montreuil, du Bas-Montreuil à Croix-de-Chavaux.",
      en: "Showcase sites, redesigns and local SEO for Montreuil craftsmen, shops and studios.",
      zh: "为蒙特勒伊手工业者、商店与工作室提供展示网站、改版与本地SEO。",
    },
    intro: {
      fr: "À Montreuil, les clients cherchent souvent un prestataire de proximité, quartier par quartier : Bas-Montreuil, Croix-de-Chavaux, ateliers d’artisans.",
      en: "In Montreuil, clients often look for a nearby provider, neighbourhood by neighbourhood: Bas-Montreuil, Croix-de-Chavaux, craft workshops.",
      zh: "在蒙特勒伊，客户常按街区寻找附近服务商：下蒙特勒伊、Croix-de-Chavaux与手工作坊。",
    },
    localFocus: {
      fr: "À Montreuil, le Bas-Montreuil, Croix-de-Chavaux et les ateliers d’artisans n’ont pas le même besoin. Un site local doit montrer le métier, le quartier, les avis et un contact immédiat. Nous créons des sites, reprenons d’anciennes versions, et travaillons la fiche Google. Paris 20 et Vincennes sont dans le même bassin de recherche.",
      en: "In Montreuil, Bas-Montreuil, Croix-de-Chavaux and craft workshops do not share the same needs. A local site should show the trade, neighbourhood, reviews and immediate contact.",
      zh: "蒙特勒伊不同街区需求不同。本地网站应展示行业、街区、评价与即时联系。",
    },
    searches: {
      fr: [
        "création site internet Montreuil",
        "agence web Montreuil",
        "webmaster Montreuil",
      ],
      en: ["website creation Montreuil", "web agency Montreuil"],
      zh: ["蒙特勒伊网站建设"],
    },
  },
  {
    slug: "saint-ouen",
    name: "Saint-Ouen-sur-Seine",
    postalCode: "93400",
    department: "Seine-Saint-Denis",
    region: "idf",
    nearby: ["saint-denis", "paris", "aubervilliers"],
    title: {
      fr: "Site internet et SEO à Saint-Ouen | Genesis Connect Studio",
      en: "Websites and SEO in Saint-Ouen | Genesis Connect Studio",
      zh: "圣旺网站与SEO | Genesis Connect Studio",
    },
    description: {
      fr: "Création de site, refonte et visibilité locale pour commerces, bureaux et indépendants de Saint-Ouen-sur-Seine.",
      en: "Website creation, redesign and local visibility for Saint-Ouen shops, offices and independents.",
      zh: "为圣旺商店、办公室与独立从业者提供网站、改版与本地曝光。",
    },
    intro: {
      fr: "Saint-Ouen mêle le marché aux puces, de nouveaux bureaux et des commerces de proximité. Les horaires, le stock et le contact doivent être lisibles tout de suite.",
      en: "Saint-Ouen mixes the flea market, new offices and local shops. Hours, offer and contact must be readable immediately.",
      zh: "圣旺结合跳蚤市场、新办公区与社区商业。营业时间、服务与联系方式必须一目了然。",
    },
    localFocus: {
      fr: "Un site à Saint-Ouen doit servir à la fois le client de passage et la recherche Google « près de chez moi ». Nous structurons les pages, le SEO local et la fiche Google, puis nous pouvons reprendre un ancien site trop lent ou plus à jour. Le studio d’Aubervilliers couvre Saint-Ouen, Saint-Denis et Paris 18.",
      en: "A Saint-Ouen site must serve both walk-in clients and “near me” searches. We structure pages, local SEO and the Google listing, and can take over an outdated site.",
      zh: "圣旺网站需同时服务到店客户与“附近”搜索。我们整理页面、本地SEO与Google商家，也可接手过时网站。",
    },
    searches: {
      fr: [
        "création site internet Saint-Ouen",
        "agence web Saint-Ouen",
        "référencement Saint-Ouen",
      ],
      en: ["website Saint-Ouen", "SEO Saint-Ouen"],
      zh: ["圣旺网站建设"],
    },
  },
  {
    slug: "la-courneuve",
    name: "La Courneuve",
    postalCode: "93120",
    department: "Seine-Saint-Denis",
    region: "idf",
    nearby: ["aubervilliers", "saint-denis", "bobigny"],
    title: {
      fr: "Informatique et site internet à La Courneuve | Genesis Connect Studio",
      en: "IT support and websites in La Courneuve | Genesis Connect Studio",
      zh: "拉库尔讷沃IT与网站 | Genesis Connect Studio",
    },
    description: {
      fr: "Maintenance informatique, création de site et SEO local pour les entreprises de La Courneuve, à côté du studio d’Aubervilliers.",
      en: "IT maintenance, websites and local SEO for La Courneuve businesses, next to the Aubervilliers studio.",
      zh: "为拉库尔讷沃企业提供IT维护、网站与本地SEO，紧邻欧贝维利耶工作室。",
    },
    intro: {
      fr: "La Courneuve est limitrophe d’Aubervilliers. Les demandes y portent souvent sur un site simple, une messagerie professionnelle, ou un parc informatique à maintenir.",
      en: "La Courneuve borders Aubervilliers. Requests often concern a simple site, business email, or an IT fleet to maintain.",
      zh: "拉库尔讷沃与欧贝维利耶相邻。需求通常是简单网站、企业邮箱或需要维护的IT设备。",
    },
    localFocus: {
      fr: "Ici, le besoin est concret : être joignable, avoir un site clair, et dépanner un poste ou un réseau sans attendre. Nous intervenons pour les TPE, commerces et associations. Les TPE, commerces et associations peuvent décrire leur besoin sans passer par une offre Paris trop large. Le contact reste le 07 76 10 31 57, WhatsApp et le formulaire.",
      en: "The need here is concrete: be reachable, have a clear site, and fix a computer or network without delay. Small firms, shops and associations can describe their need without a broad Paris offer.",
      zh: "这里的需求很具体：能联系上、网站清楚、电脑或网络能及时处理。小企业、商店与协会可以直接说明需求，不必经过过宽的巴黎方案。",
    },
    searches: {
      fr: [
        "création site internet La Courneuve",
        "dépannage informatique La Courneuve",
        "maintenance informatique 93120",
      ],
      en: ["website La Courneuve", "IT support La Courneuve"],
      zh: ["拉库尔讷沃网站", "拉库尔讷沃IT"],
    },
  },
  {
    slug: "bobigny",
    name: "Bobigny",
    postalCode: "93000",
    department: "Seine-Saint-Denis",
    region: "idf",
    nearby: ["pantin", "noisy-le-sec", "aubervilliers", "la-courneuve"],
    title: {
      fr: "Site internet et SEO local à Bobigny | Genesis Connect Studio",
      en: "Websites and local SEO in Bobigny | Genesis Connect Studio",
      zh: "博比尼网站与本地SEO | Genesis Connect Studio",
    },
    description: {
      fr: "Création de site, prise de rendez-vous et SEO local pour cabinets, commerces et PME de Bobigny.",
      en: "Websites, appointment flows and local SEO for Bobigny practices, shops and SMEs.",
      zh: "为博比尼事务所、商店与中小企业提供网站、预约流程与本地SEO。",
    },
    intro: {
      fr: "Bobigny concentre la préfecture, le tribunal et de nombreuses professions. Un site y sert surtout à expliquer l’activité et à prendre contact.",
      en: "Bobigny hosts the Seine-Saint-Denis prefecture, the courts, and professional offices near MC93 and Pablo-Picasso. A site mainly explains the activity and captures contact.",
      zh: "博比尼有塞纳-圣但尼省政府、法院，以及MC93与Pablo-Picasso附近的专业办公室。网站主要用于说明业务并获取联系。",
    },
    localFocus: {
      fr: "Pour un cabinet ou une PME à Bobigny, les pages utiles sont : domaines d’intervention, accès, horaires, formulaire et téléphone. Nous créons ces sites, nous les relions à la fiche Google, et nous pouvons maintenir un ancien site. Les recherches se font par métier + Bobigny, plus rarement par « 93 ».",
      en: "Useful pages show services, access by metro line 5 and the A86, hours, form and phone. We connect them to the Google listing of the Aubervilliers studio. No Bobigny office is claimed.",
      zh: "有用页面写明业务、地铁5号线与A86交通、营业时间、表单与电话，并与欧贝维利耶工作室的Google商家一致。不宣称在博比尼设有办公室。",
    },
    searches: {
      fr: [
        "création site internet Bobigny",
        "agence web Bobigny",
        "maintenance informatique Bobigny",
      ],
      en: ["website Bobigny", "local SEO Bobigny"],
      zh: ["博比尼网站建设"],
    },
  },
  {
    slug: "noisy-le-sec",
    name: "Noisy-le-Sec",
    postalCode: "93130",
    department: "Seine-Saint-Denis",
    region: "idf",
    nearby: ["bobigny", "montreuil", "pantin"],
    title: {
      fr: "Site internet et informatique pour Noisy-le-Sec | Genesis Connect Studio",
      en: "Websites and IT for Noisy-le-Sec | Genesis Connect Studio",
      zh: "努瓦西勒塞克网站与IT | Genesis Connect Studio",
    },
    description: {
      fr: "Sites internet, SEO local et maintenance informatique pour les entreprises de Noisy-le-Sec et des communes voisines.",
      en: "Websites, local SEO and IT maintenance for businesses in Noisy-le-Sec and nearby towns.",
      zh: "为努瓦西勒塞克及周边企业提供网站、本地SEO与IT维护。",
    },
    intro: {
      fr: "À Noisy-le-Sec, les commerces du centre, les ateliers et les petites entreprises ont surtout besoin d’un site clair, d’un téléphone visible et d’un suivi après la mise en ligne. La gare et les axes vers Paris, Bobigny et Rosny structurent les déplacements.",
      en: "In Noisy-le-Sec, town-centre shops, workshops and small firms mainly need a clear site, a visible phone number and follow-up after launch. The station and routes toward Paris, Bobigny and Rosny shape local travel.",
      zh: "在努瓦西勒塞克，市中心商店、作坊与小企业主要需要清晰网站、可见电话与上线后跟进。车站以及通往巴黎、博比尼与罗尼的路线构成当地出行。",
    },
    localFocus: {
      fr: "Nous créons un site vitrine, nous reprenons un site trop lent, et nous pouvons suivre un petit parc informatique. Un commerce de centre-ville a besoin d’horaires, d’itinéraire et d’un formulaire simple. Le studio reste à Aubervilliers ; un rendez-vous peut se faire sur place ou à distance.",
      en: "We create a showcase site, take over a slow site, and can follow a small IT setup. A town-centre shop needs hours, directions and a simple form. The studio stays in Aubervilliers; a meeting can be on site or remote.",
      zh: "我们创建展示网站、接手过慢的网站，也可跟进小型IT设备。市中心商店需要营业时间、路线与简单表单。工作室仍在欧贝维利耶，可现场或远程会面。",
    },
    searches: {
      fr: [
        "création site internet Noisy-le-Sec",
        "dépannage informatique Noisy-le-Sec",
        "agence web Noisy-le-Sec",
      ],
      en: ["website Noisy-le-Sec", "IT Noisy-le-Sec"],
      zh: ["努瓦西勒塞克网站"],
    },
  },
  {
    slug: "strasbourg",
    name: "Strasbourg",
    postalCode: "67000",
    department: "Bas-Rhin",
    region: "alsace",
    nearby: ["colmar", "aubervilliers", "paris"],
    title: {
      fr: "Création de site internet à Strasbourg | Genesis Connect Studio",
      en: "Website creation in Strasbourg | Genesis Connect Studio",
      zh: "斯特拉斯堡网站建设 | Genesis Connect Studio",
    },
    description: {
      fr: "Sites internet, SEO local et suivi à distance pour Strasbourg et l’Eurométropole, depuis le studio d’Aubervilliers.",
      en: "Websites, local SEO and remote follow-up for Strasbourg and the Eurometropolis.",
      zh: "为斯特拉斯堡及欧洲都会区提供网站、本地SEO与远程跟进。",
    },
    intro: {
      fr: "Strasbourg et l’Eurométropole ont besoin de sites clairs, parfois bilingues. Le studio reste à Aubervilliers ; le travail se fait à distance, avec des points visio.",
      en: "Strasbourg and the Eurometropolis need clear sites, sometimes bilingual. The studio stays in Aubervilliers; work is remote, with video calls.",
      zh: "斯特拉斯堡与欧洲都会区需要清晰网站，有时需要双语。工作室仍在欧贝维利耶，以远程和视频会议协作。",
    },
    localFocus: {
      fr: "À Strasbourg, beaucoup d’entreprises ont besoin d’un site clair, parfois bilingue français-allemand, et d’un SEO local sur l’Eurométropole. Un bureau à Strasbourg est prévu, sans adresse publiée tant qu’il n’est pas ouvert. En attendant, le studio reste à Aubervilliers. Nous livrons le site, la structure SEO et le suivi. Schiltigheim, Illkirch-Graffenstaden et Haguenau font partie de la même zone de travail.",
      en: "In Strasbourg, many firms need a clear site, sometimes French-German, and local SEO across the Eurometropolis. A Strasbourg office is planned; no street address is published until it opens. Until then, the studio stays in Aubervilliers. We deliver the site, SEO structure and follow-up.",
      zh: "斯特拉斯堡许多企业需要清晰网站，有时需法德双语，以及欧洲都会区本地SEO。斯特拉斯堡办公室即将设立，开业前不公布街道地址。在此之前，工作室仍在欧贝维利耶。",
    },
    searches: {
      fr: [
        "création site internet Strasbourg",
        "agence web Strasbourg",
        "SEO local Strasbourg",
      ],
      en: ["website creation Strasbourg", "web agency Strasbourg"],
      zh: ["斯特拉斯堡网站建设", "斯特拉斯堡网络代理"],
    },
  },
  {
    slug: "bondy",
    name: "Bondy",
    postalCode: "93140",
    department: "Seine-Saint-Denis",
    region: "idf",
    nearby: ["noisy-le-sec", "bobigny", "rosny-sous-bois", "montreuil"],
    title: {
      fr: "Site internet et informatique à Bondy | Genesis Connect Studio",
      en: "Websites and IT support in Bondy | Genesis Connect Studio",
      zh: "邦迪网站与IT服务 | Genesis Connect Studio",
    },
    description: {
      fr: "Création de site, SEO local et maintenance informatique pour commerces, artisans et PME de Bondy, depuis Aubervilliers.",
      en: "Websites, local SEO and IT maintenance for Bondy shops, craftsmen and SMEs, from Aubervilliers.",
      zh: "为邦迪商店、手工业者与中小企业提供网站、本地SEO与IT维护。",
    },
    intro: {
      fr: "Bondy s’organise autour du canal de l’Ourcq, des gares et de zones d’activité où travaillent commerces, artisans et petites entreprises. Un client local veut surtout savoir qui intervient, en combien de temps, et comment joindre quelqu’un.",
      en: "Bondy is organised around the Ourcq canal, the stations and business areas where shops, craftsmen and small firms work. A local client mainly wants to know who comes, how quickly, and how to reach someone.",
      zh: "邦迪围绕乌尔克运河、车站与商务区运转，商店、手工业者与小企业在此工作。本地客户主要想知道谁来处理、多久能到、如何联系。",
    },
    localFocus: {
      fr: "Pour un commerce ou un artisan à Bondy, nous créons ou reprenons le site, nous affichons horaires et zone, et nous pouvons suivre le parc informatique. Le studio est à Aubervilliers, à quelques minutes. Un brief peut se faire au studio ou sur place.",
      en: "For a Bondy shop or craftsman, we create or take over the site, show hours and area, and can follow the IT setup. The studio is in Aubervilliers, a few minutes away. A brief can happen at the studio or on site.",
      zh: "对邦迪商店或手工业者，我们创建或接手网站，写清营业时间与服务范围，也可跟进IT设备。工作室在欧贝维利耶，几分钟可达。需求沟通可在工作室或现场进行。",
    },
    searches: {
      fr: [
        "création site internet Bondy",
        "agence web Bondy",
        "maintenance informatique Bondy",
      ],
      en: ["website Bondy", "IT support Bondy"],
      zh: ["邦迪网站建设", "邦迪IT维护"],
    },
  },
  {
    slug: "romainville",
    name: "Romainville",
    postalCode: "93230",
    department: "Seine-Saint-Denis",
    region: "idf",
    nearby: ["noisy-le-sec", "pantin", "bobigny", "montreuil"],
    title: {
      fr: "Création de site internet à Romainville | Genesis Connect Studio",
      en: "Website creation in Romainville | Genesis Connect Studio",
      zh: "罗曼维尔网站建设 | Genesis Connect Studio",
    },
    description: {
      fr: "Sites internet, refonte et SEO local pour les entreprises de Romainville, entre Pantin, Noisy-le-Sec et Les Lilas.",
      en: "Websites, redesigns and local SEO for Romainville businesses, between Pantin, Noisy-le-Sec and Les Lilas.",
      zh: "为罗曼维尔企业提供网站、改版与本地SEO，位于庞坦、努瓦西勒塞克与Lilas之间。",
    },
    intro: {
      fr: "Romainville compte des ateliers, des commerces de centre-ville et de petites entreprises, entre Pantin, Noisy-le-Sec et Les Lilas. Un site utile y montre le métier, le quartier et un moyen de contact immédiat.",
      en: "Romainville has workshops, town-centre shops and small firms, between Pantin, Noisy-le-Sec and Les Lilas. A useful site shows the trade, the neighbourhood and an immediate contact path.",
      zh: "罗曼维尔有作坊、市中心商店与小企业，位于庞坦、努瓦西勒塞克与Lilas之间。实用网站展示行业、街区与即时联系方式。",
    },
    localFocus: {
      fr: "À Romainville, un atelier a souvent besoin de photos de prestations, d’une liste claire des services et d’un formulaire court. Nous reprenons une ancienne version trop lente, puis nous tenons la fiche Google alignée sur le contact d’Aubervilliers. La page relie le 93230 à Pantin, Noisy-le-Sec et Les Lilas.",
      en: "We create the site, take over a slow older version, and keep the Google listing aligned with the Aubervilliers contact. A workshop often needs photos, services and a short form. The brief can be remote or by appointment.",
      zh: "我们创建网站、接手过慢的旧版，并让Google商家与欧贝维利耶联系方式一致。作坊通常需要照片、服务与简短表单。需求沟通可远程或预约。",
    },
    searches: {
      fr: [
        "création site internet Romainville",
        "agence web Romainville",
        "référencement Romainville",
      ],
      en: ["website Romainville", "web agency Romainville"],
      zh: ["罗曼维尔网站建设"],
    },
  },
  {
    slug: "drancy",
    name: "Drancy",
    postalCode: "93700",
    department: "Seine-Saint-Denis",
    region: "idf",
    nearby: ["bobigny", "la-courneuve", "aubervilliers"],
    title: {
      fr: "Site internet et SEO local à Drancy | Genesis Connect Studio",
      en: "Websites and local SEO in Drancy | Genesis Connect Studio",
      zh: "德朗西网站与本地SEO | Genesis Connect Studio",
    },
    description: {
      fr: "Création de site, maintenance informatique et visibilité locale pour commerces et PME de Drancy, depuis Aubervilliers.",
      en: "Websites, IT maintenance and local visibility for Drancy shops and SMEs, from Aubervilliers.",
      zh: "为德朗西商店与中小企业提供网站、IT维护与本地曝光。",
    },
    intro: {
      fr: "Drancy a un centre-ville commerçant, la gare et des accès vers La Courneuve et Bobigny. Un commerce a surtout besoin d’horaires lisibles, d’un site à jour, ou d’un suivi informatique sans délai inutile. Le studio d’Aubervilliers est tout proche.",
      en: "Drancy has local shops, small organisations and simple needs: a showcase site, an up-to-date Google listing, or IT follow-up without unnecessary delay. The Aubervilliers studio is nearby.",
      zh: "德朗西有社区商店、小型机构与简单需求：展示网站、及时更新的Google商家，或不拖延的IT跟进。欧贝维利耶工作室很近。",
    },
    localFocus: {
      fr: "Nous créons les pages utiles, horaires, zone et contact, et nous pouvons reprendre un ancien site trop lent. Une petite structure à Drancy a surtout besoin d’être jointe rapidement. Le contact, le téléphone et les horaires restent ceux du studio d’Aubervilliers.",
      en: "We create the useful pages, hours, area and contact, and can take over a slow older site. A small Drancy organisation mainly needs to be reached quickly. Contact, phone and hours stay those of the Aubervilliers studio.",
      zh: "我们创建有用页面、营业时间、服务范围与联系方式，也可接手过慢的旧站。德朗西小型机构主要需要能被快速联系。联系方式、电话与营业时间仍是欧贝维利耶工作室的。",
    },
    searches: {
      fr: [
        "création site internet Drancy",
        "agence web Drancy",
        "dépannage informatique Drancy",
      ],
      en: ["website Drancy", "IT Drancy"],
      zh: ["德朗西网站建设"],
    },
  },
  {
    slug: "vincennes",
    name: "Vincennes",
    postalCode: "94300",
    department: "Val-de-Marne",
    region: "idf",
    nearby: ["montreuil", "paris", "creteil"],
    title: {
      fr: "Site internet et SEO pour les entreprises de Vincennes | Genesis Connect Studio",
      en: "Websites and SEO for Vincennes businesses | Genesis Connect Studio",
      zh: "万塞讷网站与SEO | Genesis Connect Studio",
    },
    description: {
      fr: "Création de site, refonte et SEO local pour cabinets, commerces et indépendants de Vincennes, depuis Aubervilliers.",
      en: "Websites, redesigns and local SEO for Vincennes practices, shops and independents, from Aubervilliers.",
      zh: "为万塞讷事务所、商店与独立从业者提供网站、改版与本地SEO。",
    },
    intro: {
      fr: "Vincennes a un tissu de cabinets, commerces et indépendants. Une page précise aide un cabinet à comprendre l’offre avant d’appeler.",
      en: "Vincennes has practices, shops and independents. A precise page helps a practice understand the offer before calling.",
      zh: "万塞讷有事务所、商店与独立从业者。独立页面帮助事务所在致电前理解服务内容。",
    },
    localFocus: {
      fr: "Pour un cabinet à Vincennes, le site doit expliquer l’activité, l’accès depuis le RER A, et le moyen de prendre contact. Nous créons ou reprenons ces sites, puis nous travaillons le SEO local vers Montreuil et Paris 12. Le studio reste à Aubervilliers, sans adresse inventée dans le 94.",
      en: "A Vincennes practice site should explain the activity, access from RER A, and how to get in touch. The studio stays in Aubervilliers, without an invented Val-de-Marne address.",
      zh: "万塞讷事务所网站应说明业务、RER A交通与联系方式。工作室仍在欧贝维利耶，不虚构94省地址。",
    },
    searches: {
      fr: [
        "création site internet Vincennes",
        "agence web Vincennes",
        "SEO local Vincennes",
      ],
      en: ["website Vincennes", "web agency Vincennes"],
      zh: ["万塞讷网站建设", "万塞讷网络代理"],
    },
  },
  {
    slug: "boulogne-billancourt",
    name: "Boulogne-Billancourt",
    postalCode: "92100",
    department: "Hauts-de-Seine",
    region: "idf",
    nearby: ["paris", "nanterre"],
    title: {
      fr: "Création de site internet à Boulogne-Billancourt | Genesis Connect Studio",
      en: "Website creation in Boulogne-Billancourt | Genesis Connect Studio",
      zh: "布洛涅-比扬古网站建设 | Genesis Connect Studio",
    },
    description: {
      fr: "Sites internet, refonte et SEO local pour entreprises de Boulogne-Billancourt. Intervention depuis Aubervilliers, sans fausse adresse dans le 92.",
      en: "Websites, redesigns and local SEO for Boulogne-Billancourt businesses, from Aubervilliers, without a fake Hauts-de-Seine address.",
      zh: "为布洛涅-比扬古企业提供网站、改版与本地SEO。工作室在欧贝维利耶，不虚构92省地址。",
    },
    intro: {
      fr: "Boulogne-Billancourt concentre des sièges et des médias près de la Seine, avec des indépendants vers Marcel-Sembat et le parc de Billancourt. Nous travaillons depuis Aubervilliers, sans adresse inventée dans le 92100.",
      en: "Boulogne-Billancourt packs media and corporate offices near the Seine, with independents along Marcel-Sembat and around Parc de Billancourt. We work from Aubervilliers, without an invented 92100 address.",
      zh: "布洛涅-比扬古塞纳河畔有媒体与企业总部，马塞尔·桑巴沿线与比扬古公园周边有独立从业者。我们从欧贝维利耶工作，不虚构92100地址。",
    },
    localFocus: {
      fr: "Nous intervenons pour des entreprises de Boulogne depuis Aubervilliers : brief, site, SEO, suivi. Nous ne publions pas d’adresse à Boulogne. Nous relions le brief au contact réel du studio, vers Paris et Issy si le client y travaille déjà.",
      en: "A Boulogne site should spell out the offer, the audience and how to book. Meetings are usually by video; a trip in Île-de-France remains possible. We do not publish a Boulogne street address.",
      zh: "布洛涅网站应写清业务、服务对象与预约方式。沟通通常通过视频；必要时可在法兰西岛出行。我们不公布布洛涅街道地址。",
    },
    searches: {
      fr: [
        "création site internet Boulogne-Billancourt",
        "agence web Boulogne",
        "refonte site Boulogne-Billancourt",
      ],
      en: ["website Boulogne-Billancourt", "web agency Boulogne"],
      zh: ["布洛涅网站建设"],
    },
  },
  {
    slug: "creteil",
    name: "Créteil",
    postalCode: "94000",
    department: "Val-de-Marne",
    region: "idf",
    nearby: ["paris", "vincennes", "montreuil"],
    title: {
      fr: "Site internet et informatique à Créteil | Genesis Connect Studio",
      en: "Websites and IT support in Créteil | Genesis Connect Studio",
      zh: "克雷泰伊网站与IT服务 | Genesis Connect Studio",
    },
    description: {
      fr: "Création de site, SEO local et maintenance informatique pour cabinets, commerces et PME de Créteil.",
      en: "Websites, local SEO and IT maintenance for Créteil practices, shops and SMEs.",
      zh: "为克雷泰伊事务所、商店与中小企业提供网站、本地SEO与IT维护。",
    },
    intro: {
      fr: "À Créteil, le lac, le centre commercial et le pôle de santé attirent des cabinets, des commerces et des patients ou clients qui cherchent d’abord un accès, des horaires et un rendez-vous.",
      en: "In Créteil, the lake, the shopping centre and the health hub draw practices, shops and clients who first look for access, hours and an appointment.",
      zh: "在克雷泰伊，湖泊、商业中心与医疗区吸引事务所、商店，以及先查找交通、营业时间与预约的客户。",
    },
    localFocus: {
      fr: "Pour un cabinet ou un commerce à Créteil, nous créons un site qui explique l’activité, l’accès et la prise de contact. Le travail part d’Aubervilliers. Nous ne publions pas d’adresse dans le Val-de-Marne.",
      en: "For a Créteil practice or shop, we create a site that explains the activity, access and how to get in touch. Work starts from Aubervilliers. We do not publish a Val-de-Marne street address.",
      zh: "对克雷泰伊事务所或商店，我们创建说明业务、交通与联系方式的网站。工作从欧贝维利耶开始。我们不公布马恩河谷省街道地址。",
    },
    searches: {
      fr: [
        "création site internet Créteil",
        "agence web Créteil",
        "maintenance informatique Créteil",
      ],
      en: ["website Créteil", "IT Créteil"],
      zh: ["克雷泰伊网站建设"],
    },
  },
  {
    slug: "nanterre",
    name: "Nanterre",
    postalCode: "92000",
    department: "Hauts-de-Seine",
    region: "idf",
    nearby: ["paris", "boulogne-billancourt"],
    title: {
      fr: "Site internet et SEO pour les entreprises de Nanterre | Genesis Connect Studio",
      en: "Websites and SEO for Nanterre businesses | Genesis Connect Studio",
      zh: "楠泰尔网站、SEO与IT | Genesis Connect Studio",
    },
    description: {
      fr: "Sites internet, SEO local et suivi informatique pour entreprises de Nanterre et du secteur de La Défense, depuis Aubervilliers.",
      en: "Websites, local SEO and IT follow-up for Nanterre and La Défense businesses, from Aubervilliers.",
      zh: "为楠泰尔与拉德芳斯企业提供网站、本地SEO与IT跟进。",
    },
    intro: {
      fr: "Nanterre mélange habitat, université et proximité de La Défense. Les recherches portent souvent sur un métier plus la ville, ou sur un prestataire capable de suivre un site déjà en ligne.",
      en: "Nanterre blends the Université Paris Nanterre campus, prefecture traffic and La Défense commuters. Firms often need a provider who can take over an existing site.",
      zh: "楠泰尔有巴黎楠泰尔大学、省政府人流与拉德芳斯通勤圈。企业常寻找能接手旧站的服务方。",
    },
    localFocus: {
      fr: "Nous créons ou reprenons des sites pour des structures de Nanterre, avec un contact unique à Aubervilliers. Un client de Nanterre doit voir tout de suite le type de site, le délai et le contact Aubervilliers. Le travail peut se faire à distance ou sur rendez-vous.",
      en: "Pages should mention access by RER A, the prefecture and tram lines, hours, and a simple enquiry flow. Work is remote by default. We do not publish a Nanterre street address.",
      zh: "页面建议写明RER A、省政府与电车到达方式、营业时间与咨询入口。默认远程协作，不公布楠泰尔街道地址。",
    },
    searches: {
      fr: [
        "création site internet Nanterre",
        "agence web Nanterre",
        "maintenance informatique Nanterre",
      ],
      en: ["website Nanterre", "web agency Nanterre"],
      zh: ["楠泰尔网站建设"],
    },
  },
  {
    slug: "colmar",
    name: "Colmar",
    postalCode: "68000",
    department: "Haut-Rhin",
    region: "alsace",
    nearby: ["strasbourg", "mulhouse", "aubervilliers"],
    title: {
      fr: "Création de site internet à Colmar | Genesis Connect Studio",
      en: "Website creation in Colmar | Genesis Connect Studio",
      zh: "科尔马网站建设 | Genesis Connect Studio",
    },
    description: {
      fr: "Sites internet, SEO local et suivi à distance pour Colmar et le Haut-Rhin. Le studio reste à Aubervilliers, sans fausse adresse alsacienne.",
      en: "Websites, local SEO and remote follow-up for Colmar and Haut-Rhin. The studio stays in Aubervilliers, without a fake Alsace address.",
      zh: "为科尔马与上莱茵省提供网站、本地SEO与远程跟进。工作室仍在欧贝维利耶。",
    },
    intro: {
      fr: "Colmar mêle tourisme, négoce du vin et PME qui ont besoin d’un site clair, parfois bilingue. Le travail se fait à distance depuis Aubervilliers.",
      en: "Colmar mixes tourism, wine trade and SMEs that need a clear site, sometimes bilingual. Work is remote from Aubervilliers.",
      zh: "科尔马有旅游、酒业与需要清晰网站的中小企业，有时需要双语。工作从欧贝维利耶远程完成。",
    },
    localFocus: {
      fr: "À Colmar, beaucoup d’entreprises ont besoin d’un site clair, parfois bilingue, et d’une fiche Google tenue à jour. Nous ne prétendons pas avoir un bureau à Colmar. Nous livrons le site, la structure SEO et le suivi, en lien avec Strasbourg et Mulhouse.",
      en: "For a Colmar shop or office, we focus on services, hours, contact and honest directions, not a Colmar street listing. We do not claim a Colmar office.",
      zh: "对科尔马商户或办公室，我们整理服务、营业时间、联系方式与真实到达说明，不公布科尔马街道地址。我们不宣称在科尔马设有办公室。",
    },
    searches: {
      fr: [
        "création site internet Colmar",
        "agence web Colmar",
        "SEO local Colmar",
      ],
      en: ["website Colmar", "web agency Colmar"],
      zh: ["科尔马网站建设"],
    },
  },
  {
    slug: "rosny-sous-bois",
    name: "Rosny-sous-Bois",
    postalCode: "93110",
    department: "Seine-Saint-Denis",
    region: "idf",
    nearby: ["bondy", "noisy-le-sec", "montreuil"],
    title: {
      fr: "Site internet à Rosny-sous-Bois | Genesis Connect Studio",
      en: "Websites in Rosny-sous-Bois | Genesis Connect Studio",
      zh: "罗尼苏布瓦网站 | Genesis Connect Studio",
    },
    description: {
      fr: "Création de site, SEO local et maintenance pour commerces et PME de Rosny-sous-Bois, depuis Aubervilliers.",
      en: "Websites, local SEO and maintenance for Rosny-sous-Bois shops and SMEs, from Aubervilliers.",
      zh: "为罗尼苏布瓦商店与中小企业提供网站、本地SEO与维护。",
    },
    intro: {
      fr: "Rosny-sous-Bois s’organise autour du centre commercial Rosny 2, de la gare RER E Rosny-Bois-Perrier et des commerces de centre-ville. Artisans et petites entreprises y ont besoin d’un site clair et d’un contact joignable.",
      en: "Rosny-sous-Bois is organised around Rosny 2 shopping centre, Rosny-Bois-Perrier RER E station and town-centre shops. Craftsmen and small firms need a clear site and a reachable contact.",
      zh: "罗尼苏布瓦围绕Rosny 2商业中心、RER E Rosny-Bois-Perrier站与市中心商店运转。手工业者与小企业需要清晰网站与可联系方式。",
    },
    localFocus: {
      fr: "Depuis Aubervilliers, un rendez-vous à Rosny reste simple, sur place ou à distance. Nous créons le site, nous affichons horaires et accès, et nous pouvons suivre un petit parc informatique. Le contact reste celui du studio.",
      en: "From Aubervilliers, a meeting in Rosny stays simple, on site or remote. We create the site, show hours and access, and can follow a small IT setup. Contact stays that of the studio.",
      zh: "从欧贝维利耶出发，在罗尼会面仍然简单，可现场或远程。我们创建网站，写清营业时间与交通，也可跟进小型IT设备。联系方式仍是工作室的。",
    },
    searches: {
      fr: [
        "création site internet Rosny-sous-Bois",
        "agence web Rosny-sous-Bois",
        "informatique Rosny-sous-Bois",
      ],
      en: ["website Rosny-sous-Bois"],
      zh: ["罗尼苏布瓦网站建设"],
    },
  },
  {
    slug: "mulhouse",
    name: "Mulhouse",
    postalCode: "68100",
    department: "Haut-Rhin",
    region: "alsace",
    nearby: ["colmar", "strasbourg", "aubervilliers"],
    title: {
      fr: "Création de site internet à Mulhouse | Genesis Connect Studio",
      en: "Website creation in Mulhouse | Genesis Connect Studio",
      zh: "米卢斯网站建设 | Genesis Connect Studio",
    },
    description: {
      fr: "Sites internet, SEO local et suivi à distance pour Mulhouse. Travail depuis Aubervilliers, sans bureau inventé dans le Haut-Rhin.",
      en: "Websites, local SEO and remote follow-up for Mulhouse, from Aubervilliers, without an invented Haut-Rhin office.",
      zh: "为米卢斯提供网站、本地SEO与远程跟进，工作室在欧贝维利耶。",
    },
    intro: {
      fr: "Mulhouse s’appuie sur l’industrie, la logistique et des entreprises autour du tram, un marché distinct de Strasbourg. Le studio n’y est pas installé : brief, site et SEO se font à distance.",
      en: "Mulhouse leans on industry, logistics and firms around the tram, a market distinct from Strasbourg. The studio is not based there: brief, site and SEO are remote.",
      zh: "米卢斯以工业、物流与电车沿线企业为主，需求与斯特拉斯堡不同。工作室不在当地，需求、网站与SEO远程完成。",
    },
    localFocus: {
      fr: "À Mulhouse, un site utile montre l’activité, le contact et parfois une version bilingue. Nous livrons le site et le SEO local, puis nous relions la page à Colmar et Strasbourg. Aucune adresse mulhousienne n’est publiée.",
      en: "In Mulhouse, a useful site shows the activity, contact and sometimes a bilingual version. We link the page to Colmar and Strasbourg, without publishing a Mulhouse address.",
      zh: "米卢斯实用网站展示业务、联系方式，有时需要双语。页面连接到科尔马与斯特拉斯堡，不公布米卢斯地址。",
    },
    searches: {
      fr: [
        "création site internet Mulhouse",
        "agence web Mulhouse",
        "SEO local Mulhouse",
      ],
      en: ["website Mulhouse", "web agency Mulhouse"],
      zh: ["米卢斯网站建设"],
    },
  },
  {
    slug: "lille",
    name: "Lille",
    postalCode: "59000",
    department: "Nord",
    region: "hdf",
    nearby: ["aubervilliers", "paris", "strasbourg"],
    title: {
      fr: "Création de site internet à Lille | Genesis Connect Studio",
      en: "Website creation in Lille | Genesis Connect Studio",
      zh: "里尔网站建设 | Genesis Connect Studio",
    },
    description: {
      fr: "Sites internet, SEO local et suivi à distance pour Lille. Un bureau lillois est prévu, sans adresse publiée tant qu’il n’est pas ouvert. Le studio reste à Aubervilliers.",
      en: "Websites, local SEO and remote follow-up for Lille. A Lille office is planned, with no street address published until it opens. The studio stays in Aubervilliers.",
      zh: "为里尔提供网站、本地SEO与远程跟进。里尔办公室即将设立，开业前不公布街道地址。工作室仍在欧贝维利耶。",
    },
    intro: {
      fr: "Lille mêle commerces, services et entreprises de la métropole européenne. Le studio reste à Aubervilliers ; le travail se fait à distance, avec des points visio.",
      en: "Lille mixes shops, services and firms across the European metropolis. The studio stays in Aubervilliers; work is remote, with video calls.",
      zh: "里尔汇集商店、服务业与欧洲都会区企业。工作室仍在欧贝维利耶，以远程和视频会议协作。",
    },
    localFocus: {
      fr: "À Lille, beaucoup d’entreprises ont besoin d’un site clair et d’un SEO local sur la métropole. Un bureau à Lille est prévu, sans adresse publiée tant qu’il n’est pas ouvert. En attendant, le studio reste à Aubervilliers. Nous livrons le site, la structure SEO et le suivi. Aucune rue lilloise n’est inventée.",
      en: "In Lille, many firms need a clear site and local SEO across the metropolis. A Lille office is planned; no street address is published until it opens. Until then, the studio stays in Aubervilliers. We deliver the site, SEO structure and follow-up. No Lille street is invented.",
      zh: "里尔许多企业需要清晰网站与都会区本地SEO。里尔办公室即将设立，开业前不公布街道地址。在此之前，工作室仍在欧贝维利耶。我们交付网站、SEO结构与跟进，不虚构里尔街道。",
    },
    searches: {
      fr: [
        "création site internet Lille",
        "agence web Lille",
        "SEO local Lille",
      ],
      en: ["website creation Lille", "web agency Lille"],
      zh: ["里尔网站建设", "里尔网络代理"],
    },
  },
];

export const citySlugs = cityPages.map((city) => city.slug);

export function getCityPage(slug: string) {
  return cityPages.find((city) => city.slug === slug);
}

export function getCityCopy(city: CityPage, locale: string) {
  const safeLocale: SeoLocale =
    locale === "en" || locale === "zh" ? locale : "fr";
  return {
    locale: safeLocale,
    title: city.title[safeLocale],
    description: city.description[safeLocale],
    intro: city.intro[safeLocale],
    localFocus: city.localFocus[safeLocale],
    searches: city.searches[safeLocale],
  };
}
