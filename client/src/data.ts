/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BlogPost, Project } from './types';

export const DIVISIONS = [
  {
    id: 'electrical-hardware',
    title: 'Electrical & Hardware',
    subtitle: 'Powering Progress',
    description: 'Complete range of premium commercial and industrial electrical components, wiring systems, custom hardware, switches, controls, power distribution, and maintenance supplies designed for enterprise operations and large-scale plant support.',
    iconName: 'Zap',
    benefits: [
      'Strictly sourced from reliable, industry-certified international manufacturers',
      'Engineered for long-lasting performance, thermal safety, and structural integrity',
      'Full compliance with global and national electrical safety and performance standards',
      'Cost-effective high-volume batch procurement and contract supply lines'
    ],
    process: [
      { step: '01', title: 'Specification Review', desc: 'Our technical team reviews exact system and load blueprints.' },
      { step: '02', title: 'Global Sourcing', desc: 'Secure parts directly from certified partner OEMs.' },
      { step: '03', title: 'Batch Testing', desc: 'Comprehensive pressure, thermal, and voltage resistance diagnostics.' },
      { step: '04', title: 'Staged Delivery', desc: 'Deliver items in custom-packed phases aligned with your rollout schedule.' }
    ],
    categories: ['Industrial Wiring & Cables', 'Power Distribution Units', 'Circuit Breakers & Relays', 'Heavy-Duty Fasteners & Structural Parts', 'Control Panels & Switchgear'],
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'hvac-solutions',
    title: 'HVAC Solutions',
    subtitle: 'Comfort. Efficiency. Control.',
    description: 'Highly specialized climate control and ventilation services. We design, source, install, and commission industrial chillers, commercial duct networks, custom ventilation modules, and energy-efficient climate controls.',
    iconName: 'Wind',
    benefits: [
      'Precision thermal load calculations for large corporate and manufacturing facilities',
      'Specialized engineering teams for duct routing and thermal exhaust balancing',
      'Advanced smart climate control integration to sharply curtail energy wastage',
      'Comprehensive preventative maintenance frameworks that secure continuous run-time'
    ],
    process: [
      { step: '01', title: 'Thermal Analysis', desc: 'Analyze structural volume, direct sunlight ingress, and occupancy profile.' },
      { step: '02', title: 'System Blueprinting', desc: 'Draft full scale AutoCAD system and airflow routing layouts.' },
      { step: '03', title: 'Procurement & Fitting', desc: 'Source compressor and filtration units with custom duct fittings.' },
      { step: '04', title: 'Commissioning & Handover', desc: 'Test absolute flow velocities, temperature holds, and system efficiency.' }
    ],
    categories: ['Central Air Conditioning', 'Commercial Duct Networks', 'Heavy-Industrial Air Chillers', 'HEPA Filtration & Air Washers', 'Precision Climate Sensors'],
    image: 'https://images.unsplash.com/photo-1635604866833-70844856de75?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'industrial-supplies',
    title: 'Industrial Supplies',
    subtitle: 'Built for Industry',
    description: 'A comprehensive supply range tailored specifically for active manufacturing plants, oil and gas stations, processing units, and high-intensity production environments where reliability is paramount.',
    iconName: 'Settings',
    benefits: [
      'Uncompromising product durability that stands up to severe shop-floor wear',
      'Minimizes operational downtime through fast replacement and emergency supply logistics',
      'Direct partnerships with global hardware and tool brands for authentic warranties',
      'Dynamic volume-based wholesale discounting models for corporate subscribers'
    ],
    process: [
      { step: '01', title: 'Asset Inventory Analysis', desc: 'Assess exact tools, equipment lists, and replacement frequencies.' },
      { step: '02', title: 'Strategic SLA Setup', desc: 'Create custom supply SLA protocols with guaranteed logistics corridors.' },
      { step: '03', title: 'QA Audit', desc: 'Inspect each machinery block, valve series, and instrument grade.' },
      { step: '04', title: 'Consolidated Delivery', desc: 'Group deliver orders to dramatically simplify your intake accounting.' }
    ],
    categories: ['Pneumatic & Hydraulic Parts', 'Pressure Gauges & Flow Instruments', 'Machining Tools & Bits', 'Personal Protective Equipment', 'Lubricants & Chemical Seals'],
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'textile-uniforms',
    title: 'Textile & Uniforms (Velocity Stitch)',
    subtitle: 'Uniforms That Define Identity',
    description: 'Through our dedicated "Velocity Stitch" division, we design and manufacture bulk custom retail, aviation, military, hospitality, and corporate clothing that blends worker comfort with striking brand representation.',
    iconName: 'Scissors',
    benefits: [
      'Tailored matching fabrics engineered for continuous, long-wear physical comfort',
      'Robust structural reinforcement on active seam lines to ensure structural durability',
      'Strict corporate color consistency across dye batches to protect brand rules',
      'Flexible minimum order quantities with highly optimized bulk repeating pricing'
    ],
    process: [
      { step: '01', title: 'Concept Sketching', desc: 'Draft custom uniform contours styled for executive or frontline aesthetics.' },
      { step: '02', title: 'Fabric Sourcing', desc: 'Perform strict tests on breathable, fire-retardant, and wash-stable yarn.' },
      { step: '03', title: 'Fit Prototyping', desc: 'Produce initial prototypes across target sizes to refine wear safety.' },
      { step: '04', title: 'Bulk Stitching', desc: 'Generate complete unit batches inside our high-rate automated facility.' }
    ],
    categories: ['Aviation & Crew Uniforms', 'Hotel & Hospitality Costumes', 'Retail Staff Attire', 'High-Risk Lab & Isolation Lab Coats', 'Security Force Outerwear'],
    image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'promotional-giveaways',
    title: 'Promotional Giveaways (Velocity Giveaways)',
    subtitle: 'Your One-Stop Gifting Partner',
    description: 'Exquisite, luxury corporate gifting ranges compiled under our "Velocity Giveaways" label. Create lasting positive associations with clients, directors, and staff through beautifully styled bespoke hampers, tech kits, and leather accessories.',
    iconName: 'Gift',
    benefits: [
      'Fully customizable layouts with elegant hot-stamping, laser etching, or embroidery',
      'Wide product line spanning premium tech hubs, custom writing tools, and leather wallets',
      'Curated gift solutions commemorating major seasons (Women Day, Ramadan, Eid-ul-Fitr)',
      'Highly professional, layered matte and gold-foil gift wrapping and matching letters'
    ],
    process: [
      { step: '01', title: 'Theme Definition', desc: 'Discuss your target milestone, recipient tier, and campaign goal.' },
      { step: '02', title: 'Hamper Sourcing', desc: 'Assemble items, ranging from premium diaries and flasks to organic dates.' },
      { step: '03', title: 'Branding Application', desc: 'Apply logo laser-engravings and print beautiful bespoke ribbons.' },
      { step: '04', title: 'Shed-pack & Courier', desc: 'Direct-courier packages elegantly wrapped in durable protective shells.' }
    ],
    categories: ['Executive Gift Hampers', 'Bespoke Leather Organizers', 'Custom Branded Powerbanks & Audio Gear', 'Stainless Steel Thermal Flasks', 'Milestone Awards & Trophies'],
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'event-branding',
    title: 'Event Branding & Marketing',
    subtitle: 'Make Your Mark',
    description: 'We orchestrate and materialize immersive event experiences, spatial exhibits, physical marketing setups, and premium onsite branding that ensure your message leaves a crisp, unforgettable corporate print.',
    iconName: 'Megaphone',
    benefits: [
      'Full service design-to-installation canopy, backdrop, and terminal panel production',
      'Vivid, premium heavy-grade canvas printing with flawless matching of custom HEX colors',
      'Cohesive, omni-channel promotion plans designed to maximize visitor traffic',
      'Swift, secure erection and disassembly overseen by certified physical technicians'
    ],
    process: [
      { step: '01', title: 'Creative Ideation', desc: 'Establish spatial concepts, pathways, lighting, and primary focal spots.' },
      { step: '02', title: '3D Mockup Generation', desc: 'Create 3D digital floor maps to visualize real on-site positioning.' },
      { step: '03', title: 'Heavy Printing', desc: 'Transfer branding designs onto non-glare, tear-resistant vinyl and panels.' },
      { step: '04', title: 'Onsite Positioning', desc: 'Coordinate safe on-site mountings, screen setups, and promo materials.' }
    ],
    categories: ['Exhibition Backdrops & Booths', 'Corporate Retractable Stands', 'Custom Vinyl Wall Wraps', 'Directional Signage & Banners', 'Physical Event Promo Kits'],
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'printing-solutions',
    title: 'Printing Solutions',
    subtitle: 'High-Fidelity Press Work',
    description: 'From heavy-batch offset industrial manuals and packaging boxes to fast premium digital printing, we ensure crisp typographic resolution and corporate color fidelity across every single sheet.',
    iconName: 'Printer',
    benefits: [
      'Ultra high density, fade-resistant ink systems that highlight fine design nuances',
      'Premium textured boards, glossy cardstocks, and eco-friendly recycled sheets',
      'Automated alignment, folding, stitching, and die cutting arrays for precision',
      'Rapid turnaround schedules with dynamic proofs to ensure zero misprints'
    ],
    process: [
      { step: '01', title: 'Art Pre-flight Check', desc: 'Analyze submitted artwork resolutions and color profile matching.' },
      { step: '02', title: 'Proof Submission', desc: 'Deliver physical or high-definition digital drafts for client signoff.' },
      { step: '03', title: 'High-Velocity Run', desc: 'Execute prints across multi-laser presses with automated optical alignment.' },
      { step: '04', title: 'Collation & Binding', desc: 'Perform perfect-binding, stitching, or custom lamination finishes.' }
    ],
    categories: ['Corporate Brochures & Reports', 'Bespoke Product Boxes', 'High-Luxe Business Cards', 'Technical Operation Handbooks', 'Promotional Catalogs'],
    image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'sourcing-procurement',
    title: 'Procurement Services & Sourcing',
    subtitle: 'Efficient Supply Chains',
    description: 'End-to-end global and local buying networks. We eliminate supply bottlenecks, audit quality parameters, handle custom clearance, and transport goods directly with optimized cargo routing.',
    iconName: 'Globe',
    benefits: [
      'Aggressive cost controls which translate into direct corporate savings',
      'Vetted network of over 200 certified machinery, fabric, and chemical suppliers',
      'Absolute documentation transparency covering certificates of origin and customs paperwork',
      'Cohesive end-to-end tracking from dispatch to warehouse unloading'
    ],
    process: [
      { step: '01', title: 'Need Specification', desc: 'Map out regulatory standards, target parameters, and delivery constraints.' },
      { step: '02', title: 'Vendor Bidding', desc: 'Run competitive tenders within our certified supplier hub to extract optimal pricing.' },
      { step: '03', title: 'Logistics Optimization', desc: 'Establish robust air, sea, or expedited land corridors based on size rules.' },
      { step: '04', title: 'Quality Sign-Off', desc: 'Conduct strict physical visual and structural checks prior to loading.' }
    ],
    categories: ['Global Vendor Sourcing', 'Customs Clearance & Handling', 'Warehouse Inventory Management', 'Supply-Line Cost Auditing'],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'office-supplies',
    title: 'Office Supplies',
    subtitle: 'Everything Your Workspace Needs',
    description: 'A complete catalog of everyday office essentials — stationery, paper products, filing systems, and desk accessories — bulk-sourced and delivered on a reliable schedule to keep every corporate floor running without interruption.',
    iconName: 'Pencil',
    benefits: [
      'Single-vendor convenience covering every stationery and paper need under one account',
      'Bulk-rate pricing on recurring monthly or quarterly office consumable orders',
      'Consistent stock availability through dedicated inventory reservation for corporate clients',
      'Branded stationery options available for corporate identity and onboarding kits'
    ],
    process: [
      { step: '01', title: 'Consumption Audit', desc: 'Review your floor-by-floor usage patterns and recurring order history.' },
      { step: '02', title: 'Catalog Selection', desc: 'Pick from our standing stock of paper, writing, and filing essentials.' },
      { step: '03', title: 'Bulk Packing', desc: 'Consolidate items into department-wise or floor-wise labeled cartons.' },
      { step: '04', title: 'Scheduled Restocking', desc: 'Set up recurring delivery cycles so supplies never run short.' }
    ],
    categories: ['Stationery & Writing Instruments', 'Printing & Copy Papers', 'Filing & Document Organization', 'Desk & Workstation Accessories', 'Notebooks, Diaries & Pads'],
    image: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&q=80&w=800'
  }
];

export const CORE_VALUES = [
  {
    id: 'reliability',
    title: 'Reliability',
    bullets: [
      'CERTIFIED PRODUCTS: Tested strictly under mechanical and electrical stress',
      'TRUSTED MANUFACTURERS: Partners holding certified quality ISO marks'
    ],
    description: 'To operate with absolute structural clarity, providing a bedrock of trust where every component behaves exactly as expected.',
    icon: 'ShieldCheck'
  },
  {
    id: 'efficiency',
    title: 'Efficiency',
    bullets: [
      'TIMELY DELIVERY: Logistics systems designed to bypass cargo blockages',
      'SEAMLESS OPERATIONS: Friction-free communication from quote to receipt'
    ],
    description: 'Respecting corporate schedules by designing procurement routes that minimize administrative strain and maximize speed.',
    icon: 'Gauge'
  },
  {
    id: 'excellence',
    title: 'Excellence',
    bullets: [
      'QUALITY ASSURANCE: Spot checks on every dispatch cluster leaving storage',
      'CUSTOMER SATISFACTION: Dedicated single-point-of-contact account managers'
    ],
    description: 'Rejecting average benchmarks, continually polishing our materials, processes, and service delivery to lead global norms.',
    icon: 'Award'
  },
  {
    id: 'integrity',
    title: 'Integrity',
    bullets: [
      'HONEST CLIENT COMMUNICATION: Absolute material data and timeline honesty',
      'ETHICAL BUSINESS PRACTICES: Full legal, statutory, and trade compliance'
    ],
    description: 'Building relations that outlast short-term deals by speaking with transparent numbers and honoring every written promise.',
    icon: 'Scale'
  }
];

export const INDUSTRIES = [
  {
    id: 'corporate',
    name: 'Corporate Sector',
    desc: 'Bespoke stationery schedules, custom employee gift arrays, brand uniform design, multi-floor air systems, and unified logistics.',
    icon: 'Building2',
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'government',
    name: 'Government Organizations',
    desc: 'Fully compliant tenders, structured general order supplies, robust bulk hardware, and secure administrative stationery.',
    icon: 'Landmark',
    image: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'education',
    name: 'Educational Institutions',
    desc: 'Heavy printing of custom test sheets and books, school uniform supply chains, student promotional bundles, and HVAC setups.',
    icon: 'GraduationCap',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'healthcare',
    name: 'Healthcare Sector',
    desc: 'High-density sterile scrubs, professional lab coats, dust-resistant HEPA filtration devices, and specialized facility hardware.',
    icon: 'Activity',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing Industry',
    desc: 'Expedited supply of heavy pressure gauges, pneumatic controls, high-density gaskets, worker gear, and safety apparel.',
    icon: 'Factory',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'retail',
    name: 'Retail Businesses',
    desc: 'Custom retail crew visual attire, event promotional giveaways, high-volume flyers, onsite banners, and local store setups.',
    icon: 'ShoppingBag',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=600'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'Aviation Apparel Sourcing Rollout',
    client: 'Gerry\'s Visa Services',
    division: 'Textile - Velocity Stitch',
    category: 'Corporate Wardrobe',
    description: 'Manufactured and dispatched over 1,200 units of custom-embroidered, wrinkle-resistant crew shirts, structured trousers, trousers, and custom silk scarves. The fabric was specially tested for continuous wearing comfort under dry aviation cabin atmospheric constraints.',
    status: 'Completed & Delivered',
    imageUrl: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&q=80&w=600',
    year: '2025',
    metrics: { label: 'Units Delivered', value: '1,200+' }
  },
  {
    id: 'proj-2',
    title: 'Manufacturing Facility Electrical Retrofit',
    client: 'Orient Energy Systems',
    division: 'Electrical & Hardware',
    category: 'Power Systems',
    description: 'Sourced and deployed heavy-grade primary power distribution systems, low-impedance copper busbars, 630A air circuit breakers, and dust-retardant industrial cabling to support localized generator grids.',
    status: 'Completed',
    imageUrl: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=600',
    year: '2025',
    metrics: { label: 'Line Resilience Increase', value: '100%' }
  },
  {
    id: 'proj-3',
    title: 'Annual Corporate Conclave Branding',
    client: 'Costa Coffee (Karachi Region)',
    division: 'Event Branding & Marketing',
    category: 'Space Experience',
    description: 'Designed and installed 3D structural backdrops, entrance routes, custom promotional standees, branded paper cups, local apparel, and premium onsite photo-walls utilizing glare-free matte stretch fabrics.',
    status: 'Completed',
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=600',
    year: '2026',
    metrics: { label: 'Onsite Brand Footprint', value: '25,000 sq.ft' }
  },
  {
    id: 'proj-4',
    title: 'Commercial HVAC Ducts & Climate Audit',
    client: 'Dupak Tameer Limited',
    division: 'HVAC Solutions',
    category: 'Climate Engineering',
    description: 'Engineered a highly precise central AC duct layout coupled with smart variable-refrigerant controllers. Cut ambient facility energy wastage and stabilized air delivery across 4 major executive tower floors.',
    status: 'Completed',
    imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600',
    year: '2025',
    metrics: { label: 'Energy Saved Annually', value: '22%' }
  },
  {
    id: 'proj-5',
    title: 'Annual Holiday Bespoke Milestone Giveaway',
    client: 'Artistic Milliners',
    division: 'Promotional Giveaways',
    category: 'Corporate Gifting',
    description: 'Assembled, laser-etched, and dispatched 850 customized luxury faux-leather boxes enclosing high-grade thermo flasks, custom diaries, sand-filled hourglasses, and artisan sweets.',
    status: 'Delivered',
    imageUrl: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=600',
    year: '2025',
    metrics: { label: 'Recipient Satisfaction', value: '99.4%' }
  },
  {
    id: 'proj-6',
    title: 'Heavy Industry Hydraulic Instruments Sourcing',
    client: 'Velosi Engineering Group',
    division: 'Industrial Supplies',
    category: 'Machinery Procure',
    description: 'Sourced complex heavy pressure transmitters, multi-fluid flow meters, and anti-corrosive stainless steel valve assemblies certified for continuous high-salinity marine air environments.',
    status: 'Completed',
    imageUrl: 'https://images.unsplash.com/photo-1694532438941-06bb0d95dae5?auto=format&fit=crop&q=80&w=600',
    year: '2026',
    metrics: { label: 'Mean Sourcing Leadtime', value: '14 Days' }
  }
];

export const TESTIMONIALS = [
  {
    id: 't-1',
    quote: 'Velocity Supplies has fundamentally transformed our procurement experience. When we needed over a thousand uniforms tailored and delivered across multiple regions in less than a month, they did it with zero fabric variations or size errors. Outstanding communication.',
    author: 'Majid Khan',
    role: 'Head of Operations',
    company: 'Gerry\'s Visa Services'
  },
  {
    id: 't-2',
    quote: 'Sourcing industrial-grade electronic panels and circuit breakers used to take months of OEM deliberation. Velocity negotiated factory slots, oversaw chemical and thermal testing, and imported materials directly to our plant in record time. A partner we trust implicitly.',
    author: 'Engr. Tariq Razzaq',
    role: 'Director of Capital Projects',
    company: 'Orient Energy Systems (Pvt.) Ltd.'
  },
  {
    id: 't-3',
    quote: 'Our regional corporate conclaves require high-fidelity imagery and immaculate spatial setup. Velocity Stitch and branding services handled all on-site vinyl backdrops, sound stage alignments, and customized giveaways wonderfully. Zero stress for our internal event committees.',
    author: 'Saman Saeed',
    role: 'Regional Marketing Manager',
    company: 'Costa Coffee'
  }
];

export const BLOGS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'Cracking the Code of Complex Corporate Supply Chains in 2026',
    excerpt: 'How modern B2B general order partners utilize verified OEM grids and local hub strategies to guarantee sub-14-day delivery SLAs despite global port backlogs.',
    content: `In the modern B2B climate, supply chains have shifted from simple administrative pipelines into critical strategic battlegrounds. A single delay in sourcing a custom HVAC pressure valve or corporate safety uniform batch can cause severe operational friction. For top-tier multinational entities and state agencies, localized procurement models hold the key to long-term operational resilience.\n\n### The Vulnerability of Direct OEM Dealing\n\nMany businesses mistakenly believe that bypass procurement directly from overseas OEMs is the most cost-effective path. However, when complex customs clearances, local standards verification, and small-batch custom requests come into play, individual corporate accounts are often side-lined. This results in standard delivery delays of 60 to 90 days.\n\n### The General Order Supplier as a Buffer Block\n\nGeneral order partners like **Velocity Supplies** resolve this critical bottleneck by establishing pre-negotiated, bonded cargo slots with certified manufacturers. By consolidating diverse requirements from electrical switchgears to high-risk uniforms, order volumes are aggregated. This ensures:\n1. Preferred assembly scheduling in OEM factories.\n2. Automated shipping priorities at high-congestion regional ports.\n3. Frictionless, audited customs clearings managed under pre-filed trade certificates.\n\n### Standardizing Quality Diagnostics\n\nSpeed is meaningless without precise safety. General order experts carry out rigorous on-site inspection protocols covering chemical yarn consistency, tension resilience, and insulation testing. By inspecting before goods cross the state borders, you completely eliminate the cost and stress of international returns. In 2026, trust belongs to suppliers who back their deliveries with physical testing certificates and firm delivery SLAs.`,
    category: 'Procurement',
    author: {
      name: 'Hassan Jahangir',
      role: 'Sourcing Strategist',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100'
    },
    date: 'June 05, 2026',
    readTime: '6 min read',
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600',
    tags: ['Sourcing', 'Logistics', 'Industry Insights']
  },
  {
    id: 'blog-2',
    title: 'Uniform Design as a Primary Anchor for Corporate Trust',
    excerpt: 'Beyond basic dress codes, high-grade uniforms designed by specialized stitches communicate professional competence, boost worker pride, and guard spatial hygiene.',
    content: `When a customer steps into a commercial facility, airline cabin, or premium hotel, they make micro-judgments within the first seven seconds. The first asset they perceive is not the wall treatment or the corporate brochure; it is the uniform worn by your front-line representatives. Under our **Velocity Stitch** division, we analyze how professional design influences B2B credibility.\n\n### Color Sensation and Corporate Harmony\n\nIn banking or aviation sectors, deep blues, dark purples, and high-fidelity charcoal greys act as immediate visual anchors for trust and reliability. However, matching these colors across separate fiber materials is incredibly complex. A polyester vest, cotton shirt, and wool trouser might appear perfectly identical under store incandescent bulbs, but change color completely under sunlight (a phenomenon known as metamerism). Highly advanced corporate printing and dye facilities guarantee absolute color fidelity under all spectrums.\n\n### Ergonomic Life Ratings\n\nCorporate staff in retail or healthcare execute wide physical movements daily. High-strain points around armpits, pockets, and crotch joints require specialized overlapping double-stitch patterns. Using breathable, moisture-wicking synthetic long-weave yarn prevents wrinkling and bad odors over 12-hour shifts. Investing in tailored uniform lines directly reduces operational replacement budgets by up to 35% annually, proving that durability and quality are always the best economic paths.`,
    category: 'Branding',
    author: {
      name: 'Aisha Malik',
      role: 'Lead Designer, Velocity Stitch',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100'
    },
    date: 'May 28, 2026',
    readTime: '4 min read',
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=600',
    tags: ['Corporate Wear', 'Aviation Stitch', 'Branding']
  },
  {
    id: 'blog-3',
    title: 'The Silent Energy Vampire: Optimizing Commercial HVAC Comfort',
    excerpt: 'An inside engineering look at how dust particulate blockages and outdated duct routers hike facility power bills by up to 40% and how smart maintenance fixes it.',
    content: `A malfunctioning central climate system is more than just an employee comfort issue; it is a financial drain. In large corporate offices, HVAC systems account for up to 48% of the total monthly electricity bill. Simple neglect of duct pressure balance and air bypass configurations forces cooling compressors to labor twice as hard.\n\n### Airflow Resistance and HEPA Hazards\n\nIn dust-heavy urban environments, particulate matter quickly builds up inside air filtration grids and custom duct turns. When resistance rises, the electric motors driving the scroll blowers must spin at higher frequencies to maintain static volume pressure. If your facility hasn't undergone an airflow volume diagnostic in the past twelve months, you are likely wasting thousands of kilowatt-hours on useless physical resistance.\n\n### Dynamic VRF Sourcing and the Modern Climate\n\nDeploying smart Variable Refrigerant Flow (VRF) controllers represents the gold standard in HVAC upgrades. Instead of running a compressor on full throttle and shutting it off repeatedly, VRF adjusts speed in fluid real-time based on actual volume requirements. At **Velocity Supplies**, we help facilities transition into automated zonal scheduling, pairing high-quality thermal sensors with custom air duct seals. Operational excellence is silent, comfortable, and visible on the bottom line.`,
    category: 'HVAC',
    author: {
      name: 'Engr. Kamran Shah',
      role: 'HVAC System Specialist',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=100'
    },
    date: 'May 14, 2026',
    readTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1635604866833-70844856de75?auto=format&fit=crop&q=80&w=600',
    tags: ['Energy Efficiency', 'HVAC Design', 'Engineering']
  }
];

export const TEAM_MEMBERS = [
  {
    name: 'M. Hassan Jahangir',
    role: 'Managing Director & Strategic Sourcing Head',
    desc: 'Oversees global OEM agreements, trade compliance, and multi-sector corporate relations spanning Karachi and international shipping lines.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300'
  },
  {
    name: 'Engr. Kamran Shah',
    role: 'Chief of Technical Sourcing & HVAC Engineering',
    desc: 'Directs specialized industrial hardware sourcing, flow dynamics audits, and on-site mechanical and electrical design validation.',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=300'
  },
  {
    name: 'Aisha Malik',
    role: 'Director of Design & Production (Velocity Stitch)',
    desc: 'Directs uniform fabric selection, custom sizing systems, and pattern engineering for commercial aviation and hospital apparel.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300'
  },
  {
    name: 'Farhan Sheikh',
    role: 'Head of Logistics & Warehouse Distribution',
    desc: 'Ensures our 24/7 delivery commitments are met through direct management of bonded transit networks, vehicle dispatch, and fast customs processing.',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300'
  }
];

export const OFFICE_CONTACT_INFO = {
  phone: '+92 333 4613999',
  salesEmail: 'sales@velocitysupplies.pk',
  infoEmail: 'info@velocitysupplies.pk',
  address: 'Plot No #191 J Block 02 P.E.C.H.S, Karachi, Pakistan',
  website: 'www.velocitysupplies.pk',
  hours: 'Monday – Saturday: 09:00 AM – 06:00 PM (Closed on Sundays)',
  googleMapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.907997645164!2d67.0620853!3d24.867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33ee2a90038cb%3A0xe6bf44b4807a9775!2sP.E.C.H.S.%20Block%202%20PECHS%2C%20Karachi%20City%2C%20Sindh!5e0!3m2!1sen!2spk!4v1717900000000!5m2!1sen!2spk'
};
