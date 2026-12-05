export type Company = {
  id: string;
  name: string;
  short: string;
  country: string;
  region: 'Asia' | 'Europe' | 'Americas';
  mark: string;
  focus: string;
  bio: string;
  role: string;
};

export type Project = {
  id: string;
  title: string;
  company: string;
  subcontractor?: string;
  sector: 'Bridges' | 'Tunnels' | 'Buildings' | 'Airports' | 'Rail' | 'Highways' | 'Energy';
  region: 'Asia' | 'Europe' | 'Americas';
  place: string;
  status: string;
  image: string;
  alt: string;
  deck: string;
  facts: [string, string][];
  intro: string;
  sections: [string, string][];
};

export type Story = {
  id: string;
  company: string;
  project: string;
  date: string;
  tag: string;
  type: 'News' | 'Plans';
  title: string;
  deck: string;
  body: string;
  outlook: string;
};

export type PhotographyCredit = {
  id: string;
  image: string;
  title: string;
  credit: string;
  originalUrl?: string;
  licenseName?: string;
  licenseUrl?: string;
};

export const HOME_SECTORS = [
  'Editor’s picks',
  'Bridges',
  'Tunnels',
  'Buildings',
  'Airports',
  'Rail',
  'Highways',
  'Energy',
] as const;

export const PROJECT_SECTORS = [
  'All sectors',
  'Bridges',
  'Tunnels',
  'Buildings',
  'Airports',
  'Rail',
  'Highways',
  'Energy',
] as const;

export const REGIONS = ['All regions', 'Asia', 'Europe', 'Americas'] as const;

export const NEWS_TYPES = ['All updates', 'News', 'Plans'] as const;

export const HOME_PICKED_IDS = ['fehmarnbelt', 'salesforce-tower', 'laguardia'] as const;

export const companies: Company[] = [
  {
    id: 'lt',
    name: 'Larsen & Toubro',
    short: 'L&T',
    country: 'India',
    region: 'Asia',
    mark: 'L&T',
    focus: 'Marine works & infrastructure',
    bio: 'India’s Larsen & Toubro builds across transport, energy and the built environment. Its work on Mumbai’s sea bridge and Bengaluru’s airport puts two very different construction challenges in view.',
    role: 'On Atal Setu, L&T shared responsibility for the Sewri-side marine works with IHI and separately delivered the land approach in Package 3.',
  },
  {
    id: 'vinci',
    name: 'VINCI',
    short: 'VINCI',
    country: 'France',
    region: 'Europe',
    mark: 'VI',
    focus: 'Civil engineering & transport',
    bio: 'French construction and concessions group VINCI participates in the international consortium building the Fehmarnbelt crossing between Denmark and Germany.',
    role: 'VINCI Construction Grands Projets and Soletanche Bachy International are members of Femern Link Contractors, the consortium responsible for designing and building the immersed tunnel.',
  },
  {
    id: 'webuild',
    name: 'Webuild',
    short: 'Webuild',
    country: 'Italy',
    region: 'Europe',
    mark: 'W',
    focus: 'Railways & underground works',
    bio: 'Italian construction group Webuild leads the Mules 2–3 consortium on the Italian side of the Brenner Base Tunnel. The project connects its tunnelling work with separate contracts across the Austrian border.',
    role: 'The Mules 2–3 package covers the drive towards the border from Italy. BBT SE is the client coordinating the wider binational railway.',
  },
  {
    id: 'clark',
    name: 'Clark Construction',
    short: 'Clark',
    country: 'United States',
    region: 'Americas',
    mark: 'CC',
    focus: 'High-rise buildings & civic works',
    bio: 'US general contractor Clark Construction delivers tall commercial towers, sports venues, transit hubs and public buildings across North America, including San Francisco’s Salesforce Tower.',
    role: 'Clark Construction built Salesforce Tower in a joint venture with Hathaway Dinwiddie for developers Boston Properties and Hines.',
  },
  {
    id: 'skanska',
    name: 'Skanska',
    short: 'Skanska',
    country: 'Sweden',
    region: 'Europe',
    mark: 'SK',
    focus: 'Airports & urban infrastructure',
    bio: 'Swedish contractor Skanska works on transport and civic infrastructure in Europe and the United States. At LaGuardia, its US business helped deliver a terminal inside an operating airport.',
    role: 'Skanska led the Skanska–Walsh design-build joint venture on Terminal B as part of the LaGuardia Gateway Partners redevelopment.',
  },
  {
    id: 'bechtel',
    name: 'Bechtel',
    short: 'Bechtel',
    country: 'United States',
    region: 'Americas',
    mark: 'BE',
    focus: 'Project delivery & infrastructure',
    bio: 'US engineering and construction company Bechtel led the delivery partner team on the central section of London’s Elizabeth line, coordinating contracts in a densely built city.',
    role: 'Its team supported management and integration of the central section. The programme also relied on Network Rail’s work on the surface routes and a wider group of delivery partners.',
  },
];

export const projects: Project[] = [
  {
    id: 'atal-setu',
    title: 'Atal Setu',
    company: 'lt',
    sector: 'Bridges',
    region: 'Asia',
    place: 'Mumbai, India',
    status: 'In operation',
    image: 'atal.webp',
    alt: 'Atal Setu crossing Mumbai Harbour',
    deck: 'How long steel spans kept Mumbai’s shipping channels open beneath a 21.8 km sea crossing.',
    facts: [
      ['Length', '21.8 km'],
      ['Over water', '16.5 km'],
      ['Opened', 'January 2024'],
    ],
    intro: 'Atal Setu links Sewri in Mumbai with the mainland at Nhava Sheva. The six-lane crossing opened to the public in January 2024. Most of its route crosses water, including channels used by large ships.',
    sections: [
      [
        'The engineering decision',
        'The navigation channels set the terms of the design. Lightweight, rib-stiffened steel decks could span up to 180 metres, leaving wider gaps between piers where ships needed room. Fabricating large sections ashore shifted a share of the work away from the water.',
      ],
      [
        'Who delivered it',
        'L&T and Japan’s IHI took on the 10.38 km Sewri-side package. L&T separately won the 3.6 km land-side package. MMRDA acted as the project authority for the full crossing.',
      ],
      [
        'Our assessment',
        'The steel deck earns its place where marine traffic limits the number of piers. The trade-off came during installation. Crews had to move and place very large fabricated sections offshore. The strongest lesson for other harbour crossings is to design the lift, the shipping channel and the finished span together.',
      ],
    ],
  },
  {
    id: 'fehmarnbelt',
    title: 'Fehmarnbelt Tunnel',
    company: 'vinci',
    sector: 'Tunnels',
    region: 'Europe',
    place: 'Denmark & Germany',
    status: 'Under construction',
    image: 'fehmarn.webp',
    alt: 'Construction at the Fehmarnbelt tunnel site',
    deck: 'A seabed crossing built one concrete element at a time.',
    facts: [
      ['Length', '18 km'],
      ['Tunnel elements', '89'],
      ['Design', 'Immersed tube'],
    ],
    intro: 'A fixed link between Rødbyhavn and Puttgarden will carry cars and trains beneath the Baltic Sea. Crews cast large concrete sections on land, float them out and lower them into a prepared trench.',
    sections: [
      [
        'The engineering decision',
        'The tunnel combines 79 standard elements with 10 special ones. Repetition allows much of the work to happen in a factory. The challenge shifts to connecting heavy sections accurately and maintaining a seal at every joint.',
      ],
      [
        'Who is building it',
        'VINCI Construction Grands Projets and Soletanche Bachy International belong to the Femern Link Contractors consortium. The project owner reports separately on installation progress, the access routes and the opening sequence.',
      ],
      [
        'Our assessment',
        'The value of a factory-built tunnel depends on a dependable installation sequence offshore. Damage to a gasket disrupted that sequence in November 2026. The owner’s plan to open the road first also shows how the railway approaches can shape the benefits of the whole link.',
      ],
    ],
  },
  {
    id: 'salesforce-tower',
    title: 'Salesforce Tower',
    company: 'clark',
    sector: 'Buildings',
    region: 'Americas',
    place: 'San Francisco, United States',
    status: 'In operation',
    image: 'salesforce-tower.jpg',
    alt: 'Salesforce Tower rising above downtown San Francisco',
    deck: 'Deep bedrock barrettes and a climbing concrete core behind a 326-metre tower.',
    facts: [
      ['Height', '326 m'],
      ['Completed', '2018'],
      ['Architect', 'Pelli Clarke Pelli'],
    ],
    intro: 'Salesforce Tower rises 61 storeys above downtown San Francisco. Much of the engineering that stabilizes the supertall office tower lies in its central concrete core and deep foundation elements below Market Street.',
    sections: [
      [
        'Anchoring into bedrock',
        'Downtown San Francisco sits over bay mud, sand and weak upper rock. Rather than relying on shallow footings, crews excavated 42 rectangular load-bearing elements up to 94 metres deep into solid bedrock and capped them with a thick reinforced concrete mat.',
      ],
      [
        'Who delivered it',
        'Developers Boston Properties and Hines commissioned the tower, Pelli Clarke Pelli designed it, and a Clark Construction and Hathaway Dinwiddie joint venture built it between 2013 and 2018.',
      ],
      [
        'Our assessment',
        'Salesforce Tower shows how geotechnical constraints shape supertall construction in seismic zones. Anchoring the foundation into bedrock and pairing it with a rigid central shear-wall core gave the slender tower its lateral stiffness before the steel frame rose around it.',
      ],
    ],
  },
  {
    id: 'laguardia',
    title: 'LaGuardia Terminal B',
    company: 'skanska',
    sector: 'Airports',
    region: 'Americas',
    place: 'New York, United States',
    status: 'In operation',
    image: 'laguardia.jpg',
    alt: 'Passengers and glass curtain walls inside LaGuardia Terminal B',
    deck: 'Two pedestrian bridges made room for aircraft and a working airport.',
    facts: [
      ['Gates', '35'],
      ['Redevelopment', 'US$4 billion'],
      ['Completed', '2022'],
    ],
    intro: 'Terminal B had to be rebuilt while passengers and aircraft continued to use LaGuardia. A pair of elevated pedestrian bridges connects the main building to the concourses, leaving routes for aircraft underneath.',
    sections: [
      [
        'Building around live operations',
        'A terminal cannot be replaced all at once while the old gates remain in use. The layout allowed work to progress in stages, and the bridges gave passengers a route above taxiing aircraft.',
      ],
      [
        'Who delivered it',
        'Skanska led a design-build joint venture with Walsh in the LaGuardia Gateway Partners programme. The Port Authority is the public airport owner.',
      ],
      [
        'Our assessment',
        'The bridges do two jobs. They connect people to gates and free space for aircraft movements on a constrained site. Their lasting value is the way the geometry supports everyday operations after solving a difficult construction sequence.',
      ],
    ],
  },
  {
    id: 'brenner',
    title: 'Brenner Base Tunnel',
    company: 'webuild',
    sector: 'Tunnels',
    region: 'Europe',
    place: 'Austria & Italy',
    status: 'Under construction',
    image: 'brenner.webp',
    alt: 'Underground works for the Brenner Base Tunnel',
    deck: 'Meeting underneath the Alps, across two countries and construction methods.',
    facts: [
      ['Route with bypass', '64 km'],
      ['Border breakthrough', 'July 2026'],
      ['Use', 'Passenger & freight rail'],
    ],
    intro: 'The Brenner Base Tunnel is being built as a lower railway crossing of the Alps. Its connection to the existing Innsbruck bypass will form a 64 km underground route.',
    sections: [
      [
        'At the border',
        'The Italian and Austrian main bores met in July 2026. Tunnel boring machines approaching from the Italian side met works excavated by drilling and blasting on the Austrian side.',
      ],
      [
        'Who is building it',
        'The Webuild-led consortium worked on the Italian Mules 2–3 lot. BBT SE oversees the wider project, including the separate Austrian lot where the last mechanised excavation drive finished in November 2026.',
      ],
      [
        'Our assessment',
        'The border breakthrough resolved a difficult interface between teams, survey systems and excavation methods. The next tests are different. A continuous bore still needs railway systems and commissioning before passengers and freight can use it.',
      ],
    ],
  },
  {
    id: 'elizabeth-line',
    title: 'Elizabeth Line',
    company: 'bechtel',
    sector: 'Rail',
    region: 'Europe',
    place: 'London, United Kingdom',
    status: 'In operation',
    image: 'elizabeth-line.jpg',
    alt: 'Farringdon Elizabeth line platform with curved tunnel lining',
    deck: 'What London’s cross-city railway reveals about integrating complex systems.',
    facts: [
      ['New tunnels', '42 km'],
      ['New stations', '10'],
      ['Central section opened', 'May 2022'],
    ],
    intro: 'The Elizabeth line connected new tunnels under central London with existing rail corridors to the east and west. Its central section opened to passengers on 24 May 2022.',
    sections: [
      [
        'Joining the pieces',
        'New stations and tunnels were the most visible works. Train, signalling and station systems also had to work together across the boundary between the new infrastructure and the existing network.',
      ],
      [
        'Who delivered it',
        'Bechtel led the project delivery partner for the central section. Crossrail Ltd oversaw the programme, with other contractors and infrastructure managers responsible for individual packages and surface routes.',
      ],
      [
        'Our assessment',
        'Crossrail illustrates the gap between finishing individual packages and opening a railway. Parliamentary scrutiny of the missed opening date identified the difficulty of completing and testing integrated systems. A credible programme needs time for that work after the major civil structures are in place.',
      ],
    ],
  },
  {
    id: 'bharatmala',
    title: 'Bharatmala Pariyojana Highway Network',
    company: 'lt',
    subcontractor: 'clark',
    sector: 'Highways',
    region: 'Asia',
    place: 'Pan-India corridors',
    status: 'In operation & expansion',
    image: 'bharatmala.jpg',
    alt: 'Multi-lane expressway interchange along India’s Bharatmala corridor',
    deck: 'Linking economic corridors, feeder routes and expressways across a 34,800 km national programme.',
    facts: [
      ['Phase-I target', '34,800 km'],
      ['Authority', 'NHAI & NHIDCL'],
      ['Models', 'HAM, EPC & BOT'],
    ],
    intro: 'Bharatmala Pariyojana is India’s flagship national highway programme designed to speed up freight and passenger movement across economic corridors, border links and port approaches.',
    sections: [
      [
        'The engineering decision',
        'Corridor packages combine access-controlled greenfield expressways with multi-lane widening and grade-separated interchanges. Standardizing precast box culverts, flyover spans and pavement specs lets multiple EPC and Hybrid Annuity teams build concurrently across states.',
      ],
      [
        'Who delivered it',
        'National Highways Authority of India (NHAI) oversees the programme alongside major civil contractors including Larsen & Toubro, Dilip Buildcon and IRB Infrastructure, with Clark Construction supporting specialized structural and interchange subcontract packages.',
      ],
      [
        'Our assessment',
        'A corridor programme at this scale lives or dies on land readiness and utility shifting ahead of paving. Where right-of-way is cleared continuously, mechanized concrete and asphalt spreads maintain high daily lane-kilometre output.',
      ],
    ],
  },
  {
    id: 'jamnagar-refinery',
    title: 'Reliance Jamnagar Refinery Expansion',
    company: 'bechtel',
    subcontractor: 'clark',
    sector: 'Energy',
    region: 'Asia',
    place: 'Jamnagar, India',
    status: 'In operation',
    image: 'jamnagar-refinery.jpg',
    alt: 'Distillation towers and process piping at the Jamnagar refinery complex',
    deck: 'Expanding the world’s largest refining hub with deep petrochemical integration and gasification.',
    facts: [
      ['Complex capacity', '1.24M bpd'],
      ['J3 ethylene cracker', '1.5 MMTPA'],
      ['Location', 'Jamnagar, Gujarat'],
    ],
    intro: 'Reliance Industries expanded its Jamnagar complex through consecutive mega-programmes—doubling crude export capacity before adding the J3 refinery off-gas cracker and pet-coke gasification complex.',
    sections: [
      [
        'Integrating downstream units',
        'Rather than venting off-gases or shipping raw petroleum coke, the J3 expansion routes refinery by-products into an integrated petrochemical cracker and syngas complex, lowering feedstock volatility and powering utilities on site.',
      ],
      [
        'Who delivered it',
        'Bechtel served as overall engineering, procurement and construction management contractor across major refining phases alongside Larsen & Toubro on key J3 process units, with Clark Construction serving as a specialized civil and structural subcontractor.',
      ],
      [
        'Our assessment',
        'Co-locating refining, gasification and polymer trains creates substantial capital efficiency, provided heavy-haul modular fabrication and turnaround tie-ins are sequenced without disrupting live process units.',
      ],
    ],
  },
  {
    id: 'gift-city',
    title: 'Gujarat International Finance Tec-City – GIFT City',
    company: 'lt',
    subcontractor: 'clark',
    sector: 'Buildings',
    region: 'Asia',
    place: 'Gandhinagar, India',
    status: 'In operation & expansion',
    image: 'gift-city.jpg',
    alt: 'Commercial high-rise towers and landscaped boulevard at GIFT City in Gandhinagar',
    deck: 'India’s first operational International Financial Services Centre built around underground utility corridors.',
    facts: [
      ['District towers', 'GIFT One & Two (122 m)'],
      ['Core systems', 'Utility tunnel & district cooling'],
      ['Location', 'Gandhinagar, Gujarat'],
    ],
    intro: 'Positioned between Ahmedabad and Gandhinagar along the Sabarmati River, GIFT City combines high-density financial towers with India’s first city-scale International Financial Services Centre.',
    sections: [
      [
        'Building utilities below grade',
        'Instead of burying separate trenches under streets, GIFT City routes power, chilled water, telecom fibre and automated pneumatic waste collection through walk-in underground utility tunnels, avoiding future road excavations.',
      ],
      [
        'Who delivered it',
        'Larsen & Toubro design-built the flagship 122-metre GIFT One tower and core civil works alongside wider commercial packages involving Shapoorji Pallonji, with Clark Construction supporting high-rise structural and building-envelope subcontracting.',
      ],
      [
        'Our assessment',
        'Front-loading district cooling and shared utility tunnels raises upfront civil cost, yet pays off rapidly as new financial and technology towers plug directly into pre-built capacity without tearing up finished boulevards.',
      ],
    ],
  },
];

export const stories: Story[] = [
  {
    id: 'bengaluru-expansion',
    company: 'lt',
    project: 'atal-setu',
    date: '2026-12-02',
    tag: 'Contract award',
    type: 'Plans',
    title: 'L&T wins Bengaluru airport expansion contract',
    deck: 'Phase II of Terminal 2 will extend both the passenger building and the airside infrastructure.',
    body: 'Bangalore International Airport Limited has awarded L&T the next phase of Terminal 2 at Kempegowda International Airport. L&T’s scope covers structures, interiors, airport systems and apron infrastructure.',
    outlook: 'The expansion targets annual capacity of 45 million passengers at Terminal 2. That figure describes the planned capacity once the expansion is delivered.',
  },
  {
    id: 'brenner-final-drive',
    company: 'webuild',
    project: 'brenner',
    date: '2026-11-24',
    tag: 'Project milestone',
    type: 'News',
    title: 'Brenner’s final tunnel boring machine completes its drive',
    deck: 'The last mechanised drive ends on the Austrian side of the Alpine railway.',
    body: 'Project owner BBT SE reported that Olga completed a 7.6 km drive in the Austrian Pfons–Brenner lot. The breakthrough marked the end of mechanised excavation across the Brenner Base Tunnel project.',
    outlook: 'Fitting out the railway remains a separate stage. Webuild’s Mules 2–3 consortium worked on the Italian side of this cross-border programme.',
  },
  {
    id: 'fehmarnbelt-joint',
    company: 'vinci',
    project: 'fehmarnbelt',
    date: '2026-11-13',
    tag: 'Site update',
    type: 'News',
    title: 'Fehmarnbelt delays its first special-element installation',
    deck: 'Damage to a joint seal changed the planned installation sequence.',
    body: 'Femern Link Contractors found damage to a rubber gasket on the section that would receive the first special element. The owner announced a postponement on 13 November.',
    outlook: 'At the time of the announcement, the owner tied the next immersion to a completed repair and suitable offshore weather.',
  },
  {
    id: 'fort-meade-cyber',
    company: 'clark',
    project: 'salesforce-tower',
    date: '2026-09-28',
    tag: 'Contract award',
    type: 'Plans',
    title: 'Clark Construction wins US$121.8m Fort Meade facility contract',
    deck: 'A firm-fixed-price federal award covers a new cybersecurity operations facility in Maryland.',
    body: 'The U.S. Army Corps of Engineers Baltimore District awarded Clark Construction a US$121.78 million contract to build a new cybersecurity operations facility at Fort Meade, Maryland.',
    outlook: 'Under the contract schedule announced in September 2026, work on the Fort Meade facility is slated for completion in September 2029.',
  },
  {
    id: 'east-side-greenway',
    company: 'skanska',
    project: 'laguardia',
    date: '2026-10-21',
    tag: 'Contract award',
    type: 'Plans',
    title: 'Skanska takes on Manhattan’s waterfront greenway link',
    deck: 'A US$163 million design-build contract will extend the route along the East River.',
    body: 'Skanska announced the East Side Greenway 14th Street Connector contract in New York. The planned waterfront connection adds an urban public-space project to its US infrastructure work.',
    outlook: 'The contractor anticipated a groundbreaking in early 2028 and targeted completion in late 2030 when it announced the award.',
  },
  {
    id: 'poland-nuclear',
    company: 'bechtel',
    project: 'elizabeth-line',
    date: '2026-09-23',
    tag: 'Delivery plan',
    type: 'Plans',
    title: 'Commercial terms agreed for Poland’s first nuclear plant',
    deck: 'Bechtel, Westinghouse and PEJ move towards a proposed engineering, procurement and construction contract.',
    body: 'The consortium and Polish developer PEJ announced agreement on the main commercial terms for the proposed contract. The project plans to use Westinghouse AP1000 reactors.',
    outlook: 'In September, the partners targeted year-end for completing detailed negotiations. The announcement marked a step towards a final agreement.',
  },
  {
    id: 'phased-opening',
    company: 'vinci',
    project: 'fehmarnbelt',
    date: '2026-05-17',
    tag: 'Delivery plan',
    type: 'Plans',
    title: 'Fehmarnbelt owner plans a road-first opening',
    deck: 'Road and rail are now on separate opening paths.',
    body: 'Sund & Bælt announced a two-stage plan for the fixed link. The road is planned to enter service first, with trains following once the required rail facilities on the German side are ready.',
    outlook: 'The schedule depends on work inside the tunnel and on the approaches. The owner cited delays to offshore installation and German land facilities.',
  },
];

export const photographyCredits: PhotographyCredit[] = [
  {
    id: 'atal-setu',
    image: 'atal.webp',
    title: 'Atal Setu, Mumbai',
    credit: 'Photographed by Drone Master.',
    originalUrl: 'https://unsplash.com/photos/mH71SDPicoE',
    licenseName: 'Unsplash License',
    licenseUrl: 'https://unsplash.com/license',
  },
  {
    id: 'brenner',
    image: 'brenner.webp',
    title: 'Wolf access tunnel, Brenner Base Tunnel',
    credit: 'Photographed by BBT SE.',
    originalUrl: 'https://commons.wikimedia.org/wiki/File:Brenner_Base_Tunnel_Zufahrtstunnel_Wolf.jpg',
    licenseName: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  {
    id: 'fehmarnbelt',
    image: 'fehmarn.webp',
    title: 'Fehmarnbelt tunnel entrance, Rødbyhavn',
    credit: 'Photographed by M.lundwall.',
    originalUrl: 'https://commons.wikimedia.org/wiki/File:Femeren-tunnel-may-2025.jpg',
    licenseName: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  {
    id: 'salesforce-tower',
    image: 'salesforce-tower.jpg',
    title: 'Salesforce Tower, San Francisco',
    credit: 'Editorial architectural illustration generated for Span Review.',
  },
  {
    id: 'laguardia',
    image: 'laguardia.jpg',
    title: 'Terminal B at LaGuardia Airport, New York',
    credit: 'Photographed by David from Simply Aviation in 2022.',
    originalUrl: 'https://commons.wikimedia.org/wiki/File:Terminal_B_at_LaGuardia_Airport_(1).jpg',
    licenseName: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
  {
    id: 'elizabeth-line',
    image: 'elizabeth-line.jpg',
    title: 'Crossrail platform at Farringdon, London',
    credit: 'Photographed by Tom Page in 2019.',
    originalUrl: 'https://commons.wikimedia.org/wiki/File:Crossrail_platform_at_Farringdon.jpg',
    licenseName: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
  },
  {
    id: 'bharatmala',
    image: 'bharatmala.jpg',
    title: 'Bharatmala Pariyojana Highway Network',
    credit: 'Editorial infrastructure illustration generated for Span Review.',
  },
  {
    id: 'jamnagar-refinery',
    image: 'jamnagar-refinery.jpg',
    title: 'Reliance Jamnagar Refinery Expansion',
    credit: 'Editorial industrial illustration generated for Span Review.',
  },
  {
    id: 'gift-city',
    image: 'gift-city.jpg',
    title: 'Gujarat International Finance Tec-City – GIFT City',
    credit: 'Editorial architectural illustration generated for Span Review.',
  },
];

export const companyById = Object.fromEntries(companies.map((c) => [c.id, c])) as Record<string, Company>;
export const projectById = Object.fromEntries(projects.map((p) => [p.id, p])) as Record<string, Project>;
export const storyById = Object.fromEntries(stories.map((s) => [s.id, s])) as Record<string, Story>;

export function formatDate(value: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(value + 'T12:00:00Z'));
}

