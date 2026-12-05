export interface PortfolioItem {
  id: string;
  title: string;
  client?: string;
  industry?: string;
  category?: string;
  challenge?: string;
  solution?: string;
  outcome?: string;
  image: string;
  images: string[];
  tags: string[];
  description?: string;
  location?: string;
  date?: string;
}

// NOTE: Items below with `image: "/placeholder.svg..."` are awaiting real assets.
// Replace both `image` and `images[]` once photography is delivered. Copy on those
// entries is a working brief — confirm specifics with the project lead before publishing.

export const portfolioItems: PortfolioItem[] = [
  // ---------------------------------------------------------------------------
  // LIVE PROJECTS (real images)
  // ---------------------------------------------------------------------------
  {
    id: "enived-air-logistics",
    title: "Social Media Graphics",
    client: "ENIVED AIR & LOGISTICS LTD",
    industry: "AIR & LOGISTICS",
    category: "social-media-designs",
    challenge:
      "ENIVED AIR & LOGISTICS LTD. needed graphics designs for social media to effectively represent their brand's objectives.",
    solution:
      "Elegance Inspired Limited produced highly engaging graphics designs that effectively represents their brand on social media. Our contributions included visual representation of the brand's logo and colors.",
    outcome:
      "Positive feedback on the seamless integration and interest generated.",
    image: "/enived/enived-four.jpg",
    images: [
      "/enived/enived-two.jpg",
      "/enived/enived-one.jpg",
      "/enived/enived-three.jpg",
      "/enived/enived-six.jpg",
      "/enived/enived-five.jpg",
      "/enived/enived-seven.jpg",
    ],
    tags: ["Social Media", "Graphic Design", "Branding"],
    description:
      "Social media design and management for Enived Air Logistics, increasing brand awareness and engagement.",
  },
  {
    id: "ayency-foods-beverages",
    title: "Product Rebranding",
    client: "AYENCY FOODS & BEVERAGES",
    industry: "FOODS & BEVERAGES",
    category: "product-branding",
    challenge:
      "AYENCY FOODS & BEVERAGES needed a rebranding designs for their products to effectively represent their brand's objectives.",
    solution:
      "Elegance Inspired Limited created a rebrand design for all products. Our contributions included visual representation of the brand's logo, colors & branding collaterals.",
    outcome:
      "Positive feedback on the seamless integration and interest generated.",
    image: "/ayency/ayency-foods-one.jpg",
    images: [
      "/ayency/ayency-foods-two.jpg",
      "/ayency/ayency-foods-three.jpg",
      "/ayency/ayency-foods-four.jpg",
    ],
    tags: ["Product Branding", "Packaging Design", "Rebranding"],
    description:
      "Product packaging design for Ayency Foods & Beverages, creating an appealing and functional packaging solution.",
  },
  {
    id: "bolt-fleet",
    title: "Brand Collaterals",
    client: "BOLT FLEET",
    industry: "LOGISTICS",
    category: "branding",
    challenge:
      "Bolt Fleet needed some brand collaterials to effectively represent their brand's objectives.",
    solution:
      "Elegance Inspired Limited produced high quality T-shirts and Umbrellas to effectively represent their brand. Our contributions included visual representation of the brand's logo, branding collaterals.",
    outcome:
      "Positive feedback on the seamless integration and interest generated.",
    image: "/bolt/2 (2).jpg",
    images: ["/bolt/3 (2).jpg", "/bolt/1 (2).jpg", "/bolt/4.jpg"],
    tags: ["Brand Collaterals", "Merchandise", "Corporate Branding"],
    description:
      "Custom brand collaterals for Bolt Fleet, including T-shirts and umbrellas that effectively represent their brand identity.",
  },
  {
    id: "necci-consultants",
    title: "Event Branding",
    client: "NECCI CONSULTANTS LIMITED",
    industry: "PR CONSULTING",
    category: "event-branding",
    challenge:
      'Necci Consultants Limited needed an event branding to effectively represent the 24th edition themed "Women in Technology"',
    solution:
      "Elegance Inspired Limited created an appealing event design. Our contributions included visual representation of the event materials such as ; Flyers, Entrance designs, stage design, t-shirt, writing materials, and social media engagement for the event.",
    outcome: "Positive feedback on the seamless project execution.",
    image: "/necci-consult.jpg",
    images: [
      "/necci-consult.jpg",
      "/temi.jpg",
      "/tech woman.jpg",
      "/main (2).jpg",
      "/necci-consult.jpg",
    ],
    tags: ["Event Branding", "PR", "Women in Tech"],
    description:
      "Complete event branding package for NECCI PR ROUNDTABLE 24th Edition, including banners, shirts, badges, and promotional materials.",
    location: "Eko Hotel Lagos, Nigeria",
    date: "2023",
  },
  {
    id: "nnpc",
    title: "Corporate Gifts",
    client: "NNPC",
    industry: "OIL & GAS",
    category: "corporate-gifts",
    challenge:
      "CSS DIVISION OF NNPC needed some corporate branded gifts collaterals for a retreat to effectively represent their brand's objectives.",
    solution:
      "Elegance Inspired Limited produced high quality Gift boxes that effectively represented their brand. Our contributions included visual representation of the brand's logo and colors.",
    outcome:
      "Positive feedback on the seamless integration and interest generated.",
    image: "/nnpc/nnpc 3.jpg",
    images: ["/nnpc/nnpc 1.jpg", "/nnpc/nnpc 3.jpg", "/nnpc/nnpc 3.jpg"],
    tags: ["Corporate Gifts", "Oil & Gas", "Retreat"],
    description:
      "Custom designed corporate gift packages for NNPC's CSS Division retreat, featuring branded items that effectively represent their corporate identity.",
  },
  {
    id: "access-bank",
    title: "Corporate Gifts",
    client: "ACCESS BANK",
    industry: "BANKING & FINANCE",
    category: "corporate-gifts",
    challenge:
      "ACCESS BANK needed some corporate branded gifts collaterials to effectively represent their brand's objectives.",
    solution:
      "Elegance Inspired Limited produced high quality Gift boxes to effectively represent their brand. Our contributions included visual representation of the brand's logo and colors.",
    outcome:
      "Positive feedback on the seamless integration and interest generated.",
    image: "/access/1 (1).jpg",
    images: ["/access/1 (1).jpg", "/access/1 (1).jpg", "/access/1 (1).jpg"],
    tags: ["Corporate Gifts", "Banking", "Brand Representation"],
    description:
      "Premium corporate gift packages for Access Bank, designed to strengthen client relationships and enhance brand recognition.",
  },
  {
    id: "pumpkin-properties",
    title: "Corporate Gifts",
    client: "PUMPKIN PROPERTIES",
    industry: "REAL ESTATE",
    category: "corporate-gifts",
    challenge:
      "PUMPKIN PROPERTIES needed some corporate branded gifts collaterals to effectively represent their brand's objectives.",
    solution:
      "Elegance Inspired Limited produced high quality Gift boxes to effectively represent their brand. Our contributions included visual representation of the brand's logo and colors.",
    outcome:
      "Positive feedback on the seamless integration and interest generated.",
    image: "/pumpkin/P 2.jpg",
    images: ["/pumpkin/P 2.jpg", "/pumpkin/P 2.jpg", "/pumpkin/P 2.jpg"],
    tags: ["Corporate Gifts", "Real Estate", "Brand Representation"],
    description:
      "Elegant corporate gift packages for Pumpkin Properties, designed to impress clients and reflect the premium nature of their real estate offerings.",
  },
  {
    id: "alphabets-brand-identity",
    title: "Alphabets Brand Identity",
    description:
      "Comprehensive brand identity design for Alphabets, including logo, color palette, typography, and brand guidelines.",
    category: "brand-identity",
    client: "Alphabets",
    industry: "EDUCATION",
    date: "2022",
    challenge:
      "Alphabets needed a comprehensive brand identity that would appeal to both parents and children while conveying educational values.",
    solution:
      "We developed a complete brand identity system including a playful yet professional logo, a vibrant color palette, custom typography, and comprehensive brand guidelines for consistent application.",
    outcome:
      "The new brand identity has been successfully implemented across all touchpoints, resulting in increased brand recognition and positive feedback from stakeholders.",
    image: "/alphabets.jpg",
    images: [
      "/alphabet/1 (1).jpg",
      "/alphabet/2 (2).jpg",
      "/alphabet/7.jpg",
      "/alphabet/8.jpg",
    ],
    tags: ["Brand Identity", "Logo Design", "Brand Guidelines"],
  },

  // ---------------------------------------------------------------------------
  // NEW PROJECTS — awaiting real imagery. Copy is a working brief.
  // ---------------------------------------------------------------------------

  // ===== Merged multi-deliverable clients =====
  {
    id: "performx",
    title: "PerformX — Brand, Event & Motion",
    client: "PERFORMX",
    industry: "FITNESS & LIFESTYLE EVENTS",
    category: "event-branding",
    date: "2025",
    challenge:
      "PerformX came to us for a full-stack brand launch: a distinct visual identity, a city-wide outdoor presence, a fully dressed event venue, and the motion content to drive anticipation online before and during the show.",
    solution:
      "Elegance Inspired built the brand from the ground up — logo system, type, colour language and usage guidelines — then extended it across a billboard campaign, venue signage and wayfinding, stage and backdrop design, event collateral (lanyards, passes, programmes, t-shirts), and a slate of motion reels and animated communications for digital rollout.",
    outcome:
      "An integrated brand and event experience that felt consistent from the first billboard a guest spotted on the road to the final stage reveal — and generated strong on-platform engagement from the motion assets through the campaign window.",
    image: "/performx/stage-blue.webp",
    images: [
      "/performx/stationery-set.webp",
      "/performx/billboard.webp",
      "/performx/stage-summit.webp",
      "/performx/stage-blue.webp",
      "/performx/stage-orange.webp",
      "/performx/wayfinding.webp",
      "/performx/rollup-banner.webp",
      "/performx/file-cover-envelope.webp",
      "/performx/t-shirt.webp",
      "/performx/wristbands.webp",
    ],
    tags: [
      "Brand Identity",
      "Event Branding",
      "Billboard Campaign",
      "Event Venue",
      "Event Materials",
      "Motion",
    ],
    description:
      "End-to-end brand, event and motion work for PerformX — covering identity design, billboards, venue dressing, event collateral and animated digital communications.",
  },
  {
    id: "agora",
    title: "Agora 2.0 — Rebrand, Events, Gifts & Motion",
    client: "AGORA",
    industry: "COMMUNITY & EVENTS",
    category: "brand-identity",
    date: "2025",
    challenge:
      "Agora was ready to evolve. The platform needed a mature second-generation identity (Agora 2.0), a clear visual language for its event digital communications, bespoke corporate gifting, and motion animations that could carry the refreshed brand across social and in-event screens.",
    solution:
      "We delivered the Agora 2.0 brand refresh — refined wordmark, expanded colour system and a new typographic voice — and rolled it out through event digital communications (invites, countdowns, agenda cards, speaker reveals), a curated gift suite, and a library of motion animations designed to loop cleanly on both social feeds and venue displays.",
    outcome:
      "A cohesive, more grown-up Agora that reads clearly across every surface — from a looping stage animation to a boxed welcome gift — while keeping the energy of the original brand intact.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: [
      "Brand Refresh",
      "Event Digital Communications",
      "Corporate Gifts",
      "Motion Animation",
    ],
    description:
      "Agora 2.0 brand evolution plus event digital communications, corporate gifting and motion animation — a single refreshed visual language across every touchpoint.",
  },
  {
    id: "nexim",
    title: "NEXIM — Merchandise, Event Materials & Web App",
    client: "NEXIM BANK",
    industry: "BANKING & TRADE FINANCE",
    category: "web-app-development",
    date: "2025",
    challenge:
      "The Nigerian Export-Import Bank (NEXIM) needed three streams of work delivered in step: a corporate merchandise suite for staff and partners, a full set of event materials for stakeholder engagements, and a web application to streamline one of its internal service workflows.",
    solution:
      "On the brand side we produced premium corporate merchandise and a full event-materials kit — backdrops, programmes, lanyards, pull-ups and branded gifts. On the technology side we designed and built a responsive web application with a clean admin experience, built on a modern stack and hosted on infrastructure Elegance Inspired maintains.",
    outcome:
      "NEXIM now has a consistent physical brand presence across its people and events alongside a working digital tool — all delivered under one engagement.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: [
      "Corporate Merchandise",
      "Event Materials",
      "Web App",
      "Banking",
      "Public Sector",
    ],
    description:
      "A combined engagement for NEXIM covering corporate merchandise, event materials and a bespoke web application — brand and technology delivered side by side.",
  },
  {
    id: "multi-brand-social-media",
    title: "Social Media Designs — Multi-Brand Showcase",
    client: "AGORA · PERFORMX · BUSINESS HUB · NECCI PR · SOKEY",
    industry: "MULTI-INDUSTRY",
    category: "social-media-designs",
    date: "2025",
    challenge:
      "Five brands, five audiences, five very different tones of voice — all needing a consistent cadence of scroll-stopping social content without losing what makes each brand distinct.",
    solution:
      "We built a dedicated visual system per brand (Agora, PerformX, Business Hub, Necci PR and Sokey) and produced weekly social media designs against each — static posts, carousels, quote cards, event announcements and campaign reveals — coordinated through a shared content calendar.",
    outcome:
      "Each brand kept its own personality on-feed while benefiting from a studio workflow that could flex across industries — from community events to PR to lifestyle.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: [
      "Social Media Design",
      "Multi-Brand",
      "Content Design",
      "Campaign Design",
    ],
    description:
      "A rolling social media design programme across five brands — Agora, PerformX, Business Hub, Necci PR and Sokey — each with its own visual system under one studio workflow.",
  },

  // ===== Event branding =====
  {
    id: "necci-pr-2025",
    title: "Necci PR 2025 — Event Branding",
    client: "NECCI PR",
    industry: "PR CONSULTING",
    category: "event-branding",
    date: "2025",
    challenge:
      "Following the success of earlier editions, Necci PR returned to us for the 2025 flagship event. The brief: build on the equity of past years while giving the new edition its own clear visual identity.",
    solution:
      "We developed a fresh event look — key visual, colour accent and typographic treatment — and extended it across invitations, programmes, stage backdrop, step-and-repeat, delegate packs, speaker lower-thirds and social media assets.",
    outcome:
      "A premium, polished delegate experience that read as distinctly 2025 while still feeling of a piece with the Necci PR lineage.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: ["Event Branding", "PR", "Collateral Design"],
    description:
      "Full event branding for the 2025 edition of the Necci PR flagship — key visual through to stage, collateral and social.",
  },
  {
    id: "mofi-event-materials",
    title: "Mofi — Event Materials",
    client: "MOFI",
    industry: "PUBLIC SECTOR",
    category: "event-branding",
    date: "2025",
    challenge:
      "Mofi needed a complete set of event materials for a major stakeholder engagement — delivered on a tight production window without compromising on finish.",
    solution:
      "We produced the full collateral kit: backdrops, pull-up banners, programmes, name badges, lanyards, writing materials and branded gifts — colour-matched against Mofi's identity and finished to a corporate standard.",
    outcome:
      "The event opened on schedule with every touchpoint on-brand, from the entrance signage down to the pen in each delegate's folder.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: ["Event Materials", "Public Sector", "Print Production"],
    description:
      "Full event materials kit for Mofi — from backdrop to delegate pack, produced end-to-end under a tight timeline.",
  },

  // ===== Brand identity =====
  {
    id: "aald-brand-identity",
    title: "AALD Company — Brand Identity",
    client: "AALD COMPANY",
    industry: "PROFESSIONAL SERVICES",
    category: "brand-identity",
    date: "2025",
    challenge:
      "AALD Company wanted a brand identity that would signal credibility and clarity to its professional audience from the first interaction.",
    solution:
      "We developed a full identity system — logo marque, colour palette, typographic stack and supporting iconography — and packaged it into brand guidelines so every future touchpoint lands consistently.",
    outcome:
      "A clean, confident identity that gives AALD a platform to grow into — ready for rollout across stationery, digital and environmental applications.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: ["Brand Identity", "Logo Design", "Guidelines"],
    description:
      "A full brand identity system for AALD Company — logo, palette, typography and guidelines, delivered ready to roll out.",
  },
  {
    id: "moo-productions-brand-identity",
    title: "Moo Productions — Brand Identity",
    client: "MOO PRODUCTIONS",
    industry: "MEDIA & PRODUCTION",
    category: "brand-identity",
    date: "2025",
    challenge:
      "Moo Productions needed an identity with enough creative edge to sit comfortably in the production industry while still being flexible enough to scale across film titles, social, and merchandise.",
    solution:
      "We crafted a bold wordmark-led identity backed by a secondary mark for small-scale use, a cinematic colour palette and a typographic system designed to work both on screen and in print.",
    outcome:
      "Moo Productions walked away with a brand that holds its own on a title card, a business card and a hoodie — all without compromise.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: ["Brand Identity", "Media", "Logo System"],
    description:
      "A production-industry brand identity for Moo Productions — built to flex from title cards to merchandise without losing character.",
  },
  {
    id: "travel-craft-brand-identity",
    title: "Travel Craft — Brand Identity",
    client: "TRAVEL CRAFT",
    industry: "TRAVEL & TOURISM",
    category: "brand-identity",
    date: "2025",
    challenge:
      "Travel Craft needed a brand that captured the craft of considered travel — not a generic tourism look, but something that felt bespoke and trustworthy to a discerning client.",
    solution:
      "We built an identity around an elegant wordmark, a travel-inspired colour story and a system of destination-led visual motifs, with applications across itinerary documents, social templates and digital touchpoints.",
    outcome:
      "A brand that signals premium, personal travel — the kind of identity clients want to see on a proposal before a trip even starts.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: ["Brand Identity", "Travel", "Logo Design"],
    description:
      "A considered brand identity for Travel Craft — built to feel bespoke across itineraries, social and client proposals.",
  },
  {
    id: "naco-group-brand-identity",
    title: "Naco Group — Brand Identity",
    client: "NACO GROUP",
    industry: "CONGLOMERATE",
    category: "brand-identity",
    date: "2025",
    challenge:
      "As a group with multiple business arms, Naco needed a parent identity strong enough to anchor every subsidiary while giving each one room to flex its own character.",
    solution:
      "We designed a group identity with a disciplined master logo, a colour framework that can stretch across sectors, and a modular sub-brand system — complete with guidelines for how new subsidiaries should enter the family.",
    outcome:
      "Naco Group now has a clear visual hierarchy from parent brand to subsidiary — easier to recognise, easier to extend.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: ["Brand Identity", "Brand Architecture", "Group Branding"],
    description:
      "A parent-and-subsidiary identity system for Naco Group — a disciplined visual hierarchy that scales as the group grows.",
  },
  {
    id: "sprout-branding",
    title: "Sprout — Branding",
    client: "SPROUT",
    industry: "LIFESTYLE",
    category: "brand-identity",
    date: "2025",
    challenge:
      "Sprout wanted a brand that felt fresh, approachable and had room to grow — literally and figuratively.",
    solution:
      "We delivered a friendly identity system led by an organic wordmark, a soft but confident colour palette, and a suite of brand assets ready for packaging, print and digital use.",
    outcome:
      "A warm, memorable brand that signals growth at first glance — and a toolkit flexible enough to go wherever Sprout goes next.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: ["Brand Identity", "Logo Design", "Lifestyle"],
    description:
      "A fresh, growth-ready brand identity for Sprout — friendly, confident and built to extend across packaging and digital.",
  },
  {
    id: "medipool-brand-identity",
    title: "Medipool — Brand Identity",
    client: "MEDIPOOL",
    industry: "HEALTHCARE",
    category: "brand-identity",
    date: "2025",
    challenge:
      "Medipool needed a healthcare brand that read as professional and trustworthy without feeling clinical or cold.",
    solution:
      "We developed a calm, modern identity — rounded wordmark, a reassuring palette anchored in blues and neutrals, and a photography and iconography direction designed for a human-first healthcare experience.",
    outcome:
      "A brand that feels safe, modern and approachable — an identity patients and partners both respond to.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: ["Brand Identity", "Healthcare", "Logo Design"],
    description:
      "A human-first healthcare brand identity for Medipool — calm, modern and designed to earn trust at first glance.",
  },

  // ===== Office signage =====
  {
    id: "jaba-lga-office-signage",
    title: "Jaba LGA — Office Signage",
    client: "JABA LOCAL GOVERNMENT AREA",
    industry: "PUBLIC SECTOR",
    category: "office-signage",
    date: "2025",
    challenge:
      "Jaba Local Government Area needed a complete signage refresh across its administrative offices — one that would communicate authority, support wayfinding, and stand up to daily public use.",
    solution:
      "We designed, fabricated and installed a full signage system — building marker, directional signs, door plates and departmental identifiers — matched to the LGA's identity and specified for durability.",
    outcome:
      "A unified, easier-to-navigate office complex with signage that reflects the seriousness of the institution.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: ["Office Signage", "Wayfinding", "Public Sector"],
    description:
      "A complete office signage system for Jaba LGA — building, departmental and directional, specified for durable public use.",
  },
  {
    id: "laj-cute-mansion-office-signage",
    title: "Laj Cute Mansion — Office Signage",
    client: "LAJ CUTE MANSION",
    industry: "HOSPITALITY & REAL ESTATE",
    category: "office-signage",
    date: "2025",
    challenge:
      "Laj Cute Mansion needed signage that matched the premium feel of the property while giving guests and staff clear wayfinding inside and out.",
    solution:
      "We produced an external building marker, reception signage, room and facility identifiers, and compliance/safety signs — all finished to premium hospitality standards and consistent with the property's brand.",
    outcome:
      "Signage that reinforces the property's positioning the moment a guest arrives — and quietly works hard every day after that.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: ["Office Signage", "Hospitality", "Wayfinding"],
    description:
      "Premium-finish signage for Laj Cute Mansion — exterior, reception, rooms and compliance, built for a hospitality standard.",
  },
  {
    id: "tls-contact-office-signage",
    title: "TLS Contact — Office Signage",
    client: "TLS CONTACT",
    industry: "VISA & CONSULAR SERVICES",
    category: "office-signage",
    date: "2025",
    challenge:
      "TLS Contact's applicant centre needed signage built around flow — visitors should know where to go the moment they walk in, with zero ambiguity.",
    solution:
      "We designed and installed a layered signage system: exterior branding, reception identification, numbered counter signs, queue direction and compliance notices — all aligned to TLS's corporate standards.",
    outcome:
      "A visibly calmer applicant experience inside the centre, with wayfinding that resolves questions before they're asked.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: ["Office Signage", "Wayfinding", "Corporate"],
    description:
      "A flow-first signage system for a TLS Contact applicant centre — exterior branding through to numbered counters and queue direction.",
  },

  // ===== Product branding / packaging =====
  {
    id: "gonzo-skincare-packaging",
    title: "Gonzo Skincare — Packaging",
    client: "GONZO SKINCARE",
    industry: "BEAUTY & SKINCARE",
    category: "product-branding",
    date: "2025",
    challenge:
      "Gonzo Skincare needed packaging that would earn shelf attention in a crowded category while communicating the honesty of the formulation inside.",
    solution:
      "We designed a packaging system across the core range — primary label design, secondary cartons and finishing details — anchored by a confident type-led front panel and a restrained colour story that lets ingredient claims breathe.",
    outcome:
      "Shelf-ready packaging that feels premium without overclaiming — and a system flexible enough to welcome new SKUs as the range grows.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: ["Packaging Design", "Product Branding", "Skincare"],
    description:
      "A packaging system for the Gonzo Skincare range — shelf-ready, type-led and built to scale as new SKUs land.",
  },

  // ===== Printing / book design =====
  {
    id: "books-by-dr-akin",
    title: "Books by Dr Akin",
    client: "DR AKIN",
    industry: "PUBLISHING",
    category: "printing",
    date: "2025",
    challenge:
      "Dr Akin needed a book design and print programme that would carry across multiple titles — covers, interior layouts, and the production detail that distinguishes a self-published feel from a professional one.",
    solution:
      "We designed cover art, typeset the interiors, built a consistent series look, and managed print production — spine, paper stock, finishing and binding — across the titles.",
    outcome:
      "A cohesive series of books that look and feel like they belong together on a shelf — and read as a professional body of work.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: ["Book Design", "Print Production", "Publishing"],
    description:
      "A multi-title book design and print programme for Dr Akin — covers, interiors and production, all handled as a coherent series.",
  },
  {
    id: "evolve-book",
    title: "Evolve — Book Design",
    client: "EVOLVE",
    industry: "PUBLISHING",
    category: "printing",
    date: "2025",
    challenge:
      "Evolve needed a book that felt as considered as the ideas inside it — from cover concept through to the way a reader meets each chapter.",
    solution:
      "We developed a cover concept and title treatment, laid out the interior with a clear hierarchy of chapter openers, body type and pull quotes, and oversaw print production through to final finishing.",
    outcome:
      "A finished title that readers want to pick up — and that gives the content the visual weight it deserves.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: ["Book Design", "Editorial Design", "Print Production"],
    description:
      "Cover and interior book design for Evolve, through to print production and finishing.",
  },

  // ---------------------------------------------------------------------------
  // ARCHIVED — existing items without real imagery. Commented out until assets
  // are delivered. Do not delete; restore in-place once images land.
  // ---------------------------------------------------------------------------
  /*
  {
    id: "tech-company-office-signage",
    title: "Tech Company Office Signage",
    description:
      "Custom office signage design and installation for a leading tech company headquarters.",
    category: "office-signage",
    client: "Tech Innovations Inc.",
    industry: "TECHNOLOGY",
    date: "2022",
    challenge:
      "Tech Innovations Inc. needed cohesive office signage that reflected their innovative brand while providing clear navigation throughout their new headquarters.",
    solution:
      "We designed and implemented a comprehensive signage system using modern materials and digital elements that aligned with their brand identity while enhancing the office experience.",
    outcome:
      "The signage system has improved wayfinding efficiency by 40% and received praise from employees and visitors for its aesthetic appeal and functionality.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: ["Office Signage", "Corporate Branding"],
  },
  {
    id: "holiday-corporate-gifts",
    title: "Holiday Corporate Gift Package",
    description:
      "Custom designed corporate gift packages for client appreciation during the holiday season.",
    category: "corporate-gifts",
    client: "Multiple Clients",
    industry: "VARIOUS",
    date: "2022",
    challenge:
      "Our clients needed memorable and branded holiday gift packages that would stand out from typical corporate gifts while maintaining their brand identity.",
    solution:
      "We designed custom gift boxes with premium items tailored to each client's brand and target audience, incorporating subtle branding elements that felt luxurious rather than promotional.",
    outcome:
      "The gift packages generated significant positive feedback, with several recipients sharing photos on social media and reaching out to express their appreciation.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: ["Corporate Gifts", "Custom Design"],
  },
  {
    id: "retail-brand-billboard",
    title: "Retail Brand Billboard Campaign",
    description:
      "Strategic billboard placement and design for a retail brand's seasonal campaign.",
    category: "billboard-placement",
    client: "Fashion Retailer",
    industry: "RETAIL",
    date: "2023",
    challenge:
      "A leading fashion retailer needed to drive foot traffic to their stores during a major seasonal sale with high-impact outdoor advertising.",
    solution:
      "We developed eye-catching billboard designs and identified strategic high-traffic locations to maximize visibility among the target demographic, implementing a phased rollout to build anticipation.",
    outcome:
      "The campaign resulted in a 35% increase in store visits compared to the previous season's sale, with 28% of new customers citing the billboards as how they learned about the promotion.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: ["Billboard", "Outdoor Advertising"],
  },
  {
    id: "restaurant-menu-printing",
    title: "Premium Restaurant Menu Printing",
    description:
      "High-quality menu design and printing for an upscale restaurant chain.",
    category: "printing",
    client: "Gourmet Dining Group",
    industry: "HOSPITALITY",
    date: "2023",
    challenge:
      "Gourmet Dining Group needed menus that reflected their upscale dining experience while being durable enough for daily use across multiple locations.",
    solution:
      "We designed elegant menus using premium materials with special finishes, incorporating the restaurant's visual identity while highlighting their signature dishes with custom photography.",
    outcome:
      "The new menus have enhanced the dining experience, with customer surveys showing a 22% increase in positive comments about the overall restaurant ambiance.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: ["Printing", "Menu Design"],
  },
  {
    id: "ecommerce-website-development",
    title: "E-commerce Website Development",
    description:
      "Custom e-commerce website design and development with integrated payment solutions.",
    category: "web-app-development",
    client: "Online Retailer",
    industry: "E-COMMERCE",
    date: "2022",
    challenge:
      "An established brick-and-mortar retailer needed to expand their business online with a user-friendly e-commerce platform that reflected their in-store experience.",
    solution:
      "We developed a custom e-commerce website with intuitive navigation, seamless checkout process, and integrated inventory management, ensuring the digital experience matched their brand standards.",
    outcome:
      "The website launched successfully with a 98% completion rate for transactions and generated 45% more online revenue than projected in the first quarter.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: ["Web Development", "E-commerce"],
  },
  {
    id: "social-media-ad-campaign",
    title: "Targeted Social Media Ad Campaign",
    description:
      "Strategic social media advertising campaign with targeted audience segmentation and performance tracking.",
    category: "social-media-ad",
    client: "Service Provider",
    industry: "PROFESSIONAL SERVICES",
    date: "2023",
    challenge:
      "A professional service provider needed to reach specific business decision-makers with a limited advertising budget.",
    solution:
      "We developed a highly targeted social media campaign using detailed audience segmentation, A/B testing of ad creative, and continuous optimization based on performance metrics.",
    outcome:
      "The campaign achieved a 320% return on ad spend, generating 47 qualified leads that converted to 12 new clients within the first two months.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: ["Social Media Ads", "Digital Marketing"],
  },
  {
    id: "social-media-management-retail",
    title: "Retail Brand Social Media Management",
    description:
      "Ongoing social media management including content creation, scheduling, and community engagement.",
    category: "social-media-management",
    client: "Retail Brand",
    industry: "RETAIL",
    date: "2023",
    challenge:
      "A retail brand with multiple product lines needed consistent social media presence across platforms to increase engagement and drive online sales.",
    solution:
      "We implemented a comprehensive social media strategy with platform-specific content calendars, engaging visuals, and community management protocols to build relationships with followers.",
    outcome:
      "Over six months, the brand saw a 78% increase in engagement, 45% growth in followers, and a 32% increase in website traffic from social media channels.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: ["Social Media Management", "Content Creation"],
  },
  {
    id: "mobile-app-development",
    title: "Customer Loyalty Mobile App",
    description:
      "Custom mobile application development for a customer loyalty program with rewards tracking.",
    category: "web-app-development",
    client: "Retail Chain",
    industry: "RETAIL",
    date: "2022",
    challenge:
      "A retail chain wanted to modernize their paper-based loyalty program with a mobile app that would increase customer retention and provide valuable data.",
    solution:
      "We developed a user-friendly mobile app with point tracking, personalized rewards, and exclusive offers, integrating it with their existing POS system for seamless operation.",
    outcome:
      "Within three months of launch, the app achieved a 65% adoption rate among existing customers and increased repeat purchase frequency by 28%.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: ["App Development", "Customer Loyalty"],
  },
  {
    id: "shoprite",
    title: "Store Promotion",
    client: "SHOPRITE",
    industry: "RETAIL",
    category: "advertising",
    challenge:
      "SHOPRITE needed to increase foot traffic and customer engagement during their anniversary sale.",
    solution:
      "Elegance Inspired Limited designed and executed a comprehensive in-store and digital promotional campaign highlighting exclusive offers and limited-time deals.",
    outcome:
      "30% increase in store traffic during the promotion period and significant boost in sales conversion.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: ["Retail", "Promotion", "In-store Marketing"],
    description:
      "Comprehensive in-store and digital promotional campaign for Shoprite's anniversary sale, driving increased foot traffic and sales.",
  },
  {
    id: "first-bank",
    title: "Digital Campaign",
    client: "FIRST BANK",
    industry: "BANKING & FINANCE",
    category: "digital",
    challenge:
      "FIRST BANK wanted to promote their new mobile banking features to younger customers.",
    solution:
      "Elegance Inspired Limited created an engaging digital campaign across social media platforms with interactive content demonstrating the ease and benefits of the new features.",
    outcome:
      "45% increase in app downloads among the target demographic and positive user engagement metrics.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: ["Digital Campaign", "Banking", "Mobile App"],
    description:
      "Engaging digital campaign for First Bank's mobile banking features, targeting younger customers through interactive social media content.",
  },
  {
    id: "dangote-group",
    title: "Annual Report",
    client: "DANGOTE GROUP",
    industry: "MANUFACTURING",
    category: "print",
    challenge:
      "DANGOTE GROUP required a visually compelling annual report that effectively communicated their achievements and vision.",
    solution:
      "Elegance Inspired Limited designed and printed a premium annual report with infographics, custom photography, and elegant layouts that aligned with their corporate identity.",
    outcome:
      "The report received acclaim from stakeholders and effectively communicated the company's financial performance and strategic initiatives.",
    image: "/placeholder.svg?height=600&width=800",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    tags: ["Annual Report", "Print Design", "Corporate Communication"],
    description:
      "Premium annual report design for Dangote Group featuring infographics, custom photography, and elegant layouts aligned with their corporate identity.",
  },
  */
];

// Utility functions
export function getPortfolioItem(id: string): PortfolioItem | undefined {
  return portfolioItems.find((item) => item.id === id);
}

export function getPortfolioItemsByCategory(category: string): PortfolioItem[] {
  return portfolioItems.filter((item) => item.category === category);
}

export function getAllPortfolioCategories(): string[] {
  const categories = new Set(
    portfolioItems.map((item) => item.category).filter(Boolean) as string[]
  );
  return Array.from(categories);
}

export function getRelatedPortfolioItems(
  id: string,
  limit = 3
): PortfolioItem[] {
  const currentItem = getPortfolioItem(id);
  if (!currentItem || !currentItem.category) return [];

  return portfolioItems
    .filter((item) => item.id !== id && item.category === currentItem.category)
    .slice(0, limit);
}
