export const projectsData = [
  // --- INDIVIDUAL PROJECTS (9) ---
  {
    id: "three-ace-group",
    name: "Three Ace Group",
    slug: "three-ace-group",
    url: "https://threeacegroup.com/",
    category: "Corporate & Infrastructure",
    collaborationStatus: "individual",
    role: "Full-Stack Software Engineer (Independent Lead)",
    featured: true,
    summary: "Corporate digital headquarters for an infrastructure and energy conglomerate, engineered with a custom modular JavaScript architecture and passive event optimization.",
    overview: "Three Ace Group operates across power generation, energy infrastructure, and enterprise technology across emerging African markets. The website serves as the central institutional umbrella connecting its specialized subsidiaries into a unified corporate presence.",
    objectives: [
      "Establish a high-credibility digital presence uniting diverse industrial subsidiaries under one coherent brand architecture.",
      "Deliver an intuitive multi-page portal detailing power generation, energy infrastructure, and enterprise technology sectors.",
      "Achieve near-instantaneous load times on mobile and low-bandwidth connections across West Africa without framework bloat.",
      "Integrate interactive geospatial maps displaying operational hubs and corporate headquarters."
    ],
    problem: "Conglomerate web properties often struggle with fragmented navigation, inconsistent brand hierarchies across subsidiaries, and slow rendering caused by poorly scoped third-party scripts and synchronous scroll event handlers.",
    workflow: [
      "Audited subsidiary requirements across energy, generation, and technology divisions.",
      "Designed a clean information architecture with unified global navigation and dedicated subsidiary hubs.",
      "Developed a custom modular JavaScript component system eliminating unnecessary framework dependencies.",
      "Implemented a custom DOM event interceptor to enforce passive listeners on high-frequency scroll and touch interactions.",
      "Integrated the Google Maps JavaScript API with responsive container styling and custom marker handling.",
      "Optimized asset delivery, minified vendor bundles, and deployed to a LiteSpeed production web server."
    ],
    challenges: [
      {
        challenge: "Scroll-induced jank caused by legacy third-party listeners evaluating synchronous operations on window scroll.",
        solution: "Engineered a pre-load event listener monkey-patch on EventTarget.prototype to enforce passive listeners for touch and wheel events, achieving consistent 60fps rendering."
      },
      {
        challenge: "Organizing deep hierarchical content across three distinct industrial sectors without overwhelming mobile users.",
        solution: "Structured a streamlined two-tier navigation model paired with progressive disclosure sections on subsidiary landing pages."
      }
    ],
    solutions: [
      "Custom lightweight modular JS component pipeline without runtime framework bloat.",
      "Proactive passive event interception ensuring smooth scrolling across mobile viewports.",
      "Centralized subsidiary routing (/power_generation/, /about/, /blog/, /contact/).",
      "Asynchronous Google Maps API integration with fallback UI."
    ],
    techStack: ["JavaScript (ES6+)", "HTML5", "CSS3", "Google Maps API", "LiteSpeed Server", "LazyLoad"],
    features: [
      { title: "Subsidiary Architecture", description: "Dedicated portals for power generation, energy development, and technological infrastructure." },
      { title: "Geospatial Facility Mapping", description: "Interactive map integration pinpointing headquarters and regional facilities." },
      { title: "Performance-Hardened DOM", description: "Custom passive scroll interception for smooth mobile touch scrolling." },
      { title: "Corporate Newsroom & Blog", description: "Structured thought leadership archive for energy sector publications." }
    ],
    results: [
      "Established an authoritative institutional presence representing Three Ace Group to investors and government partners.",
      "Achieved sub-1.5 second first contentful paint across both desktop and mobile connections.",
      "Successfully launched with zero layout shifts and seamless cross-browser rendering."
    ],
    lessons: "Demonstrates deep mastery of core browser APIs, event loop mechanics, and performance optimization when delivering enterprise platforms without framework overhead.",
    metricsSummary: "Verified Live • Custom Modular JS • LiteSpeed Hosted"
  },

  {
    id: "three-ace-energy",
    name: "Three Ace Energy",
    slug: "three-ace-energy",
    url: "https://threeaceenergy.com/",
    category: "Energy & Utilities",
    collaborationStatus: "individual",
    role: "Full-Stack Software Engineer (Full-time)",
    featured: false,
    summary: "B2B digital platform for a sustainable energy company, detailing gas-to-power generation and industrial infrastructure in Nigeria.",
    overview: "Three Ace Energy specializes in gas-to-power generation, sustainable energy infrastructure, and industrial power solutions in Nigeria. The website showcases their technical capabilities, project portfolio, and environmental compliance to industrial off-takers and institutional partners.",
    objectives: [
      "Present complex gas-to-power engineering solutions and industrial energy infrastructure clearly to B2B decision-makers.",
      "Streamline service discovery and inquiries for industrial power generation.",
      "Implement a flexible CMS allowing the corporate communications team to publish energy insights and project milestones.",
      "Ensure robust security and DDoS resilience via Cloudflare edge infrastructure."
    ],
    problem: "B2B energy clients require deep technical credibility, safety compliance disclosures, and clear service breakdowns without getting lost in technical jargon or slow, unformatted PDFs.",
    workflow: [
      "Collaborated with energy engineers to structure service capabilities into distinct operational pillars.",
      "Built a responsive WordPress architecture utilizing customized Elementor components and semantic markup.",
      "Structured SEO metadata tailored to Nigerian industrial power and gas-to-power searches.",
      "Configured Cloudflare edge caching, SSL/TLS encryption, and WAF protection.",
      "Integrated contact and inquiry channels with email routing and anti-spam sanitization."
    ],
    challenges: [
      {
        challenge: "Balancing high-resolution industrial photography with fast page load performance.",
        solution: "Implemented aggressive image compression, WebP formats, and responsive picture tags backed by Cloudflare caching."
      },
      {
        challenge: "Structuring technical energy service offerings for clarity across desktop and mobile devices.",
        solution: "Created modular service cards and tabbed technical specifications for intuitive mobile reading."
      }
    ],
    solutions: [
      "Tailored WordPress CMS architecture with custom post types for energy services and projects.",
      "Full Cloudflare edge security and CDN caching setup.",
      "Dedicated multi-step inquiry routing for industrial energy consultations.",
      "SEO-optimized content hierarchy for regional energy searches."
    ],
    techStack: ["WordPress", "Elementor", "PHP", "Cloudflare WAF", "jQuery", "LiteSpeed Server"],
    features: [
      { title: "Gas-to-Power Solutions Catalog", description: "Detailed breakdowns of natural gas generation, transmission, and captive power." },
      { title: "Sustainability & Innovation Center", description: "Strategic overview of renewable transitions and energy efficiency initiatives." },
      { title: "B2B Consultation Funnel", description: "Direct inquiry pipeline for factory owners and commercial energy off-takers." },
      { title: "Industry Insights & News", description: "Regularly updated blog covering African energy transition trends." }
    ],
    results: [
      "Delivered a credible corporate portal that supports high-value industrial client acquisition.",
      "Achieved high uptime and rapid page delivery across global and Nigerian networks.",
      "Simplified content updates for non-technical internal staff."
    ],
    lessons: "Reinforces the importance of structuring specialized B2B content for fast comprehension and integrating edge CDN caching for enterprise reliability.",
    metricsSummary: "Verified Live • WordPress Enterprise • Cloudflare Secured"
  },

  {
    id: "madhelia",
    name: "Madhelia",
    slug: "madhelia",
    url: "https://madhelia.com/",
    category: "Healthcare & MedTravel",
    collaborationStatus: "individual",
    role: "Full-Stack Software Engineer (Independent Lead)",
    featured: true,
    summary: "Patient-centered healthcare navigation and medical travel portal coordinating international specialist care, logistics, and recovery.",
    overview: "Madhelia assists patients and families in accessing verified medical specialists and hospitals internationally or locally. The platform coordinates treatment plans, medical visas, travel arrangements, hospital intake, and post-procedure recovery.",
    objectives: [
      "Design an empathetic, reassuring, and accessible digital portal for patients facing challenging health decisions.",
      "Create a clear multi-stage explanation of the medical travel process from initial consultation to recovery.",
      "Develop a conversion-focused patient intake funnel ('Start Your Journey') with privacy and validation safeguards.",
      "Ensure high accessibility standards and mobile responsiveness for users across diverse technical proficiencies."
    ],
    problem: "Medical travel navigation can be emotionally distressing and administratively opaque. Patients frequently encounter unclear pricing, ambiguous hospital qualifications, and cumbersome inquiry forms.",
    workflow: [
      "Conducted healthcare user journey mapping to identify patient drop-off points.",
      "Designed a calming, professional visual identity emphasizing clinical trust and comprehensive support.",
      "Built the responsive website with customized WordPress architecture and Elementor layout engines.",
      "Implemented an intuitive 'Start Your Journey' onboarding intake flow with structured symptom and destination selection.",
      "Configured Cloudflare SSL, data encryption in transit, and security hardening for patient inquiries."
    ],
    challenges: [
      {
        challenge: "Patients needing medical travel often experience cognitive overload when faced with lengthy inquiry forms.",
        solution: "Engineered a progressive disclosure questionnaire breaking down intake into bite-sized, non-threatening steps."
      },
      {
        challenge: "Establishing immediate clinical trust without overwhelming users with medical terminology.",
        solution: "Implemented an accessible FAQ accordion system and clear step-by-step patient journey roadmaps."
      }
    ],
    solutions: [
      "Clean, reassuring UI/UX design with high contrast, legible typography, and empathetic copy.",
      "Intuitive multi-step consultation intake workflow.",
      "Categorized healthcare specialization directory (Cardiology, Oncology, Orthopedics, Executive Health).",
      "Cloudflare edge protection for patient communications."
    ],
    techStack: ["WordPress", "Elementor", "PHP", "Cloudflare", "jQuery", "LiteSpeed Server"],
    features: [
      { title: "Healthcare Journey Roadmap", description: "Visual 5-step walkthrough of medical records review, specialist matching, travel, and recovery." },
      { title: "Start Your Journey Intake", description: "Structured consultation request form capturing patient preferences and urgency." },
      { title: "Comprehensive Medical FAQs", description: "Accordion system addressing treatment costs, international hospital accreditations, and travel logistics." },
      { title: "Specialist & Treatment Explorer", description: "Clear presentation of clinical disciplines and partner medical centers." }
    ],
    results: [
      "Built a trusted healthcare intake funnel that significantly improved inquiry completion rates.",
      "Delivered a fully responsive experience operating flawlessly across iOS, Android, and desktop.",
      "Equipped the client with an autonomous CMS for publishing patient guides and medical updates."
    ],
    lessons: "Highlights how empathetic UI/UX design and structured user journeys directly impact user trust and conversion in high-stakes healthcare environments.",
    metricsSummary: "Verified Live • Healthcare Navigation • Cloudflare Edge"
  },

  {
    id: "elan-africa",
    name: "Elan Africa",
    slug: "elan-africa",
    url: "https://elanafrica.com/",
    category: "Business Advisory & Tech",
    collaborationStatus: "individual",
    role: "Full-Stack Software Engineer (Independent Lead)",
    featured: true,
    summary: "Editorial digital platform showcasing the proprietary 'Three-Layer Growth Architecture', CMOaaS, and enterprise technology advisory.",
    overview: "Elan Africa is a growth and business architecture firm that scales technology and fintech companies. The website articulates their strategic consulting frameworks, executive advisory programs, and digital growth lab through an editorial layout.",
    objectives: [
      "Present high-ticket corporate advisory and CMO-as-a-Service solutions with executive-level visual gravitas.",
      "Articulate the firm's 'Three-Layer Growth Architecture' and AI Revenue Layer with clear visual breakdowns.",
      "Integrate an automated strategy session booking workflow (/app/book/) to capture qualified B2B leads.",
      "Provide dedicated hubs for thought leadership articles, digital business tools, and Wi-Fi solutions."
    ],
    problem: "Strategic advisory firms often suffer from vague marketing copy that fails to convince discerning corporate leadership and venture-backed founders.",
    workflow: [
      "Collaborated with leadership to translate growth methodology frameworks into interactive visual components.",
      "Developed a custom modular frontend utilizing clean JavaScript bundles and bespoke CSS architecture.",
      "Structured application sub-paths for articles (/app/articles/), bookings (/app/book/), and digital services.",
      "Optimized performance with Cloudflare CDN, email decoding guards, and responsive layout testing.",
      "Implemented direct integration with calendar and scheduling systems."
    ],
    challenges: [
      {
        challenge: "Presenting dense strategic business concepts without creating visual fatigue or high bounce rates.",
        solution: "Employed bold editorial typography, structured data callouts, and modular card systems that guide executive attention."
      },
      {
        challenge: "Managing client routing across multiple sub-apps (articles, booking, tools) with uniform styling.",
        solution: "Engineered shared modular script and style architectures deployed over Cloudflare edge."
      }
    ],
    solutions: [
      "Editorial-grade typography and structured card layouts highlighting real commercial case results.",
      "Frictionless strategy session booking system driving high-ticket founder consultations.",
      "Modular JavaScript bundle architecture optimizing load speeds.",
      "Cloudflare CDN edge distribution and security headers."
    ],
    techStack: ["Modular JavaScript", "HTML5", "CSS3", "Cloudflare CDN", "Third-Party Booking API"],
    features: [
      { title: "Three-Layer Growth Architecture", description: "Interactive breakdown of leadership, marketing, and revenue engineering layers." },
      { title: "Strategy Session Booking Engine", description: "Integrated calendar workflow for scheduling executive consultations." },
      { title: "Elan Digital Growth Lab", description: "Resource center providing frameworks, articles, and growth playbooks." },
      { title: "Enterprise Wi-Fi & Infrastructure", description: "Dedicated section for corporate connectivity and digital workplace solutions." }
    ],
    results: [
      "Created a high-converting digital presence that directly supported enterprise consulting sales.",
      "Sub-second load times achieved globally via Cloudflare edge routing.",
      "Flawless responsiveness across all viewport sizes."
    ],
    lessons: "Proves the value of merging architectural frontend engineering with high-impact corporate messaging to drive high-value client acquisition.",
    metricsSummary: "Verified Live • Modular JS Architecture • Cloudflare Edge"
  },

  {
    id: "21cents",
    name: "21Cents",
    slug: "21cents",
    url: "https://21centsco.com/",
    category: "Creative Agency & SaaS",
    collaborationStatus: "individual",
    role: "Co-Founder and Full-Stack Software Engineer",
    featured: true,
    summary: "Digital studio platform, client dashboard, and authenticated client portal connecting creative services with operational delivery.",
    overview: "21Cents is a digital and creative partner helping businesses build modern brands, create websites, and communicate with clarity. Michael co-founded the agency and architected its connected technology ecosystem, including public web properties and private client onboarding portals.",
    objectives: [
      "Engineer the flagship corporate website showcasing agency case studies, capabilities, and creative philosophy.",
      "Architect the React frontend architecture for the authenticated client portal (portal.21centsco.com).",
      "Build automated client onboarding workflows to streamline project kickoff and asset collection.",
      "Maintain continuous uptime, security hardening, and fast global asset delivery."
    ],
    problem: "Digital agencies often struggle with fragmented tools where sales occurs on one platform, onboarding on another, and project delivery in email, leading to client churn and operational friction.",
    workflow: [
      "Defined platform architecture separating the marketing site from the authenticated client workspace.",
      "Designed and implemented the React frontend architecture with reusable UI components.",
      "Built automated client onboarding pipelines connecting form submissions with internal operational boards.",
      "Configured multi-subdomain DNS routing and Cloudflare SSL/TLS certificates.",
      "Established continuous deployment workflows and performance budgets."
    ],
    challenges: [
      {
        challenge: "Creating a seamless user transition between the public marketing site and the authenticated client portal.",
        solution: "Established cohesive design tokens, shared authentication states, and consistent typography across subdomains."
      },
      {
        challenge: "Automating client onboarding without losing the high-touch personalized feel of a boutique agency.",
        solution: "Engineered automated webhook-driven workflows that instantly generate customized client project portals upon contract signing."
      }
    ],
    solutions: [
      "React component architecture designed for long-term maintainability and speed.",
      "Authenticated client portal at portal.21centsco.com for project tracking and asset delivery.",
      "Automated business workflows reducing administrative overhead.",
      "Cloudflare CDN caching and DDoS mitigation."
    ],
    techStack: ["React", "JavaScript (ES6+)", "Tailwind CSS", "REST APIs", "Cloudflare DNS & WAF", "Automation Webhooks"],
    features: [
      { title: "Works & Case Studies Showcase", description: "Filterable showcase of completed brand and digital web transformations." },
      { title: "Client Portal Integration", description: "Direct single sign-on access to the dedicated client management ecosystem." },
      { title: "Automated Onboarding Funnel", description: "Interactive client brief intake capturing project scope and brand requirements." },
      { title: "The 21Cents Journal", description: "Digital publication featuring design strategy and engineering insights." }
    ],
    results: [
      "Engineered an agency platform that successfully powers client acquisition and multi-project delivery.",
      "Reduced client onboarding turnaround time through automated workflow pipelines.",
      "High-speed performance with perfect lighthouse scores on mobile and desktop."
    ],
    lessons: "Demonstrates true end-to-end full-stack engineering ownership: from product design and frontend architecture to backend automation and cloud infrastructure.",
    metricsSummary: "Verified Live • React Architecture • Co-Founder Role"
  },

  {
    id: "oxxygn",
    name: "Oxxygn",
    slug: "oxxygn",
    url: "https://oxxygn.co.uk/",
    category: "Design Studio (UK)",
    collaborationStatus: "individual",
    role: "Senior Web Developer (Contract, Remote UK)",
    featured: true,
    summary: "High-end digital platform for a UK-based design studio featuring smooth portfolio transitions and creative operating system showcases.",
    overview: "Oxxygn is a UK-based digital design studio branding itself as 'The Creative Operating System™'—combining strategy, web design, and branding for modern global brands. Michael served as Senior Web Developer, translating sophisticated Figma prototypes into high-performance web solutions.",
    objectives: [
      "Deliver a bespoke digital experience matching the exacting visual standards of UK creative directors.",
      "Build dynamic case study presentations for flagship client projects (Adriel, Aloha, The Legacy Haus).",
      "Ensure ultra-smooth transitions, animations, and typography hierarchies across all devices.",
      "Maintain live client websites and resolve cross-browser inconsistencies in an asynchronous remote environment."
    ],
    problem: "Creative studio websites frequently suffer from excessive file sizes, sluggish animations, and broken layouts across mobile safari due to complex custom CSS and visual effects.",
    workflow: [
      "Reviewed high-fidelity Figma mockups and established a modular CSS animation system.",
      "Customized WordPress core and Elementor theme builders to achieve non-standard grid layouts.",
      "Developed custom CSS and JavaScript transitions optimizing paint and composite rendering cycles.",
      "Tested rigorously across iOS Safari, Chrome, Firefox, and macOS to guarantee cross-browser fidelity.",
      "Optimized media assets with progressive image loading and LiteSpeed server caching."
    ],
    challenges: [
      {
        challenge: "Executing non-standard editorial grid layouts and high-frame-rate transitions without causing layout shifts.",
        solution: "Utilized CSS Grid with transform-based animations to ensure GPU-accelerated rendering without triggering reflows."
      },
      {
        challenge: "Collaborating asynchronously with a UK agency team across varying time zones.",
        solution: "Implemented thorough Git branching practices, clear pull request documentation, and detailed Loom walkthroughs."
      }
    ],
    solutions: [
      "Bespoke WordPress theme customization paired with tailored Elementor widgets.",
      "GPU-accelerated CSS keyframe animations and smooth interactive states.",
      "Modular case study components allowing rapid addition of new studio projects.",
      "Asset minification and LiteSpeed caching for rapid UK and international delivery."
    ],
    techStack: ["WordPress", "Elementor Pro", "PHP", "CSS3 Animations", "jQuery", "LiteSpeed Server"],
    features: [
      { title: "Creative Showcase Gallery", description: "Deep-dive case study layouts for Adriel, The Legacy Haus, Aloha, and Fagypt." },
      { title: "Subscription Model Presentation", description: "Clear visual hierarchy communicating the 'Creative Operating System' model." },
      { title: "Fluid Editorial Typography", description: "Bespoke typography scaling providing magazine-like aesthetic on all screen sizes." },
      { title: "Interactive Studio Inquiries", description: "Streamlined project inquiry form routing directly to agency leadership." }
    ],
    results: [
      "Delivered a studio website that won immediate praise from UK clients and elevated the studio's digital presence.",
      "Maintained 99.9% uptime and rapid rendering speeds across global markets.",
      "Established reusable component patterns enabling the agency to ship client updates faster."
    ],
    lessons: "Proves ability to collaborate effectively in international engineering teams, delivering pixel-perfect creative fidelity without compromising performance.",
    metricsSummary: "Verified Live • UK Agency Contract • Senior Role"
  },

  {
    id: "streat-cafe-ng",
    name: "StrEAT Café NG",
    slug: "streat-cafe-ng",
    url: "https://www.streatcafe.ng/",
    category: "Hospitality & Dining",
    collaborationStatus: "individual",
    role: "Full-Stack Software Engineer (Independent Lead)",
    featured: false,
    summary: "Multi-branch restaurant website serving Abuja and Kano locations with city-specific culinary menus, event calendars, and guest feedback.",
    overview: "StrEAT Café NG is the official digital portal for the prominent Nigerian restaurant brand, operating flagship branches in Abuja and Kano. The website provides patrons with immediate access to location-specific menus, culinary events, and reservation channels.",
    objectives: [
      "Architect a multi-location menu engine allowing patrons to toggle between Abuja and Kano offerings.",
      "Provide mobile-optimized culinary catalogs with high visual appeal for diners browsing on smartphones.",
      "Build an interactive guest feedback loop to support restaurant quality assurance and customer care.",
      "Promote culinary events and direct guests to instant WhatsApp and phone reservation lines."
    ],
    problem: "Restaurants operating across different cities often struggle with menu discrepancies, confusing diners when prices, seasonal dishes, or branch hours vary between locations.",
    workflow: [
      "Structured the database into distinct regional taxonomies for Abuja and Kano branches.",
      "Built a mobile-first responsive layout utilizing WordPress, WooCommerce catalog features, and Bootstrap.",
      "Developed dedicated menu index pages with clear category filtering (Mains, Grills, Drinks, Desserts).",
      "Configured dedicated feedback and inquiry forms routing directly to branch managers.",
      "Optimized mobile assets for rapid delivery over cellular networks."
    ],
    challenges: [
      {
        challenge: "Diners frequently visit restaurant sites on cellular connections while on the move, requiring immediate menu access without large downloads.",
        solution: "Engineered clean, lightweight menu cards with optimized imagery and cached static assets, ensuring pages load in under 1 second."
      },
      {
        challenge: "Managing separate menus for Abuja and Kano without duplicating the entire website codebase.",
        solution: "Implemented custom category taxonomies within WooCommerce, allowing single-click switching between city menus."
      }
    ],
    solutions: [
      "City-specific menu routing (/abuja-menus/ and /kano-menus/).",
      "Mobile-first responsive architecture built with Bootstrap and semantic HTML5.",
      "Custom guest feedback capture system with validation.",
      "Integrated telephone and WhatsApp direct action links."
    ],
    techStack: ["WordPress", "WooCommerce", "Bootstrap", "Elementor", "jQuery", "LiteSpeed Server"],
    features: [
      { title: "Abuja & Kano Dual Menu System", description: "Independent culinary directories with local pricing and seasonal dishes." },
      { title: "Events & Entertainment Hub", description: "Calendar of culinary experiences, live music nights, and private dining." },
      { title: "Interactive Guest Feedback", description: "Direct feedback submission tool supporting continuous quality improvement." },
      { title: "Direct Branch Connect", description: "One-tap telephone and direct messaging links for instant reservations." }
    ],
    results: [
      "Streamlined the dining discovery experience for thousands of monthly guests across two major cities.",
      "Significantly reduced phone calls regarding basic menu inquiries through clear online pricing.",
      "100% mobile responsive score with intuitive touch navigation."
    ],
    lessons: "Shows capability in architecting multi-branch local commerce platforms with seamless location switching and mobile performance optimization.",
    metricsSummary: "Verified Live • Multi-City Menus • WooCommerce"
  },

  {
    id: "my-salt-beach",
    name: "My Salt Beach",
    slug: "my-salt-beach",
    url: "https://www.mysaltbeach.com/",
    category: "Luxury Hospitality",
    collaborationStatus: "individual",
    role: "Full-Stack Software Engineer (Independent Lead)",
    featured: false,
    summary: "Luxury private beach resort platform in Lagos featuring ocean-view villa showcases, corporate retreat planning, and membership tiers.",
    overview: "Salt Beach Lagos is an exclusive luxury beach resort and private island escape in Lagos, Nigeria. The website provides an aspirational digital storefront for booking ocean-view villas, scheduling corporate retreats, exploring fine dining, and accessing private membership programs.",
    objectives: [
      "Evoke the serene luxury of a 5-star private beach resort through immersive visual storytelling.",
      "Present villa room categories, amenities, and oceanfront accommodations with clear inquiry pathways.",
      "Create a dedicated corporate retreat intake portal for executive teams and multinational corporations.",
      "Highlight private membership perks and dining experiences with high-conversion contact points."
    ],
    problem: "High-end luxury resort properties require an aesthetic that matches their physical exclusivity while providing simple, functional booking inquiries for both individual VIPs and corporate groups.",
    workflow: [
      "Audited visual assets and established an elegant, minimalist layout emphasizing natural island beauty.",
      "Built the website on WordPress utilizing WooCommerce booking hooks and custom Elementor layouts.",
      "Engineered specialized inquiry workflows for corporate retreats and private event buyouts.",
      "Implemented responsive image handling and lazy loading to support rich high-definition photography.",
      "Configured secure inquiry transmission and email dispatch to the resort concierge."
    ],
    challenges: [
      {
        challenge: "Delivering high-resolution visual tours of luxury villas without degrading mobile page speeds.",
        solution: "Utilized WebP format conversions, progressive image decoding, and CDN caching to keep initial payload sizes small."
      },
      {
        challenge: "Accommodating diverse guest inquiries ranging from single-night stays to whole-island corporate retreats.",
        solution: "Built segmented inquiry funnels directing corporate event planners and leisure guests to tailored intake forms."
      }
    ],
    solutions: [
      "Refined luxury visual design with bespoke typography and generous spacing.",
      "Dedicated corporate retreats planning interface (/corporate-retreats/).",
      "Villa showcase catalog (/rooms/) with amenities checklists.",
      "Concierge telephone and email direct bridges."
    ],
    techStack: ["WordPress", "WooCommerce", "Elementor", "PHP", "LiteSpeed Server"],
    features: [
      { title: "Oceanfront Villa Gallery", description: "Detailed presentation of private villas, interior suites, and exclusive amenities." },
      { title: "Corporate Retreats Engine", description: "Tailored planning intake for executive summits, team bonding, and private events." },
      { title: "Membership Tiers Overview", description: "Information architecture covering VIP club privileges and priority bookings." },
      { title: "Resort Insights & News", description: "Lifestyle journal covering island experiences and upcoming resort activations." }
    ],
    results: [
      "Elevated Salt Beach Lagos to the premier digital tier among luxury hospitality providers in Nigeria.",
      "Generated a steady pipeline of verified corporate retreat inquiries and room booking leads.",
      "Maintained fast mobile loading despite a media-rich visual experience."
    ],
    lessons: "Demonstrates expertise in translating luxury hospitality brand equity into high-converting, performance-conscious digital products.",
    metricsSummary: "Verified Live • Luxury Hospitality • Verified Client"
  },

  {
    id: "nuro-paradise",
    name: "Nuro Paradise",
    slug: "nuro-paradise",
    url: "https://nuroparadise.com/",
    category: "Resort & Entertainment",
    collaborationStatus: "individual",
    role: "Full-Stack Software Engineer (Independent Lead)",
    featured: false,
    summary: "Beachfront resort and luxury pool club platform in Lagos featuring private pool villas, day leisure passes, and fine dining.",
    overview: "NURO Paradise is a premier luxury beachfront resort and pool club situated along the Lagos coastline. The platform serves as the primary reservation and marketing engine for overnight villas, VIP poolside daybeds, spa experiences, and culinary events.",
    objectives: [
      "Showcase the dual offerings of NURO Paradise: daytime VIP pool club leisure and exclusive overnight accommodations.",
      "Create an engaging, modern visual experience reflecting vibrant coastal entertainment.",
      "Provide an intuitive room catalog and booking inquiry system.",
      "Facilitate direct table reservations, private event inquiries, and lifestyle blog engagement."
    ],
    problem: "Hospitality venues that combine daytime club entertainment with nighttime luxury lodging often suffer from confused messaging that muddles customer expectations.",
    workflow: [
      "Defined clear information architecture distinguishing day club experiences from quiet luxury stays.",
      "Implemented a dynamic WordPress / WooCommerce website featuring tailored visual sections.",
      "Integrated clear calls-to-action for room bookings, daybed reservations, and private events.",
      "Optimized visual assets for fast loading on mobile browsers.",
      "Connected inquiry forms with automated notifications to the front desk team."
    ],
    challenges: [
      {
        challenge: "Balancing vibrant party/club aesthetics with high-end luxury hospitality expectations.",
        solution: "Segmented the website into dedicated 'Our Rooms' and 'Explore Leisure' sections with distinct visual cues."
      },
      {
        challenge: "Ensuring quick reservations for last-minute weekend guests accessing the site on mobile devices.",
        solution: "Implemented sticky mobile reservation buttons linking directly to the booking desk."
      }
    ],
    solutions: [
      "Distinct visual sectioning for luxury suites vs. poolside club activities.",
      "Structured room catalog (/our-rooms/) with clear occupancy and amenity details.",
      "Mobile-optimized inquiry forms with field validation.",
      "High-speed LiteSpeed server deployment with optimized asset delivery."
    ],
    techStack: ["WordPress", "Elementor", "WooCommerce", "PHP", "jQuery", "LiteSpeed Server"],
    features: [
      { title: "Luxury Suite Directory", description: "Complete overview of private pool villas, suites, and interior comforts." },
      { title: "Pool Club & Leisure Explorer", description: "Showcase of VIP cabanas, poolside cocktail bars, and DJ events." },
      { title: "Direct Booking Concierge", description: "Streamlined inquiry flow for weekend stays and private group buyouts." },
      { title: "Resort Lifestyle Blog", description: "Event announcements, lifestyle guides, and culinary highlights." }
    ],
    results: [
      "Successfully launched a polished digital gateway driving weekend reservations and private event bookings.",
      "Seamless mobile usability with rapid response times across local networks.",
      "Empowered the resort management team with a maintainable CMS for updating menus and event dates."
    ],
    lessons: "Reinforces how targeted information architecture and visual hierarchy resolve complex brand positioning for hybrid hospitality venues.",
    metricsSummary: "Verified Live • Beachfront Resort • WooCommerce"
  },

  // --- COLLABORATIVE PROJECTS (6) ---
  {
    id: "korvix-systems",
    name: "Korvix Systems",
    slug: "korvix-systems",
    url: "https://korvixsystems.com/",
    category: "Fintech & Cloud Infrastructure",
    collaborationStatus: "collaborative",
    role: "Frontend Engineer (Collaborative Contributor)",
    featured: true,
    summary: "Cloud infrastructure platform for emerging markets providing identity, multi-tenancy, payments, and AI infrastructure from AWS af-south-1.",
    overview: "Korvix Systems delivers enterprise-grade identity, database-enforced multi-tenancy, digital payments, and AI infrastructure tailored specifically for African emerging markets. The platform hosts three specialized product verticals: Korvix Finance, Korvix Health, and Korvix Trade.",
    objectives: [
      "Build an enterprise developer and institutional sales platform explaining database-enforced multi-tenancy and in-region compliance.",
      "Deliver a modern Next.js / React application with sub-second page transitions and modern developer aesthetics.",
      "Articulate rigorous security and data protection standards (/security) to financial regulators and CTOs.",
      "Provide seamless authentication bridges to the underlying cloud console (app.korvixsystems.com)."
    ],
    problem: "Infrastructure and fintech platforms operate in heavily regulated environments where potential enterprise buyers demand deep transparency on data residency, tenant isolation, and cryptographic security.",
    workflow: [
      "Collaborated with backend systems engineers to understand database-level tenant isolation models.",
      "Built clean, modular Next.js components utilizing TypeScript and Tailwind CSS.",
      "Implemented responsive documentation and security overview pages detailing af-south-1 regional hosting.",
      "Integrated sales inquiry pipelines with automated routing to enterprise solution architects.",
      "Deployed and verified high-performance edge rendering on Vercel."
    ],
    challenges: [
      {
        challenge: "Explaining complex technical concepts (multi-tenant database schemas, latency optimizations in af-south-1) in a concise, visually compelling manner.",
        solution: "Engineered interactive visual diagram components and structured technical cards that unpack architecture step-by-step."
      },
      {
        challenge: "Maintaining strict brand consistency across product verticals (Finance, Health, Trade).",
        solution: "Built a shared Tailwind design token system and reusable layout templates."
      }
    ],
    solutions: [
      "Modern Next.js and React architecture with zero layout shift.",
      "Dedicated security and compliance documentation portal (/security).",
      "Seamless links to the authenticated SaaS application (app.korvixsystems.com).",
      "Enterprise sales contact funnels for institutional fintech off-takers."
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel Edge", "Cloud Architecture"],
    features: [
      { title: "In-Region Cloud Architecture", description: "Technical presentation of AWS af-south-1 regional deployment ensuring strict data sovereignty." },
      { title: "Product Verticals (Finance, Health, Trade)", description: "Dedicated architectural deep dives into fintech, medical data, and trade compliance." },
      { title: "Security & Tenancy Overview", description: "Comprehensive breakdown of multi-tenant database isolation, encryption, and audit logs." },
      { title: "Enterprise Console Gateway", description: "Direct authentication bridge to the live Korvix Systems management console." }
    ],
    results: [
      "Successfully launched an enterprise platform that clearly articulates cloud compliance to international partners.",
      "Achieved stellar performance ratings via server-side rendering and edge caching on Vercel.",
      "Demonstrated seamless collaboration within a multidisciplinary engineering team."
    ],
    lessons: "Validates ability to work effectively in collaborative engineering teams, translating complex distributed systems and compliance requirements into world-class frontend interfaces.",
    metricsSummary: "Verified Live • Next.js & React • Collaborative Fintech"
  },

  {
    id: "mrpaypa",
    name: "MrPaypa",
    slug: "mrpaypa",
    url: "https://mrpaypa.io/",
    category: "Web3 & Crypto Payments",
    collaborationStatus: "collaborative",
    role: "Frontend Developer (Collaborative Contributor)",
    featured: true,
    summary: "Enterprise non-custodial crypto payment gateway and automated Nigerian Naira (NGN) fiat settlement engine dashboard.",
    overview: "MrPaypa is a financial technology platform providing businesses with non-custodial cryptocurrency checkout capabilities and automated fiat (NGN) settlement directly into Nigerian bank accounts, protecting merchants from market volatility.",
    objectives: [
      "Deliver a modern, high-trust landing application and merchant dashboard interface.",
      "Explain the non-custodial payment architecture and instant automated fiat settlement mechanism.",
      "Ensure ultra-fast asset loading and interactive responsiveness using Vite and modern React tooling.",
      "Provide clear developer documentation and API integration guidance for merchant checkouts."
    ],
    problem: "Merchants in emerging markets want to accept crypto payments but fear price volatility, complex wallet management, and difficult banking off-ramps.",
    workflow: [
      "Worked alongside Web3 and backend engineers to define the frontend component library.",
      "Built the user interface using React and Tailwind CSS, bundled with Vite for near-instant build times.",
      "Implemented responsive typography using Inter and Outfit typefaces to establish institutional credibility.",
      "Integrated interactive calculator and settlement preview components.",
      "Optimized CSS and JavaScript bundles, resulting in an ultra-lean initial download."
    ],
    challenges: [
      {
        challenge: "Demystifying non-custodial payment flows for non-technical business owners.",
        solution: "Designed clear visual flow diagrams illustrating how crypto goes from buyer wallet directly into automated NGN bank settlement."
      },
      {
        challenge: "Ensuring zero latency across dashboard interaction states.",
        solution: "Utilized Vite's optimized asset chunking and modern CSS utility classes to eliminate runtime overhead."
      }
    ],
    solutions: [
      "React + Vite frontend bundle delivering instant page loads and seamless responsiveness.",
      "Tailwind CSS styling system tailored for fintech dark-mode aesthetics.",
      "Clear visual explanations of non-custodial security vs. traditional custodial risks.",
      "Mobile-optimized onboarding interface for merchants."
    ],
    techStack: ["React", "Vite", "Tailwind CSS", "JavaScript (ES6+)", "REST APIs", "Web3 Integration"],
    features: [
      { title: "Non-Custodial Gateway", description: "Interface detailing direct wallet-to-merchant transaction security without intermediary holding." },
      { title: "Automated NGN Settlement Engine", description: "Walkthrough of instant fiat conversion directly to local Nigerian bank accounts." },
      { title: "Merchant Dashboard Interface", description: "Modern reporting and checkout configuration views built for business operators." },
      { title: "Developer API Integration Guide", description: "Documentation and integration steps for adding MrPaypa to e-commerce stores." }
    ],
    results: [
      "Delivered a cutting-edge Web3 fintech frontend that reinforces merchant trust and security.",
      "Achieved lightning-fast loading speeds under 800ms through Vite production optimizations.",
      "Proved strong collaborative execution alongside backend and blockchain developers."
    ],
    lessons: "Showcases frontend expertise in emerging fintech and Web3 interfaces, balancing technical accuracy with intuitive user experiences.",
    metricsSummary: "Verified Live • React + Vite • Collaborative Web3"
  },

  {
    id: "fabs-africa",
    name: "FABS Africa",
    slug: "fabs-africa",
    url: "https://www.fabs.africa/",
    category: "Diplomacy & Trade Summit",
    collaborationStatus: "collaborative",
    role: "Web Developer (Client of Michael Damilare)",
    featured: false,
    summary: "Bilingual summit portal (English/French) connecting business leaders, fund managers, and investors across Francophone and Anglophone Africa.",
    overview: "The Francophone Africa Business Summit (FABS), an initiative of international legal firm Epena Law, connects top executives, institutional investors, and government representatives across Francophone and Anglophone Africa. The platform promotes summit editions (including the Kenya Dialogue in Nairobi), publishes trade insights, and handles delegate registrations.",
    objectives: [
      "Establish a prestigious, bilingual (English and French) summit hub bridging the linguistic divide in African commerce.",
      "Promote upcoming summit editions, high-level agendas, keynote speakers, and bilateral panels.",
      "Build a seamless delegate newsletter and attendee registration workflow.",
      "Maintain a comprehensive repository of regional economic insights and legal commentary."
    ],
    problem: "Cross-border African business summits require absolute parity between French and English content, ensuring that leaders from Abidjan, Dakar, Nairobi, and Lagos experience identical editorial quality.",
    workflow: [
      "Collaborated with Epena Law project managers and translators to structure bilingual content hierarchies.",
      "Engineered the WordPress platform with a dual-language architecture (/ and /fr/).",
      "Designed dignified, diplomatic layouts using Elementor Pro and responsive typography.",
      "Implemented newsletter subscription forms and summit registration inquiry funnels.",
      "Configured multi-regional server caching and international contact routing."
    ],
    challenges: [
      {
        challenge: "Maintaining layout consistency between French and English versions when French phrases are substantially longer.",
        solution: "Built dynamic Flexbox container architectures that adapt gracefully to varying string lengths without breaking vertical alignment."
      },
      {
        challenge: "Handling inquiries from international delegates across different telephone country codes and email domains.",
        solution: "Integrated internationalized form inputs with real-time format validation."
      }
    ],
    solutions: [
      "Complete bilingual content architecture with a persistent language switcher (EN / FR).",
      "Dedicated flagship event landing page for 'The Dialogue: Kenya Edition'.",
      "Automated newsletter and delegate updates pipeline.",
      "Cross-linking with parent firm Epena Law and partner institutions."
    ],
    techStack: ["WordPress", "Elementor", "PHP", "Bilingual Architecture (EN/FR)", "jQuery", "LiteSpeed Server"],
    features: [
      { title: "Bilingual Summit Architecture", description: "One-click switching between English and French versions across all summit pages." },
      { title: "The Dialogue Summit Edition", description: "Detailed event agenda, venue announcements, and high-level panel themes." },
      { title: "Pan-African Insights Archive", description: "Economic reports, legal opinions, and cross-border trade analysis." },
      { title: "Delegate Registration Hub", description: "Direct inquiry and ticket registration portal for corporate delegations." }
    ],
    results: [
      "Successfully supported international delegate acquisition across West, Central, and East Africa.",
      "Provided an authoritative digital home for high-level trade diplomacy and investment matching.",
      "Demonstrated verified freelance client delivery in corporate and diplomatic sectors."
    ],
    lessons: "Reinforces the importance of internationalization (i18n), accessible multilingual UI architecture, and diplomatic design standards.",
    metricsSummary: "Verified Live • Bilingual (EN/FR) • Client of Michael Damilare"
  },

  {
    id: "epena-law",
    name: "Epena Law",
    slug: "epena-law",
    url: "https://epena-law.com/",
    category: "Corporate Legal & Finance",
    collaborationStatus: "collaborative",
    role: "Web Developer (Client of Michael Damilare)",
    featured: false,
    summary: "International law firm platform serving investment funds, private equity, debt financing, and technology enterprises across Africa.",
    overview: "Epena Law is a premier pan-African law firm operating at the intersection of international finance and regional regulation. The firm advises private equity funds, venture capital investors, development finance institutions, and technology startups on M&A, debt financing, and regulatory compliance.",
    objectives: [
      "Convey the firm's prestigious international standing, partner credentials, and deep legal expertise.",
      "Structure multi-disciplinary practice areas (Private Equity, Debt Financing, Acquisitions, Technology) with editorial clarity.",
      "Showcase global partner biographies, publications, legal videos, and pan-African event participation.",
      "Provide confidential contact and career application channels."
    ],
    problem: "Corporate law firms require conservative, dignified aesthetics combined with modern responsiveness and seamless navigation through complex legal practice hierarchies.",
    workflow: [
      "Audited firm credentials, international partner directories, and transaction case studies.",
      "Engineered a tailored WordPress platform with custom practice area taxonomy templates.",
      "Created structured lawyer profile directories with academic credentials, bar admissions, and publications.",
      "Integrated legal video insights and newsletter distribution mechanisms.",
      "Configured robust Apache server settings and SSL certificates for client communication confidentiality."
    ],
    challenges: [
      {
        challenge: "Organizing deep hierarchical content spanning practice areas, attorney directories, and international video insights.",
        solution: "Engineered clean, structured mega-menus and contextual related-practice sidebars."
      },
      {
        challenge: "Ensuring video and media insights load cleanly without slowing down the core legal service pages.",
        solution: "Implemented asynchronous video embeds and lazy-loaded media containers."
      }
    ],
    solutions: [
      "Sophisticated, restrained visual direction reflecting institutional legal excellence.",
      "Practice area matrix (/practice-area/) linking related deals and attorneys.",
      "Comprehensive team directory (/team/) with individual attorney qualifications.",
      "Newsletter and insights distribution platform (/newsletter/ and /videos-2/)."
    ],
    techStack: ["WordPress", "Elementor", "PHP", "Apache Server", "jQuery", "WooCommerce"],
    features: [
      { title: "Practice Areas Directory", description: "In-depth breakdowns of Private Equity, M&A, Debt Financing, and Tech regulations." },
      { title: "Pan-African Legal Team", description: "Bilingual partner and associate profiles with credentials and contact details." },
      { title: "Legal Insights & Media", description: "Video analyses and published thought leadership on African investment laws." },
      { title: "Epena Project Initiative", description: "Community, pro-bono, and entrepreneurial legal support programs." }
    ],
    results: [
      "Delivered an authoritative corporate presence serving top-tier private equity and investment fund managers.",
      "Maintained uninterrupted security and uptime across all international practice updates.",
      "Demonstrated verified freelance client success with a prestigious corporate law firm."
    ],
    lessons: "Highlights ability to build high-trust digital solutions for elite professional services where discretion, accuracy, and dignified aesthetics are paramount.",
    metricsSummary: "Verified Live • Corporate Law • Client of Michael Damilare"
  },

  {
    id: "streat-cafe",
    name: "StrEAT Café Web App",
    slug: "streat-cafe",
    url: "https://streatcafe.online/",
    category: "Food Tech & Web App",
    collaborationStatus: "collaborative",
    role: "Frontend Engineer (Collaborative Contributor)",
    featured: false,
    summary: "Interactive customer web application featuring user authentication, client-side navigation, and digital ordering interfaces.",
    overview: "StrEAT Café Web App (streatcafe.online) is the functional customer web companion to the restaurant's marketing website. It provides authenticated dining workflows, digital menu selection, and customer account management.",
    objectives: [
      "Build a lightweight, responsive web app interface for diner onboarding and food orders.",
      "Implement client-side authentication scripts (./scripts/authentication.js) for user sign-in and sign-up.",
      "Create fluid landing navigation scripts (./scripts/landing_navigation.js) and interactive dropdown menus.",
      "Ensure fast mobile responsiveness and reliable form validation across devices."
    ],
    problem: "Restaurant web applications often become bloated with heavy dependencies, resulting in slow load times for hungry mobile users wanting to view dishes and place orders.",
    workflow: [
      "Collaborated with backend engineers to establish authentication endpoint contracts.",
      "Wrote modular vanilla JavaScript scripts handling DOM events, dropdown menus, and authentication flows.",
      "Crafted custom CSS stylesheets (./styles/landing_page.css) ensuring responsive layouts across mobile screens.",
      "Implemented client-side input sanitization and password validation.",
      "Tested and debugged cross-browser interactions on iOS Safari and Android Chrome."
    ],
    challenges: [
      {
        challenge: "Delivering responsive navigation and authentication modal states with zero external framework dependencies.",
        solution: "Engineered lightweight vanilla JavaScript event listeners and class-toggling routines with high performance."
      },
      {
        challenge: "Providing immediate feedback to users during network requests on mobile connections.",
        solution: "Built dynamic client-side validation notices and loading state indicators."
      }
    ],
    solutions: [
      "Modular JavaScript architecture (authentication.js, landing_navigation.js, landingPage.js).",
      "Pure CSS responsive layout system without framework overhead.",
      "Intuitive customer login and registration workflows.",
      "Instant mobile hamburger toggle with smooth CSS transitions."
    ],
    techStack: ["JavaScript (ES6+)", "Modular Scripts", "HTML5", "CSS3", "Font Awesome", "REST APIs"],
    features: [
      { title: "Client Authentication Engine", description: "Dedicated user registration and sign-in workflows with input validation." },
      { title: "Fluid Navigation Shell", description: "Lightweight mobile hamburger toggle and desktop dropdown menu system." },
      { title: "Interactive Menu Browser", description: "Fast-loading culinary cards with pricing and ingredient descriptions." },
      { title: "Contact & Table Inquiries", description: "Direct customer service communication channel for dining inquiries." }
    ],
    results: [
      "Shipped a functional web application with an extremely small footprint and instant load times.",
      "Provided diners with a clean, authenticated ordering companion.",
      "Proved versatility in both framework-driven and lightweight vanilla web application development."
    ],
    lessons: "Demonstrates core JavaScript problem-solving skills, DOM manipulation mastery, and the ability to build functional web applications from scratch.",
    metricsSummary: "Verified Live • Custom Modular JS • Collaborative App"
  },

  {
    id: "topaz-house-of-beauty",
    name: "Topaz House of Beauty",
    slug: "topaz-house-of-beauty",
    url: "https://topazhouseofbeauty.com/",
    category: "Beauty & Wellness Spa",
    collaborationStatus: "collaborative",
    role: "Web Developer (Client of Michael Damilare)",
    featured: false,
    summary: "Luxury spa and wellness destination platform in Abuja featuring treatments menus, appointment booking, and Topaz Glow Rewards.",
    overview: "Topaz House of Beauty is an upscale wellness, massage, and aesthetics spa in Abuja, FCT. The website serves as their primary customer touchpoint, showcasing service packages, monthly beauty deals, appointment inquiries, and their proprietary customer loyalty rewards program.",
    objectives: [
      "Deliver a serene, pampering digital storefront reflecting the spa's tranquil physical ambiance.",
      "Showcase extensive spa treatment menus (Facials, Body Massages, Scrubs, Aesthetic Packages) with clear pricing.",
      "Integrate the 'Topaz Glow Rewards' loyalty portal to encourage repeat client bookings.",
      "Facilitate direct appointment bookings and gift voucher purchases."
    ],
    problem: "Spa menus are often extensive and multi-tiered, causing customer confusion regarding treatment durations, bundled packages, and appointment scheduling.",
    workflow: [
      "Audited wellness services and structured treatments into intuitive categories (Massages, Facials, Spa Packages).",
      "Built the responsive website utilizing WordPress, WooCommerce catalog management, and Bootstrap grid styling.",
      "Developed dedicated pages for Topaz Glow Rewards and monthly promotional deals.",
      "Configured appointment booking forms with automated email notifications to the spa front desk.",
      "Integrated Beauty Secrets blog platform (beautysecrets.topazhouseofbeauty.com)."
    ],
    challenges: [
      {
        challenge: "Organizing dozens of specialized treatments with varying durations and pricing tiers without cluttering the screen.",
        solution: "Created clean tabbed service menus and modal package breakdowns that allow effortless browsing on phones."
      },
      {
        challenge: "Driving loyalty club adoption among new and returning spa visitors.",
        solution: "Designed a dedicated 'Topaz Glow Rewards' section explaining points accumulation and complimentary treatment redemptions."
      }
    ],
    solutions: [
      "Serene, elegant visual palette tailored for luxury beauty and wellness.",
      "Comprehensive service catalog (/service-menu/) with clear package breakdowns.",
      "Dedicated loyalty rewards overview (/topaz-glow-rewards/).",
      "Subdomain blog integration for beauty secrets and skincare advice."
    ],
    techStack: ["WordPress", "WooCommerce", "Bootstrap", "Elementor", "jQuery", "LiteSpeed Server"],
    features: [
      { title: "Spa Treatment Menu", description: "Detailed guide to luxury massages, skin rejuvenation, facials, and body polishes." },
      { title: "Topaz Glow Rewards", description: "Customer loyalty program overview explaining points, perks, and free pampering." },
      { title: "Monthly Deals & Packages", description: "Seasonal promotions and bundled spa day packages for couples and individuals." },
      { title: "Beauty Secrets Blog", description: "Skincare education and self-care tips authored by spa aesthetic experts." }
    ],
    results: [
      "Streamlined spa service discovery and increased online appointment inquiries.",
      "Successfully launched the loyalty rewards program digital portal.",
      "Delivered verified freelance client success in the competitive luxury wellness industry."
    ],
    lessons: "Highlights ability to build service-oriented e-commerce and loyalty platforms with high visual elegance and intuitive mobile navigation.",
    metricsSummary: "Verified Live • Luxury Spa • Client of Michael Damilare"
  }
];
