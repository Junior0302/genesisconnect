import type { SeoLocale } from "@/lib/seo";

export type CityLocalFaq = {
  q: Record<SeoLocale, string>;
  a: Record<SeoLocale, string>;
};

export const cityLocalFaqs: Record<string, CityLocalFaq> = {
  aubervilliers: {
    q: {
      fr: "Intervenez-vous sur site à Aubervilliers, et la fiche Google reprend-elle le 93300 ?",
      en: "Do you work on site in Aubervilliers, and does the Google listing use 93300?",
      zh: "你们是否在欧贝维利耶现场服务？Google商家是否使用93300？",
    },
    a: {
      fr: "Oui. Le studio est au 93300 Aubervilliers. Les briefs et le suivi informatique peuvent se faire au studio ; la fiche Google reprend cette adresse, le 07 76 10 31 57 et les horaires lundi–vendredi 09:00–17:00.",
      en: "Yes. The studio is at 93300 Aubervilliers. Briefs and IT follow-up can happen at the studio; the Google listing uses this address, 07 76 10 31 57 and Monday–Friday 09:00–17:00.",
      zh: "可以。工作室位于93300 Aubervilliers。需求沟通与IT跟进可在工作室进行；Google商家使用该地址、07 76 10 31 57，以及周一至周五09:00–17:00。",
    },
  },
  paris: {
    q: {
      fr: "Pouvez-vous créer ou reprendre un site pour une entreprise parisienne sans adresse à Paris ?",
      en: "Can you create or take over a site for a Paris business without a Paris street address?",
      zh: "能否在没有巴黎街道地址的情况下，为巴黎企业创建或接手网站？",
    },
    a: {
      fr: "Oui. Nous créons, refondons et maintenons des sites pour des structures parisiennes depuis Aubervilliers. Le type de site, le délai et le budget sont clarifiés dès le premier échange. Les arrondissements du nord et de l’est restent les plus simples à suivre.",
      en: "Yes. We create, redesign and maintain sites for Paris organisations from Aubervilliers. Site type, timeline and budget are clarified in the first conversation. Northern and eastern arrondissements remain the easiest to follow.",
      zh: "可以。我们从欧贝维利耶为巴黎机构创建、改版并维护网站。首次沟通即明确网站类型、周期与预算。北部与东部城区最便于跟进。",
    },
  },
  "saint-denis": {
    q: {
      fr: "Un commerce de Saint-Denis peut-il indiquer l’accès depuis Pleyel ou la ligne 13 ?",
      en: "Can a Saint-Denis shop show access from Pleyel or line 13?",
      zh: "圣但尼商店能否写明从Pleyel或13号线如何到达？",
    },
    a: {
      fr: "Oui. Nous créons ou reprenons des sites pour commerces, cabinets et PME de Saint-Denis. Le site dit où l’on intervient, comment venir, et comment joindre le studio d’Aubervilliers au 07 76 10 31 57.",
      en: "Yes. We create or take over sites for Saint-Denis shops, practices and SMEs. The site says where you work, how to arrive, and how to reach the Aubervilliers studio on 07 76 10 31 57.",
      zh: "可以。我们为圣但尼商户、事务所与中小企业创建或接手网站。网站写明服务范围、到达方式，以及如何联系欧贝维利耶工作室：07 76 10 31 57。",
    },
  },
  pantin: {
    q: {
      fr: "Un site à Pantin peut-il montrer l’identité de l’entreprise, pas seulement un modèle générique ?",
      en: "Can a Pantin site show the firm’s identity, not only a generic template?",
      zh: "庞坦网站能否展示企业形象，而不只是通用模板？",
    },
    a: {
      fr: "Oui. Autour du canal, l’image du site compte autant que le contact. Nous travaillons l’identité, les pages services et le mobile, puis nous relions Pantin à Paris 19, Aubervilliers et Montreuil.",
      en: "Yes. Around the canal, site image matters as much as contact. We work on identity, service pages and mobile, then link Pantin to Paris 19, Aubervilliers and Montreuil.",
      zh: "可以。运河周边，网站形象与联系方式同样重要。我们处理品牌、服务页与移动端，再把庞坦连到巴黎19区、欧贝维利耶与蒙特勒伊。",
    },
  },
  montreuil: {
    q: {
      fr: "Créez-vous des sites pour un artisan ou un commerce du Bas-Montreuil ou de Croix-de-Chavaux ?",
      en: "Do you create sites for a craftsman or shop in Bas-Montreuil or Croix-de-Chavaux?",
      zh: "你们是否为下蒙特勒伊或Croix-de-Chavaux的手工业者或商店建站？",
    },
    a: {
      fr: "Oui. Un site local à Montreuil montre le métier, le quartier et un contact immédiat. Nous créons ou reprenons ces sites depuis Aubervilliers, et un rendez-vous peut se faire sur place.",
      en: "Yes. A local Montreuil site shows the trade, the neighbourhood and immediate contact. We create or take over these sites from Aubervilliers, and a meeting can happen on site.",
      zh: "可以。蒙特勒伊本地网站展示行业、街区与即时联系。我们从欧贝维利耶创建或接手这些网站，也可现场会面。",
    },
  },
  "saint-ouen": {
    q: {
      fr: "Un commerce du marché aux puces de Saint-Ouen peut-il afficher horaires, offre et contact dès l’arrivée sur le site ?",
      en: "Can a flea-market shop in Saint-Ouen show hours, offer and contact as soon as the site opens?",
      zh: "圣旺跳蚤市场的商店，能否让访客一打开网站就看到营业时间、服务与联系方式？",
    },
    a: {
      fr: "Oui. Un site à Saint-Ouen sert le client de passage et la recherche locale. Nous structurons les pages, le SEO local et la fiche Google, sans adresse inventée dans le 93400.",
      en: "Yes. A Saint-Ouen site serves walk-in clients and local search. We structure the pages, local SEO and the Google listing, without an invented 93400 address.",
      zh: "可以。圣旺网站服务到店客户与本地搜索。我们整理页面、本地SEO与Google商家，不虚构93400地址。",
    },
  },
  "la-courneuve": {
    q: {
      fr: "Pouvez-vous suivre un site et un petit parc informatique à La Courneuve, à côté du studio ?",
      en: "Can you follow a site and a small IT setup in La Courneuve, next to the studio?",
      zh: "能否在紧邻工作室的拉库尔讷沃跟进网站与小型IT设备？",
    },
    a: {
      fr: "Oui. La Courneuve est limitrophe d’Aubervilliers. Les demandes portent souvent sur un site simple, une messagerie ou un parc à maintenir. Le contact reste le 07 76 10 31 57.",
      en: "Yes. La Courneuve borders Aubervilliers. Requests often concern a simple site, business email or an IT fleet to maintain. Contact stays 07 76 10 31 57.",
      zh: "可以。拉库尔讷沃与欧贝维利耶相邻。需求通常是简单网站、企业邮箱或需要维护的设备。联系方式仍是07 76 10 31 57。",
    },
  },
  bobigny: {
    q: {
      fr: "Un cabinet près de la préfecture ou du tribunal de Bobigny peut-il avoir un site pour expliquer l’activité et prendre contact ?",
      en: "Can a practice near the Bobigny prefecture or court have a site that explains the activity and captures contact?",
      zh: "博比尼省政府或法院附近的事务所，能否有一个说明业务并获取联系的网站？",
    },
    a: {
      fr: "Oui. Les pages utiles sont les domaines d’intervention, l’accès, les horaires, le formulaire et le téléphone. Le contact publié reste celui du studio d’Aubervilliers, 07 76 10 31 57.",
      en: "Yes. Useful pages are services, access, hours, form and phone. The published contact stays the Aubervilliers studio, 07 76 10 31 57.",
      zh: "可以。有用页面是业务范围、交通、营业时间、表单与电话。对外公布的联系方式仍是欧贝维利耶工作室，07 76 10 31 57。",
    },
  },
  "noisy-le-sec": {
    q: {
      fr: "Un commerce du centre de Noisy-le-Sec peut-il avoir un site qui indique la gare, les horaires et un formulaire simple ?",
      en: "Can a town-centre shop in Noisy-le-Sec have a site that shows the station, opening hours and a simple form?",
      zh: "努瓦西勒塞克市中心的商店能否有一个写明车站、营业时间和简单表单的网站？",
    },
    a: {
      fr: "Oui. Nous créons ou reprenons un site vitrine avec horaires, itinéraire depuis la gare et un formulaire court. Le contact publié reste 93300 Aubervilliers, 07 76 10 31 57.",
      en: "Yes. We create or take over a showcase site with hours, directions from the station and a short form. The published contact stays 93300 Aubervilliers, 07 76 10 31 57.",
      zh: "可以。我们创建或接手展示网站，写明营业时间、从车站出发的路线和简短表单。对外公布的联系方式仍是93300 Aubervilliers，07 76 10 31 57。",
    },
  },
  strasbourg: {
    q: {
      fr: "Un projet à Strasbourg se fait-il à distance, sans bureau alsacien ?",
      en: "Is a Strasbourg project handled remotely, without an Alsace office?",
      zh: "斯特拉斯堡项目是否远程完成，且不设阿尔萨斯办公室？",
    },
    a: {
      fr: "Oui. Un bureau à Strasbourg est prévu, sans adresse publiée tant qu’il n’est pas ouvert. En attendant, le studio reste à Aubervilliers. Brief, site, SEO et suivi se font à distance, avec des points visio.",
      en: "Yes. A Strasbourg office is planned, with no street address published until it opens. Until then, the studio stays in Aubervilliers. Brief, site, SEO and follow-up are remote, with video calls.",
      zh: "是。斯特拉斯堡办公室即将设立，开业前不公布街道地址。在此之前，工作室仍在欧贝维利耶。需求、网站、SEO与跟进远程完成，并通过视频会议沟通。",
    },
  },
  bondy: {
    q: {
      fr: "Intervenez-vous pour un artisan ou un commerce près du canal de l’Ourcq à Bondy ?",
      en: "Do you work with a craftsman or shop near the Ourcq canal in Bondy?",
      zh: "你们是否服务邦迪乌尔克运河附近的手工业者或商店？",
    },
    a: {
      fr: "Oui. Nous créons ou reprenons le site, affichons les horaires et la zone, et pouvons suivre un petit parc informatique. Un brief peut se tenir au studio d’Aubervilliers ou sur place à Bondy.",
      en: "Yes. We create or take over the site, show hours and the service area, and can follow a small IT setup. A brief can happen at the Aubervilliers studio or on site in Bondy.",
      zh: "是。我们创建或接手网站，写明营业时间与服务范围，也可跟进小型IT设备。需求沟通可在欧贝维利耶工作室或邦迪现场进行。",
    },
  },
  romainville: {
    q: {
      fr: "Pouvez-vous reprendre le site trop lent d’un atelier à Romainville, avec photos et un formulaire court ?",
      en: "Can you take over a slow workshop site in Romainville, with photos and a short form?",
      zh: "能否接手罗曼维尔一家作坊过慢的网站，并加上照片与简短表单？",
    },
    a: {
      fr: "Oui. Nous reprenons une ancienne version trop lente, ajoutons photos, prestations et un formulaire court, puis tenons la fiche Google alignée sur Aubervilliers. Aucune adresse n’est publiée à Romainville.",
      en: "Yes. We take over a slow older version, add photos, services and a short form, then keep the Google listing aligned with Aubervilliers. No Romainville street address is published.",
      zh: "可以。我们接手过慢的旧版，加入照片、服务与简短表单，并让Google商家与欧贝维利耶一致。不公布罗曼维尔街道地址。",
    },
  },
  drancy: {
    q: {
      fr: "Une petite structure à Drancy peut-elle faire mettre à jour sa fiche Google sans ouvrir un bureau local ?",
      en: "Can a small organisation in Drancy update its Google listing without opening a local office?",
      zh: "德朗西的小型机构能否在不设当地办公室的情况下更新Google商家信息？",
    },
    a: {
      fr: "Oui. Nous créons les pages utiles — horaires, zone et contact — et pouvons reprendre un ancien site trop lent. Le téléphone et les horaires restent ceux du studio : 07 76 10 31 57, lundi–vendredi 09:00–17:00.",
      en: "Yes. We create the useful pages — hours, area and contact — and can take over a slow older site. Phone and hours stay those of the studio: 07 76 10 31 57, Monday–Friday 09:00–17:00.",
      zh: "可以。我们创建有用页面——营业时间、服务范围与联系方式——也可接手过慢的旧站。电话与营业时间仍是工作室的：07 76 10 31 57，周一至周五09:00–17:00。",
    },
  },
  vincennes: {
    q: {
      fr: "Un cabinet à Vincennes peut-il avoir un site qui explique l’activité et l’accès depuis le RER A ?",
      en: "Can a Vincennes practice have a site that explains the activity and access from RER A?",
      zh: "万塞讷事务所能否有一个说明业务与RER A交通的网站？",
    },
    a: {
      fr: "Oui. Nous créons ou reprenons ces sites, puis nous travaillons le SEO local vers Montreuil et Paris 12. Le studio reste à Aubervilliers, sans adresse inventée dans le 94.",
      en: "Yes. We create or take over these sites, then work local SEO toward Montreuil and Paris 12. The studio stays in Aubervilliers, without an invented Val-de-Marne address.",
      zh: "可以。我们创建或接手这些网站，再把本地SEO连到蒙特勒伊与巴黎12区。工作室仍在欧贝维利耶，不虚构94省地址。",
    },
  },
  "boulogne-billancourt": {
    q: {
      fr: "Le travail pour une entreprise de Boulogne-Billancourt se fait-il depuis Aubervilliers ?",
      en: "Is work for a Boulogne-Billancourt business done from Aubervilliers?",
      zh: "布洛涅-比扬古企业的工作是否从欧贝维利耶完成？",
    },
    a: {
      fr: "Oui. Brief, site, SEO et suivi partent du studio, souvent en visio. Nous ne publions pas d’adresse à Boulogne. Le téléphone reste le 07 76 10 31 57.",
      en: "Yes. Brief, site, SEO and follow-up start from the studio, often by video call. We do not publish a Boulogne street address. The phone stays 07 76 10 31 57.",
      zh: "是。需求、网站、SEO与跟进从工作室出发，通常通过视频会议。我们不公布布洛涅街道地址。电话仍是07 76 10 31 57。",
    },
  },
  creteil: {
    q: {
      fr: "Un cabinet près du pôle de santé de Créteil peut-il avoir un site qui explique l’accès, les horaires et la prise de contact ?",
      en: "Can a practice near the Créteil health hub have a site that explains access, hours and how to get in touch?",
      zh: "克雷泰伊医疗区附近的事务所，能否有一个说明交通、营业时间与联系方式的网站？",
    },
    a: {
      fr: "Oui. Le site explique l’activité, l’accès, les horaires et le moyen de prendre rendez-vous. Nous ne publions pas d’adresse dans le Val-de-Marne ; le téléphone reste le 07 76 10 31 57.",
      en: "Yes. The site explains the activity, access, hours and how to book. We do not publish a Val-de-Marne street address; the phone stays 07 76 10 31 57.",
      zh: "可以。网站说明业务、交通、营业时间与预约途径。我们不公布马恩河谷省街道地址；电话仍是07 76 10 31 57。",
    },
  },
  nanterre: {
    q: {
      fr: "Pouvez-vous reprendre un site déjà en ligne pour une structure de Nanterre ou de La Défense ?",
      en: "Can you take over an existing site for a Nanterre or La Défense organisation?",
      zh: "能否为楠泰尔或拉德芳斯机构接手已上线网站？",
    },
    a: {
      fr: "Oui. Nous créons ou reprenons des sites, avec un contact unique à Aubervilliers. Un client de Nanterre doit voir le type de site, le délai et le téléphone 07 76 10 31 57.",
      en: "Yes. We create or take over sites, with a single contact in Aubervilliers. A Nanterre client should see the site type, timeline and phone 07 76 10 31 57.",
      zh: "可以。我们创建或接手网站，统一联系点在欧贝维利耶。楠泰尔客户应能看到网站类型、周期与电话07 76 10 31 57。",
    },
  },
  colmar: {
    q: {
      fr: "Un site à Colmar peut-il être bilingue, et le travail se fait-il à distance depuis Aubervilliers ?",
      en: "Can a Colmar site be bilingual, and is the work done remotely from Aubervilliers?",
      zh: "科尔马的网站能否做成双语？工作是否从欧贝维利耶远程完成？",
    },
    a: {
      fr: "Oui. Nous livrons le site, parfois bilingue, et le suivi à distance. Nous ne prétendons pas avoir un bureau à Colmar ; les briefs se tiennent en visio.",
      en: "Yes. We deliver the site, sometimes bilingual, and remote follow-up. We do not claim a Colmar office; briefs take place by video call.",
      zh: "可以。我们交付网站，有时双语，并远程跟进。我们不宣称在科尔马设有办公室；需求沟通通过视频会议进行。",
    },
  },
  "rosny-sous-bois": {
    q: {
      fr: "Un commerce près de Rosny 2 ou de la gare RER E peut-il afficher horaires et accès sur son site ?",
      en: "Can a shop near Rosny 2 or the RER E station show hours and access on its site?",
      zh: "Rosny 2或RER E站附近的商店，能否在网站上写明营业时间与交通？",
    },
    a: {
      fr: "Oui. Nous créons le site, affichons les horaires et l’accès, et pouvons suivre un petit parc informatique. Le contact publié reste 93300 Aubervilliers, 07 76 10 31 57.",
      en: "Yes. We create the site, show hours and access, and can follow a small IT setup. The published contact stays 93300 Aubervilliers, 07 76 10 31 57.",
      zh: "可以。我们创建网站，写明营业时间与交通，也可跟进小型IT设备。对外公布的联系方式仍是93300 Aubervilliers，07 76 10 31 57。",
    },
  },
  mulhouse: {
    q: {
      fr: "Une entreprise à Mulhouse a-t-elle besoin d’un site distinct de celui de Strasbourg ?",
      en: "Does a Mulhouse business need a site distinct from a Strasbourg one?",
      zh: "米卢斯企业是否需要与斯特拉斯堡不同的独立网站？",
    },
    a: {
      fr: "Oui. Mulhouse a une demande distincte : le site montre l’activité locale, le contact et, si besoin, une version bilingue. Aucune adresse mulhousienne n’est publiée.",
      en: "Yes. Mulhouse has distinct demand: the site shows the local activity, contact details and, when needed, a bilingual version. No Mulhouse street address is published.",
      zh: "是。米卢斯需求不同：网站展示本地业务、联系方式，必要时提供双语版本。不公布米卢斯街道地址。",
    },
  },
  lille: {
    q: {
      fr: "Un projet à Lille se fait-il à distance, en attendant le bureau prévu ?",
      en: "Is a Lille project handled remotely, while the planned office is not yet open?",
      zh: "里尔项目是否在办公室开业前远程完成？",
    },
    a: {
      fr: "Oui. Un bureau à Lille est prévu, sans adresse publiée tant qu’il n’est pas ouvert. En attendant, le studio reste au 93300 Aubervilliers. Brief, site, SEO et suivi se font à distance, avec des points visio. Le contact publié reste 07 76 10 31 57, lundi–vendredi 09:00–17:00.",
      en: "Yes. A Lille office is planned, with no street address published until it opens. Until then, the studio stays at 93300 Aubervilliers. Brief, site, SEO and follow-up are remote, with video calls. The published contact stays 07 76 10 31 57, Monday–Friday 09:00–17:00.",
      zh: "是。里尔办公室即将设立，开业前不公布街道地址。在此之前，工作室仍在93300 Aubervilliers。需求、网站、SEO与跟进远程完成，并通过视频会议沟通。对外公布的联系方式仍是07 76 10 31 57，周一至周五09:00–17:00。",
    },
  },
};

export function getCityLocalFaq(slug: string, locale: string) {
  const faq = cityLocalFaqs[slug];
  if (!faq) return null;
  const safeLocale: SeoLocale = locale === "en" || locale === "zh" ? locale : "fr";
  return { q: faq.q[safeLocale], a: faq.a[safeLocale] };
}
