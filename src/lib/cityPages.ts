import type { SeoLocale } from "@/lib/seo";

export type CityPage = {
  slug: string;
  name: string;
  postalCode: string;
  department: string;
  region: "idf" | "alsace";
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
      fr: "À Aubervilliers, beaucoup d’entreprises travaillent autour des Quatre-Chemins, du commerce de gros et du Campus Condorcet. Un site utile ici doit montrer le contact rapide, les horaires, la zone d’intervention et une fiche Google alignée sur le 93300. Nous construisons des pages qui répondent à « création site internet Aubervilliers », « agence web Aubervilliers » et « maintenance informatique Aubervilliers », sans copier une page Paris.",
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
    postalCode: "75000",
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
      fr: "Paris concentre la demande : « agence web Paris » représente environ 390 recherches par mois, avec un clic publicitaire autour de 5,92 €. Nous intervenons pour des structures parisiennes depuis Aubervilliers, sans inventer une adresse parisienne.",
      en: "Paris concentrates demand: “agence web Paris” is about 390 searches a month. We serve Paris businesses from Aubervilliers, without inventing a Paris street address.",
      zh: "巴黎需求集中：“agence web Paris”每月约390次搜索。我们从欧贝维利耶服务巴黎企业，不虚构巴黎街道地址。",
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
      fr: "Agence web à Pantin | Site internet, SEO et informatique",
      en: "Web studio in Pantin | Websites, SEO and IT",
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
      fr: "À Pantin, un site trop générique se noie. Nous travaillons l’identité, les pages services, le contact mobile et le SEO local vers Paris 19, Aubervilliers et Montreuil. Pour un ancien site WordPress ou Wix, la refonte commence par l’existant : contenus, URLs, fiche Google. L’objectif est d’être trouvable sur « création site internet Pantin » et « agence web Pantin ».",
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
      fr: "Sites vitrines, refonte et SEO local pour artisans, commerces et studios de Montreuil. Environ 50 recherches par mois sur « création site internet Montreuil ».",
      en: "Showcase sites, redesigns and local SEO for Montreuil craftsmen, shops and studios.",
      zh: "为蒙特勒伊手工业者、商店与工作室提供展示网站、改版与本地SEO。",
    },
    intro: {
      fr: "Montreuil est l’une des communes du 93 où la requête ville est mesurable : environ 50 recherches par mois pour « création site internet Montreuil ». Les clients cherchent souvent un prestataire de proximité, quartier par quartier.",
      en: "Montreuil is one of the 93 cities where the city query is measurable: about 50 monthly searches for website creation. Clients often look neighbourhood by neighbourhood.",
      zh: "蒙特勒伊是93省中城市搜索可测量的城市之一：“création site internet Montreuil”每月约50次。",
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
      fr: "Informatique et site internet à La Courneuve | Genesis Connect",
      en: "IT support and websites in La Courneuve | Genesis Connect",
      zh: "拉库尔讷沃IT与网站 | Genesis Connect",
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
      fr: "Ici, le besoin est concret : être joignable, avoir un site clair, et dépanner un poste ou un réseau sans attendre. Nous intervenons pour les TPE, commerces et associations. Une page dédiée évite de renvoyer tout le monde vers une page Paris trop large. Le contact reste le 07 76 10 31 57, WhatsApp et le formulaire.",
      en: "The need here is concrete: be reachable, have a clear site, and fix a computer or network without delay. A dedicated page avoids sending everyone to a broad Paris page.",
      zh: "这里的需求很具体：能联系上、网站清楚、电脑或网络能及时处理。独立页面避免把所有人导向过宽的巴黎页。",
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
      en: "Bobigny concentrates the prefecture, the court and many professional practices. A site mainly explains the activity and captures contact.",
      zh: "博比尼集中了省政府、法院与许多专业机构。网站主要用于说明业务并获取联系。",
    },
    localFocus: {
      fr: "Pour un cabinet ou une PME à Bobigny, les pages utiles sont : domaines d’intervention, accès, horaires, formulaire et téléphone. Nous créons ces sites, nous les relions à la fiche Google, et nous pouvons maintenir un ancien site. Les recherches se font par métier + Bobigny, plus rarement par « 93 ».",
      en: "For a Bobigny practice or SME, useful pages are services, access, hours, form and phone. We build these sites, connect them to the Google listing, and can maintain an older site.",
      zh: "对博比尼事务所或中小企业，有用页面是业务范围、交通、营业时间、表单与电话。",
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
      fr: "Création de site et informatique à Noisy-le-Sec | Genesis Connect",
      en: "Websites and IT in Noisy-le-Sec | Genesis Connect",
      zh: "努瓦西勒塞克网站与IT | Genesis Connect",
    },
    description: {
      fr: "Sites internet, SEO local et maintenance informatique pour les entreprises de Noisy-le-Sec et des communes voisines.",
      en: "Websites, local SEO and IT maintenance for businesses in Noisy-le-Sec and nearby towns.",
      zh: "为努瓦西勒塞克及周边企业提供网站、本地SEO与IT维护。",
    },
    intro: {
      fr: "Noisy-le-Sec est une commune de proximité, avec des commerces, des artisans et des petites entreprises qui cherchent un prestataire joignable.",
      en: "Noisy-le-Sec is a local town with shops, craftsmen and small firms looking for a reachable provider.",
      zh: "努瓦西勒塞克有商店、手工业者与小企业，他们需要能联系上的服务商。",
    },
    localFocus: {
      fr: "Les recherches locales restent modestes, donc plus accessibles qu’à Paris. Une page claire, une fiche Google et des avis suffisent souvent à entrer dans le top 3 local plus vite. Nous créons le site, nous le relions aux communes voisines, et nous assurons la maintenance. Romainville, Bobigny et Bondy font partie du même bassin.",
      en: "Local searches stay modest, so they are more reachable than Paris. A clear page, a Google listing and reviews are often enough to enter the local top 3 faster.",
      zh: "本地搜索量较小，因此比巴黎更容易进入前列。清晰页面、Google商家与评价通常就能更快进入本地前三。",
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
      fr: "Sites internet, SEO local et suivi à distance pour Strasbourg et l’Eurométropole. Environ 880 recherches par mois sur « création site internet Strasbourg ».",
      en: "Websites, local SEO and remote follow-up for Strasbourg and the Eurometropolis.",
      zh: "为斯特拉斯堡及欧洲都会区提供网站、本地SEO与远程跟进。",
    },
    intro: {
      fr: "Strasbourg a un vrai volume web : environ 880 recherches par mois pour « création site internet Strasbourg », et 500 à 1 300 pour « agence web Strasbourg ». Le studio reste à Aubervilliers ; le travail se fait à distance, avec des points visio.",
      en: "Strasbourg has real web demand: about 880 monthly searches for website creation. The studio stays in Aubervilliers; work is remote, with video calls.",
      zh: "斯特拉斯堡有真实网站需求：“création site internet Strasbourg”每月约880次。工作室仍在欧贝维利耶，以远程和视频会议协作。",
    },
    localFocus: {
      fr: "À Strasbourg, beaucoup d’entreprises ont besoin d’un site clair, parfois bilingue français-allemand, et d’un SEO local sur l’Eurométropole. Nous ne prétendons pas avoir un bureau strasbourgeois. Nous livrons le site, la structure SEO et le suivi. Schiltigheim, Illkirch-Graffenstaden et Haguenau font partie de la même zone de travail à distance.",
      en: "In Strasbourg, many firms need a clear site, sometimes French-German, and local SEO across the Eurometropolis. We do not claim a Strasbourg office. We deliver the site, SEO structure and follow-up.",
      zh: "斯特拉斯堡许多企业需要清晰网站，有时需法德双语，以及欧洲都会区本地SEO。我们不宣称在斯特拉斯堡设有办公室。",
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
      fr: "Bondy est une commune du 93 où les recherches restent locales : métier + ville, rarement « agence web 93 ». Une page dédiée sert ces requêtes sans renvoyer vers Paris.",
      en: "Bondy is a 93 town where searches stay local: trade plus city name. A dedicated page answers those queries without sending people to Paris.",
      zh: "邦迪的搜索通常是行业加城市名。独立页面回应这些查询，而不是把人导向巴黎。",
    },
    localFocus: {
      fr: "À Bondy, le besoin fréquent est un site clair pour un commerce ou un artisan, plus un contact immédiat. Nous créons ou reprenons le site, nous l’alignons avec la fiche Google d’Aubervilliers, et nous pouvons suivre le parc informatique. Noisy-le-Sec, Bobigny et Rosny-sous-Bois sont dans le même bassin.",
      en: "In Bondy, the usual need is a clear site for a shop or craftsman, plus immediate contact. We create or take over the site and keep it aligned with the Aubervilliers Google listing.",
      zh: "在邦迪，常见需求是商店或手工业者的清晰网站，以及即时联系。我们创建或接手网站，并与欧贝维利耶的Google商家保持一致。",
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
      fr: "Romainville mélange ateliers, commerces et petites entreprises. Les clients cherchent souvent un prestataire joignable, pas une agence parisienne trop large.",
      en: "Romainville mixes workshops, shops and small firms. Clients often look for a reachable provider, not a broad Paris agency.",
      zh: "罗曼维尔有工作室、商店与小企业。客户常找能联系上的服务商。",
    },
    localFocus: {
      fr: "Un site à Romainville doit montrer le métier, le quartier et un téléphone visible. Nous travaillons la création, la reprise d’anciens sites, et le SEO local vers Pantin, Noisy-le-Sec et Montreuil. Le studio d’Aubervilliers reste le point de contact unique.",
      en: "A Romainville site should show the trade, the neighbourhood and a visible phone number. We handle creation, redesigns and local SEO toward nearby towns.",
      zh: "罗曼维尔网站应展示行业、街区与可见电话。我们处理建站、改版与周边本地SEO。",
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
      fr: "Drancy est proche du studio. Les demandes y portent souvent sur un site vitrine, une fiche Google, ou un suivi informatique simple pour une petite structure.",
      en: "Drancy is close to the studio. Requests often concern a showcase site, a Google listing, or simple IT follow-up.",
      zh: "德朗西靠近工作室。需求通常是展示网站、Google商家或小型IT跟进。",
    },
    localFocus: {
      fr: "À Drancy, un site utile affiche horaires, zone et contact. Nous créons ces pages, nous les relions à Bobigny, La Courneuve et Aubervilliers, et nous pouvons maintenir un ancien site trop lent. Le téléphone reste le 07 76 10 31 57.",
      en: "In Drancy, a useful site shows hours, area and contact. We build these pages and link them to nearby towns.",
      zh: "在德朗西，实用网站展示营业时间、服务范围与联系方式，并连接到周边城市。",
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
      fr: "Agence web à Vincennes | Site internet et SEO | Genesis Connect Studio",
      en: "Web studio in Vincennes | Websites and SEO | Genesis Connect Studio",
      zh: "万塞讷网站与SEO | Genesis Connect Studio",
    },
    description: {
      fr: "Création de site, refonte et SEO local pour cabinets, commerces et indépendants de Vincennes, depuis Aubervilliers.",
      en: "Websites, redesigns and local SEO for Vincennes practices, shops and independents, from Aubervilliers.",
      zh: "为万塞讷事务所、商店与独立从业者提供网站、改版与本地SEO。",
    },
    intro: {
      fr: "Vincennes a un tissu de cabinets, commerces et indépendants. La recherche locale y est plus qualitative que « agence web Paris », donc une page précise peut remonter plus vite.",
      en: "Vincennes has practices, shops and independents. Local search is more specific than “agence web Paris”, so a precise page can rise faster.",
      zh: "万塞讷有事务所、商店与独立从业者。本地搜索比巴黎更具体，独立页面可能更快上升。",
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
      fr: "Boulogne-Billancourt concentre sièges, commerces et professions libérales. La concurrence web y est plus forte qu’en Seine-Saint-Denis, donc la page doit être précise.",
      en: "Boulogne-Billancourt concentrates headquarters, shops and practices. Web competition is stronger than in Seine-Saint-Denis, so the page must be precise.",
      zh: "布洛涅-比扬古有总部、商店与专业机构。网站竞争强于塞纳-圣但尼，页面必须具体。",
    },
    localFocus: {
      fr: "Nous intervenons pour des entreprises de Boulogne depuis Aubervilliers : brief, site, SEO, suivi. Nous ne publions pas d’adresse à Boulogne. La page sert les recherches « création site internet Boulogne-Billancourt » et relie Paris, Issy et le contact réel du studio.",
      en: "We serve Boulogne businesses from Aubervilliers: brief, site, SEO, follow-up. We do not publish a Boulogne street address.",
      zh: "我们从欧贝维利耶服务布洛涅企业：需求、网站、SEO与跟进。我们不公布布洛涅街道地址。",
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
      fr: "Créteil concentre la préfecture, le lac et de nombreuses professions. Un site y sert surtout à expliquer l’activité et à prendre rendez-vous.",
      en: "Créteil concentrates the prefecture, the lake and many practices. A site mainly explains the activity and captures appointments.",
      zh: "克雷泰伊集中了省政府、湖泊与许多专业机构。网站主要用于说明业务并获取预约。",
    },
    localFocus: {
      fr: "Pour une structure à Créteil, les pages utiles sont services, accès, horaires et contact. Nous créons ces sites depuis Aubervilliers, nous les relions à la fiche Google, et nous pouvons suivre un parc informatique. Aucune adresse n’est inventée dans le 94.",
      en: "For a Créteil organisation, useful pages are services, access, hours and contact. We build these sites from Aubervilliers, without inventing a Val-de-Marne address.",
      zh: "对克雷泰伊机构，有用页面是业务、交通、营业时间与联系。我们从欧贝维利耶建站，不虚构94省地址。",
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
      fr: "Agence web à Nanterre | Site internet, SEO et informatique",
      en: "Web studio in Nanterre | Websites, SEO and IT",
      zh: "楠泰尔网站、SEO与IT | Genesis Connect Studio",
    },
    description: {
      fr: "Sites internet, SEO local et suivi informatique pour entreprises de Nanterre et du secteur de La Défense, depuis Aubervilliers.",
      en: "Websites, local SEO and IT follow-up for Nanterre and La Défense businesses, from Aubervilliers.",
      zh: "为楠泰尔与拉德芳斯企业提供网站、本地SEO与IT跟进。",
    },
    intro: {
      fr: "Nanterre mélange habitat, université et proximité de La Défense. Les recherches portent souvent sur un métier plus la ville, ou sur un prestataire capable de suivre un site déjà en ligne.",
      en: "Nanterre mixes housing, the university and proximity to La Défense. Searches often name a trade plus the city, or a provider who can take over an existing site.",
      zh: "楠泰尔靠近拉德芳斯。搜索通常是行业加城市，或接手已上线网站的服务商。",
    },
    localFocus: {
      fr: "Nous créons ou reprenons des sites pour des structures de Nanterre, avec un contact unique à Aubervilliers. La page évite de tout renvoyer vers « agence web Paris ». Le travail peut se faire à distance ou sur rendez-vous.",
      en: "We create or take over sites for Nanterre organisations, with a single contact in Aubervilliers. Work can be remote or by appointment.",
      zh: "我们为楠泰尔机构创建或接手网站，统一联系点在欧贝维利耶。可远程或预约。",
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
      fr: "Colmar a une demande réelle en création de site, plus faible que Strasbourg mais plus accessible. Le travail se fait à distance depuis Aubervilliers.",
      en: "Colmar has real website demand, lower than Strasbourg but more reachable. Work is remote from Aubervilliers.",
      zh: "科尔马有真实建站需求，低于斯特拉斯堡但更容易进入前列。工作从欧贝维利耶远程完成。",
    },
    localFocus: {
      fr: "À Colmar, beaucoup d’entreprises ont besoin d’un site clair, parfois bilingue, et d’une fiche Google tenue à jour. Nous ne prétendons pas avoir un bureau à Colmar. Nous livrons le site, la structure SEO et le suivi, en lien avec Strasbourg et Mulhouse.",
      en: "In Colmar, many firms need a clear site, sometimes bilingual, and an up-to-date Google listing. We do not claim a Colmar office.",
      zh: "科尔马许多企业需要清晰网站，有时双语，以及及时更新的Google商家。我们不宣称在科尔马设有办公室。",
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
      fr: "Rosny-sous-Bois est une commune de proximité, avec des commerces et des petites entreprises qui cherchent un prestataire joignable dans le 93.",
      en: "Rosny-sous-Bois is a nearby town with shops and small firms looking for a reachable provider in the 93.",
      zh: "罗尼苏布瓦有商店与小企业，他们需要93省能联系上的服务商。",
    },
    localFocus: {
      fr: "Une page Rosny évite de renvoyer ces recherches vers Paris. Nous créons le site, nous le relions à Bondy, Noisy-le-Sec et Montreuil, et nous gardons le même contact : 12 rue Henri Murger, Aubervilliers, 07 76 10 31 57.",
      en: "A Rosny page avoids sending these searches to Paris. The contact stays the Aubervilliers studio.",
      zh: "罗尼页面避免把这些搜索导向巴黎。联系方式仍是欧贝维利耶工作室。",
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
      fr: "Mulhouse a une demande web réelle, distincte de Strasbourg. Le studio n’y est pas installé : brief, site et SEO se font à distance.",
      en: "Mulhouse has real web demand, distinct from Strasbourg. The studio is not based there: brief, site and SEO are remote.",
      zh: "米卢斯有真实网站需求，与斯特拉斯堡不同。工作室不在当地，需求、网站与SEO远程完成。",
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
