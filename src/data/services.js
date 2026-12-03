// Single source of truth for the service set: used by Home, Services, ServiceDetail, Header and Footer.
// `tone` maps to a palette family (tangerine, teal, moss, lime, ochre); `illo` maps to a hand-built SVG scene.
// All wording comes from the original site's Home / Services / Service-detail pages.

const U = (id, w = 400, h = 300) => `https://images.unsplash.com/${id}?w=${w}&h=${h}&fit=crop`
const UQ = (id, w = 1200) => `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`

export const SERVICES = [
  {
    slug: 'search-arbitrage',
    title: 'Search Arbitrage',
    short: 'Acquire undervalued clicks and route them to high-RPM demand for profit.',
    features: ['High-intent click acquisition', 'Premium demand partners', 'Compliance & scrub protection', 'Price-map routing'],
    image: U('photo-1607703703674-df96af81dffa'),
    tone: 'tangerine',
    illo: 'search',
    quote: '/searcharbitragesquote',
    quoteLabel: 'Get Started',
    phoneTab: 'earnings',
    icon: 'Search',
  },
  {
    slug: 'social-media-marketing',
    title: 'Social Media Marketing',
    short: 'Platform-native ads and content that entertain, educate and convert.',
    features: ['Facebook/Instagram ads', 'TikTok & Snapchat creatives', 'LinkedIn B2B lead gen', 'Influencer & UGC'],
    image: U('photo-1611162617213-7d7a39e9b1d7'),
    tone: 'teal',
    illo: 'social',
    quote: '/socialmediamarketingquote',
    quoteLabel: 'Get Started',
    phoneTab: 'installs',
    icon: 'Share2',
  },
  {
    slug: 'conversion-optimization',
    title: 'Conversion Optimization',
    short: 'Data-driven CRO strategies that maximize your conversion rates',
    features: ['A/B Testing', 'UX Analysis', 'Funnel Optimization', 'Landing Pages'],
    image: U('photo-1432888498266-38ffec3eaf0a'),
    tone: 'ochre',
    illo: 'cro',
    quote: '/contact',
    quoteLabel: 'Get Started',
    phoneTab: 'installs',
    icon: 'Target',
  },
  {
    slug: 'monetisation',
    title: 'Monetisation Solutions',
    short: 'Grow ARPU with ads, affiliates and subscriptions - without hurting UX.',
    features: ['Ad stack & mediation', 'Affiliate programs', 'Subscriptions & paywalls', 'Yield analytics'],
    image: U('photo-1526304640581-d334cdbbf45e'),
    tone: 'lime',
    illo: 'money',
    quote: '/monetisationquote',
    quoteLabel: 'Get Monetisation',
    phoneTab: 'ads',
    icon: 'DollarSign',
  },
  {
    slug: 'digitalmarketing',
    title: 'Digital Marketing',
    short: 'Full-funnel growth: Google Ads, App Installs, Lead Gen, Affiliate, E-commerce.',
    features: ['Google Ads/PMax', 'App Install campaigns', 'Lead gen funnels', 'Affiliate & E-com growth'],
    image: U('photo-1557838923-2985c318be48'),
    tone: 'moss',
    illo: 'digital',
    quote: '/quote',
    quoteLabel: 'Get Plan',
    phoneTab: 'installs',
    icon: 'BarChart3',
  },
  {
    slug: 'growth-marketing',
    title: 'Growth Marketing',
    short: 'End-to-end growth strategies that scale your business sustainably',
    features: ['Growth Hacking', 'Retention Strategies', 'Viral Marketing', 'Scaling Systems'],
    image: U('photo-1518186285589-2f7649de83e0'),
    tone: 'tangerine',
    illo: 'growth',
    quote: '/contact',
    quoteLabel: 'Get Started',
    phoneTab: 'earnings',
    icon: 'Rocket',
  },
]

// Cards shown on the Services page (title, features and price text as on the original page).
export const SERVICE_CARDS = [
  {
    slug: 'search-arbitrage',
    title: 'Search Arbitrage',
    description: 'Profit-focused arbitrage strategies that buy traffic at scale and monetize through top-tier demand partners.',
    features: [
      'High-intent keyword acquisition',
      'Auto-rotation of landers and funnels',
      'Quality scoring, throttling and scrub protection',
      'Real-time bid & budget automation',
      'Supply-demand price mapping',
      'LTV-driven optimizations',
    ],
    price: 'Custom rev-share / fixed + performance',
    image: U('photo-1590283603385-17ffb3a7f29f'),
  },
  {
    slug: 'social-media-marketing',
    title: 'Social Media Marketing',
    description: 'Engaging social campaigns that build communities and drive sales',
    features: ['Paid Social Campaigns', 'Content Creation & Strategy', 'Community Management', 'Influencer Partnerships', 'Social Commerce', 'Analytics & Reporting'],
    price: 'Starting from $3,000/month',
    image: U('photo-1611224923853-80b023f02d71'),
  },
  {
    slug: 'conversion-optimization',
    title: 'Conversion Optimization',
    description: 'Data-driven CRO strategies that maximize your conversion rates',
    features: ['A/B Testing & Experiments', 'UX Analysis & Optimization', 'Landing Page Optimization', 'Funnel Analysis', 'User Behavior Tracking', 'ROI Improvement'],
    price: 'Starting from $2,000/month',
    image: U('photo-1460925895917-afdab827c52f'),
  },
  {
    slug: 'monetisation',
    title: 'Revenue Monetization',
    description: 'Strategic monetization solutions to maximize your revenue streams',
    features: ['Affiliate Program Management', 'Ad Revenue Optimization', 'Subscription Model Setup', 'E-commerce Optimization', 'Revenue Analytics', 'Monetization Strategy'],
    price: 'Starting from $2,500/month',
    image: U('photo-1554224155-6726b3ff858f'),
  },
  {
    slug: 'digitalmarketing',
    title: 'Analytics & Tracking',
    description: 'Comprehensive analytics setup for data-driven decision making',
    features: ['GA4 Implementation & Setup', 'Custom Tracking & Events', 'Reporting Dashboards', 'ROI Analysis & Attribution', 'Data Visualization', 'Performance Monitoring'],
    price: 'Starting from $1,500/month',
    image: U('photo-1551288049-bebda4e38f71'),
  },
  {
    slug: 'growth-marketing',
    title: 'Growth Marketing',
    description: 'End-to-end growth strategies that scale your business sustainably',
    features: ['Growth Hacking Strategies', 'Retention & Loyalty Programs', 'Viral Marketing Campaigns', 'Scaling Systems', 'Market Expansion', 'Performance Optimization'],
    price: 'Starting from $4,000/month',
    image: U('photo-1559136555-9303baea8ebd'),
  },
]

// Footer "Our Services" list, as written on the original footer.
export const FOOTER_SERVICES = [
  'Digital Marketing Strategy',
  'SEO & Content Marketing',
  'Paid Ads (Google/Facebook)',
  'Conversion Rate Optimization',
  'Affiliate Monetisation',
  'Analytics & Tracking',
]

// Header / mega-menu entries (same four links and labels as the original header).
export const NAV_SERVICES = [
  { slug: 'search-arbitrage', label: 'Search Arbitrage' },
  { slug: 'social-media-marketing', label: 'Social Media Marketing' },
  { slug: 'monetisation', label: 'Monetisation Solutions' },
  { slug: 'digitalmarketing', label: 'Digital Marketing' },
]

// Detail-page content. `blocks` render in order; copy is from the original service pages.
export const DETAILS = {
  'search-arbitrage': {
    kicker: 'Search Arbitrage',
    title: 'Search Arbitrage',
    sub: 'Acquire undervalued clicks and convert them with premium demand partners.',
    intro: [
      'We buy undervalued clicks from multiple sources and monetize them through premium demand partners.',
      'Our system auto-routes traffic to Afd, Rsoc, Afs, Yahoo and Bing based on yield, compliance and user intent.',
      'Everything is measured server-side with real-time throttling, scrub protection and price-mapping.',
    ],
    image: { src: UQ('photo-1501504905252-473c47e087f8'), alt: 'Search arbitrage analytics' },
    cta: { label: 'Get Started', to: '/searcharbitragesquote' },
    blocks: [
      {
        type: 'cards',
        heading: 'Arbitrage Partners',
        sub: 'Afd, Rsoc, Afs, Yahoo & Bing - the core partners we integrate with and optimize across.',
        cards: [
          {
            title: 'Afd (Google AdSense for Domains)',
            desc: "Transform parked domains into high-converting revenue streams with Google's premium demand ecosystem and AI-powered optimization.",
            icon: 'Search',
            bullets: [
              'AI-driven feed integration with real-time quality scoring and RPM optimization.',
              'Advanced page-level A/B testing for maximum revenue per visitor.',
              'Enterprise-grade throttling, fraud protection, and compliance monitoring.',
              '2025-ready: Machine learning algorithms for predictive yield optimization.',
              'Global scale: Multi-region deployment with localized ad experiences.',
            ],
          },
          {
            title: 'Rsoc',
            desc: 'Revolutionary search arbitrage platform connecting premium publishers with high-intent buyers through advanced programmatic infrastructure.',
            icon: 'Megaphone',
            bullets: [
              'Next-gen multi-feed demand orchestration with real-time bid optimization.',
              'AI-powered compliance filtering and brand safety protection.',
              'Dynamic bid shading and floor optimization for maximum yield.',
              '2025 innovation: Predictive analytics for traffic quality scoring.',
              'Enterprise integration: Seamless API connectivity and custom reporting.',
            ],
          },
          {
            title: 'Afs (AdSense for Search)',
            desc: "Monetize internal search traffic with Google's cutting-edge search monetization technology and privacy-first approach.",
            icon: 'FileText',
            bullets: [
              'Advanced custom search UX with personalized ad placements and user experience optimization.',
              'AI-driven query-level blocking and brand safety with real-time content analysis.',
              'Server-side metrics, callbacks, and comprehensive analytics dashboard.',
              '2025 features: Privacy-compliant tracking and cookieless attribution.',
              'Global reach: Multi-language support with localized search experiences.',
            ],
          },
          {
            title: 'Yahoo Search Partners',
            desc: "Leverage Yahoo's premium search ecosystem with advanced monetization tools and global reach capabilities.",
            icon: 'Mail',
            bullets: [
              'Direct Yahoo feed integration with real-time performance optimization.',
              'Advanced marketplace routing with intelligent traffic distribution.',
              'Enterprise-grade fallback rules and sub-100ms latency control.',
              "2025 advantage: Yahoo's privacy-focused advertising platform.",
              'Global monetization: Multi-region support with localized ad experiences.',
            ],
          },
          {
            title: 'Microsoft Bing Ads',
            desc: "Maximize revenue through Microsoft's sophisticated search advertising platform with AI-powered optimization.",
            icon: 'Mail',
            bullets: [
              'Direct Microsoft feed integration with advanced bid management.',
              'AI-driven marketplace performance routing and yield optimization.',
              'Enterprise fallback rules with intelligent traffic allocation.',
              "2025 innovation: Microsoft's privacy-first advertising solutions.",
              'Global scale: Worldwide reach with localized targeting and optimization.',
            ],
          },
        ],
      },
      {
        type: 'imgCards',
        heading: 'Arbitrage Partners',
        sub: 'We integrate with premium search demand and optimize in real time for RPM and compliance.',
        items: [
          { title: 'Afd (AdSense for Domains)', img: UQ('photo-1523966211575-eb4a01e7dd51', 800), bullets: ['Quality scoring', 'RPM experiments', 'Scrub protection'] },
          { title: 'Rsoc', img: UQ('photo-1556761175-5973dc0f32e7', 800), bullets: ['Multi-feed orchestration', 'Compliance filtering', 'Bid shading'] },
          { title: 'Afs (AdSense for Search)', img: UQ('photo-1519389950473-47ba0277781c', 800), bullets: ['Custom search UI', 'Brand safety', 'Server-side metrics'] },
          { title: 'Yahoo + Bing', img: UQ('photo-1551288049-bebda4e38f71', 800), bullets: ['Direct feed testing', 'Marketplace routing', 'Latency control'] },
        ],
      },
      {
        type: 'engine',
        items: [
          { title: 'Acquire', text: 'Buy undervalued clicks from multiple sources with smart budgets and rules.', img: UQ('photo-1517430816045-df4b7de11d1d', 1000) },
          { title: 'Route', text: 'Match queries to the best-paying partner in real time using our price map.', img: UQ('photo-1518770660439-4636190af475', 1000) },
          { title: 'Monetize', text: 'Serve compliant results and high-RPM formats; measure, learn, and iterate.', img: UQ('photo-1520975916090-3105956dac38', 1000) },
        ],
      },
    ],
  },

  'social-media-marketing': {
    kicker: 'Social Media Marketing',
    title: 'Own Every Social Channel',
    sub: 'We build platform-native campaigns and creatives that entertain, educate and convert across Facebook, TikTok, Snapchat, LinkedIn and Twitter (X).',
    blocks: [
      {
        type: 'imgCards',
        heading: 'Channel Playbooks',
        sub: 'High-impact creative formats, audience strategies and optimization frameworks for each platform.',
        fallback: UQ('photo-1495020689067-958852a7765e'),
        wide: true,
        items: [
          {
            title: 'Facebook',
            img: UQ('photo-1516259762381-22954d7d3ad2'),
            bullets: ['Meta Advantage+ campaigns with AI-powered optimization', 'Facebook Shops + Instagram Checkout integration', 'Creator monetization through Reels Play bonus program', 'Live shopping events with instant checkout', 'Branded content partnerships and sponsored posts', 'Advanced audience targeting with custom and lookalike audiences', 'CAPI integration for enhanced conversion tracking', 'Facebook Gaming monetization for content creators'],
          },
          {
            title: 'TikTok',
            img: UQ('photo-1600880292089-90e24be3bba1'),
            bullets: ['TikTok Shop integration with live commerce features', 'Creator Fund and TikTok Creator Rewards program', 'Branded hashtag challenges with viral potential', 'Spark Ads on trending UGC content', 'TikTok for Business advertising suite', 'Influencer partnerships and creator collaborations', 'TikTok LIVE gifts and virtual coins monetization', 'Product showcase videos with direct purchase links'],
          },
          {
            title: 'Snapchat',
            img: UQ('photo-1545239351-1141bd82e8a6'),
            bullets: ['AR Lens sponsorships and branded filters', 'Snapchat Spotlight creator fund rewards', 'Snap Ads with full-screen immersive experiences', 'Snapchat Discover publisher partnerships', 'Snapchat Public Profiles for business monetization', 'Snapchat Shopping with AR try-on features', 'Snapchat Games advertising integration', 'Snap Map location-based advertising'],
          },
          {
            title: 'LinkedIn',
            img: UQ('photo-1551836022-d5d88e9218df'),
            bullets: ['LinkedIn Premium subscriptions and newsletter monetization', 'LinkedIn Learning course creation and sales', 'B2B lead generation with high-value prospects', 'LinkedIn Events monetization and ticket sales', 'LinkedIn Live streaming with sponsor integration', 'LinkedIn Sales Navigator for enterprise clients', 'LinkedIn Creator Accelerator Program', 'LinkedIn Marketing Solutions for B2B growth'],
          },
          {
            title: 'Twitter (X)',
            img: UQ('photo-1545235617-9465d2a55698'),
            bullets: ['Twitter Blue subscription revenue sharing', 'Twitter Spaces monetization with ticketed events', 'Twitter Creator Fund and Super Follows', 'Promoted Tweets and Twitter Ads campaigns', 'Twitter Shopping with product catalogs', 'Twitter API monetization for developers', 'Twitter Moments sponsorship opportunities', 'Twitter Live streaming with monetization features'],
          },
        ],
      },
      {
        type: 'info',
        heading: 'What You Get',
        sub: 'Everything you need for profitable social growth.',
        items: [
          { t: 'Creative System', d: 'Hooks, concepts and storyboards turned into platform-native variations each week.' },
          { t: 'Audience Playbooks', d: 'Warm & cold audiences, look-alikes and exclusions with budget guardrails.' },
          { t: 'Measurement', d: 'CAPI/Pixel, UTMs and channel dashboards with weekly learnings.' },
          { t: 'Optimization', d: 'Creative rotation, bidding and placement testing to hit CPA/KPI goals.' },
        ],
      },
    ],
    closing: {
      heading: "Let's Launch Your Best Social Yet",
      text: 'Get a channel-wise plan with creatives, targeting, budgets and KPI projections.',
      label: 'Get Started',
      to: '/socialmediamarketingquote',
    },
  },

  digitalmarketing: {
    kicker: 'Digital Marketing',
    title: 'Scale What Works',
    sub: 'Google Ads, App Installs, Lead Gen, Affiliate and E-commerce - executed with measurement and speed.',
    blocks: [
      {
        type: 'cards',
        heading: 'Google Ads',
        cards: [
          { title: 'Search & Performance Max', desc: 'Capture high-intent demand across keywords and inventory.', icon: 'Search', bullets: ['Granular SKAG/intent clusters', 'Ad rank and QS improvements', 'PMax with feed & creative'] },
          { title: 'Tracking & Bidding', desc: 'Measure correctly; bid for business goals.', icon: 'BarChart3', bullets: ['CAPI/GA4 + conversions', 'TROAS/TCPA frameworks', 'Attribution sanity checks'] },
          { title: 'Creatives & Extensions', desc: 'Compelling copy and assets that win auctions.', icon: 'Megaphone', bullets: ['Responsive search ads', 'Sitelinks/callouts/price', 'Ad customizers'] },
        ],
      },
      {
        type: 'cards',
        heading: 'App Install Campaigns',
        cards: [
          { title: 'UAC & ASA', desc: 'Scale installs with downstream event optimization.', icon: 'Rocket', bullets: ['Event mapping for ROAS', 'Creative iteration weekly', 'Store listings A/B tests'] },
          { title: 'Measurement', desc: 'Privacy-safe installs and cohorts.', icon: 'Shield', bullets: ['SKAN v4+ schema', 'MMP integrations', 'Cohort LTV tracking'] },
          { title: 'Retention & Monetization', desc: 'Turn installs into revenue.', icon: 'Wallet', bullets: ['Onboarding funnels', 'Push/CRM playbooks', 'Ads/IAP mix guidance'] },
        ],
      },
      {
        type: 'cards',
        heading: 'Lead Generation',
        cards: [
          { title: 'Funnels & Offers', desc: 'High-intent landers with clear value props.', icon: 'FileText', bullets: ['Form simplification', 'Trust & proof blocks', 'Speed & mobile first'] },
          { title: 'Audiences & Nurture', desc: 'Warm + cold mixes with automation.', icon: 'Users', bullets: ['Look-alikes & exclusions', 'Email/SMS sequences', 'CRM + webhook piping'] },
          { title: 'Compliance & QA', desc: 'Verified leads only.', icon: 'Shield', bullets: ['Validation & dedupe', 'Geo/time routing', 'Spam prevention'] },
        ],
      },
      {
        type: 'cards',
        heading: 'Affiliate Marketing',
        cards: [
          { title: 'Program Setup', desc: 'Attract, approve and activate partners.', icon: 'Link2', bullets: ['Offer structure & payouts', 'Tracking links & pixels', 'Comms & enablement'] },
          { title: 'Recruit & Manage', desc: 'Grow top-performing partners.', icon: 'Megaphone', bullets: ['Creator/influencer sourcing', 'Promo calendars', 'Fraud & compliance rules'] },
          { title: 'Reporting', desc: 'Transparent performance.', icon: 'BarChart3', bullets: ['Partner leaderboards', 'SKU/offer ROAS', 'Weekly insights'] },
        ],
      },
      {
        type: 'cards',
        heading: 'E-Commerce Growth',
        cards: [
          { title: 'Feed & Catalogs', desc: 'Perfect product data across channels.', icon: 'FileText', bullets: ['Titles/attributes optimization', 'Merchant Center hygiene', 'Back-in-stock flows'] },
          { title: 'Conversion & AOV', desc: 'Raise CR and order value.', icon: 'TrendingUp', bullets: ['Upsells/cross-sells', 'Reviews & UGC', 'Checkout speedups'] },
          { title: 'Retention', desc: 'Repeat revenue engine.', icon: 'Users', bullets: ['Email/SMS segmentation', 'Loyalty & subscriptions', 'Win-back automations'] },
        ],
      },
    ],
    closing: {
      heading: 'Get Your Digital Marketing Plan',
      text: 'Channel mix, budgets and KPI projections for Google Ads, App, Lead Gen, Affiliate and E-commerce.',
      label: 'Get Plan',
      to: '/quote',
    },
  },

  monetisation: {
    kicker: 'Revenue Optimization',
    title: 'Monetisation Solutions',
    sub: 'Turn traffic into predictable revenue.',
    image: { src: UQ('photo-1556157381-9713bf2721fa'), alt: 'Monetisation dashboard', fallback: UQ('photo-1558522195-e1201b090344') },
    blocks: [
      {
        type: 'overview',
        cards: [
          { title: 'App Monetization', desc: 'Increase ARPDAU with better placements, mediation and brand-safe demand.', icon: 'Rocket' },
          { title: 'Web Monetization', desc: 'Optimize layout, formats and partners to lift eCPM and revenue.', icon: 'TrendingUp' },
          { title: 'Game Monetization', desc: 'Balance ads and IAP for LTV growth across casual and mid-core.', icon: 'BarChart3' },
        ],
      },
      {
        type: 'bulletCards',
        heading: 'App Monetization',
        sub: 'Turn your mobile app into a revenue engine with smarter ad strategy, mediation and premium demand.',
        items: [
          { title: 'Mediation & Waterfall', bullets: ['Set up AdMob, MAX, IronSource', 'Floor price testing by geo', 'Hybrid bidding + waterfall'] },
          { title: 'Ad Placements', bullets: ['Rewarded ads for key actions', 'Interstitial pacing controls', 'Native and banner balance'] },
          { title: 'Demand Partners', bullets: ['Direct deals and PMPs', 'Brand-safe SDK networks', 'Video + Playables mix'] },
          { title: 'Measurement', bullets: ['Revenue per user/segment', 'Consent + privacy compliance', 'Server-to-server postbacks'] },
          { title: 'LTV Optimization', bullets: ['Cohort analysis & pacing', 'A/B tests for formats', 'Churn-aware ad frequency'] },
          { title: 'Store Growth', bullets: ['ASA & UAC support', 'Creative testing for store', 'SKAN v4+ mapping'] },
        ],
      },
      {
        type: 'bulletCards',
        heading: 'Web Monetization',
        sub: 'Unlock new revenue with better layouts, header bidding and affiliate flows for your site.',
        items: [
          { title: 'Header Bidding', bullets: ['Prebid set-up & analytics', 'Price floors by device/geo', 'Server-side bidding tests'] },
          { title: 'Ad Layouts', bullets: ['CLS-safe placements', 'Sticky units & adhesion', 'Video outstream opportunities'] },
          { title: 'Demand & PMP', bullets: ['SSP mix & direct deals', 'Contextual + semantic targeting', 'Brand safety + IVT control'] },
          { title: 'Affiliate & Commerce', bullets: ['Topical hubs & comparators', 'Link tracking and ROAS', 'Hybrid ad + affiliate model'] },
          { title: 'Performance', bullets: ['Core Web Vitals protection', 'Lazy loading & defer', 'CDN + image optimization'] },
          { title: 'Analytics', bullets: ['Revenue by page/template', 'RPM heatmaps', 'A/B testing toolkit'] },
        ],
      },
      {
        type: 'bulletCards',
        heading: 'Game Monetization',
        sub: 'Grow LTV with the right balance of ads and in-app purchases across genres.',
        items: [
          { title: 'Ad Mix', bullets: ['Rewarded videos around high-value events', 'Playable + video for UA and monetization', 'Interstitial pacing without churn'] },
          { title: 'Economy & IAP', bullets: ['Bundles and limited-time offers', 'Price testing by cohort', 'Reward loops that retain'] },
          { title: 'A/B & LiveOps', bullets: ['Event-based promos', 'Remote config for tests', 'Weekly content cadence'] },
          { title: 'Mediation & SDKs', bullets: ['MAX/AdMob/ironSource setup', 'Network prioritization', 'Crash-safe updates'] },
          { title: 'Measurement', bullets: ['Revenue by cohort & geo', 'Ad-engagement vs churn', 'Consent + privacy compliance'] },
          { title: 'Brand Deals', bullets: ['In-game sponsorships', 'Playable brand integrations', 'Creator campaigns for launches'] },
        ],
      },
    ],
    closing: {
      heading: 'Build Your Monetization Plan',
      text: 'Get an App/Web/Game strategy with projected RPM, ARPDAU and LTV improvements.',
      label: 'Get Monetisation',
      to: '/monetisationquote',
    },
  },
}

export const getService = (slug) => SERVICES.find((s) => s.slug === slug)

// Colour classes per tone, spelled out in full so Tailwind can see them.
export const TONES = {
  tangerine: { soft: 'bg-tangerine-soft', solid: 'bg-tangerine', text: 'text-tangerine-deep', mid: 'bg-tangerine-mid', border: 'border-tangerine' },
  teal: { soft: 'bg-teal-soft', solid: 'bg-teal', text: 'text-teal-deep', mid: 'bg-teal-mid', border: 'border-teal' },
  moss: { soft: 'bg-moss-soft', solid: 'bg-moss', text: 'text-moss-deep', mid: 'bg-moss-mid', border: 'border-moss' },
  lime: { soft: 'bg-lime-soft', solid: 'bg-lime', text: 'text-lime-deep', mid: 'bg-lime-mid', border: 'border-lime' },
  ochre: { soft: 'bg-ochre-soft', solid: 'bg-ochre', text: 'text-ochre-deep', mid: 'bg-ochre-mid', border: 'border-ochre' },
}

export const CONTACT = {
  email: 'info@appvorix.com',
  address: ['531A Upper Cross Street', '#04-95 Hong Lim Complex', 'Singapore-051531'],
  hours: ['Monday - Friday: 9:00 AM - 6:00 PM', 'Saturday: 10:00 AM - 4:00 PM', 'Sunday: Closed'],
}
