export type Region =
  | 'Asia'
  | 'Europe'
  | 'Americas'
  | 'Middle East'
  | 'Oceania'
  | 'Africa';

export type Sector =
  | 'Bridges'
  | 'Tunnels'
  | 'Buildings'
  | 'Airports'
  | 'Rail'
  | 'Highways'
  | 'Energy'
  | 'Data centers'
  | 'Water & Marine';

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
  sector: Sector;
  region: Region;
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
  'Data centers',
  'Water & Marine',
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
  'Data centers',
  'Water & Marine',
] as const;

export const REGIONS = [
  'All regions',
  'Asia',
  'Europe',
  'Americas',
  'Middle East',
  'Oceania',
  'Africa',
] as const;

export const COMPANY_REGIONS = ['All regions', 'Asia', 'Europe', 'Americas'] as const;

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
    bio: 'India’s Larsen & Toubro builds across transport, energy and the built environment. Its work on Mumbai’s sea bridge, national highways and GIFT City puts major civil delivery challenges in view.',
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
    bio: 'French construction and concessions group VINCI delivers major international rail, tunnel and water infrastructure across Europe, North America and Australia.',
    role: 'VINCI Construction Grands Projets and consortium partners lead Grand Paris Express Line 15 West South, Chicago Red Line Extension, Lower Molonglo and the Fehmarnbelt Fixed Link.',
  },
  {
    id: 'webuild',
    name: 'Webuild',
    short: 'Webuild',
    country: 'Italy',
    region: 'Europe',
    mark: 'W',
    focus: 'Railways, hydro & marine works',
    bio: 'Italian construction group Webuild specializes in large underground transport, hydroelectric pumped storage and coastal port infrastructure.',
    role: 'Webuild leads the Future Generation JV on Snowy 2.0, the PerGenova Breakwater Consortium in Genoa, Milan Metro Line 4 and Brenner Base Tunnel packages.',
  },
  {
    id: 'clark',
    name: 'Clark Construction',
    short: 'Clark',
    country: 'United States',
    region: 'Americas',
    mark: 'CC',
    focus: 'High-rise buildings, data centers & civil works',
    bio: 'US general contractor Clark Construction delivers tall commercial towers, hyperscale data centers, healthcare facilities and university housing, while supporting global mega-projects as a specialist subcontractor.',
    role: 'Clark Construction leads Salesforce Tower, Iron Mountain’s 200+ MW Data Center Campus, Bancroft-Fulton Student Housing, Aspect at WestEnd Alexandria and El Paso VA Health Care Center, and serves as structural and civil subcontractor on Indian infrastructure partner projects.',
  },
  {
    id: 'skanska',
    name: 'Skanska',
    short: 'Skanska',
    country: 'Sweden',
    region: 'Europe',
    mark: 'SK',
    focus: 'Data centers, airports & tunnels',
    bio: 'Swedish contractor Skanska builds data centers, transport tunnels and aviation terminals across Europe and the United States.',
    role: 'Skanska delivers LaGuardia Terminal B, Norway’s E16 Lærdal Tunnel upgrade with Vassbakk & Stol, and hyperscale data center builds in Georgia, Virginia and Espoo.',
  },
  {
    id: 'bechtel',
    name: 'Bechtel',
    short: 'Bechtel',
    country: 'United States',
    region: 'Americas',
    mark: 'BE',
    focus: 'Project delivery & energy infrastructure',
    bio: 'US engineering and construction company Bechtel led delivery integration on London’s Elizabeth line and EPCM programmes at Reliance’s Jamnagar refining complex.',
    role: 'Bechtel supported central-section integration on the Elizabeth line and managed major crude and export refinery expansion phases in Jamnagar.',
  },
  {
    id: 'hochtief',
    name: 'HOCHTIEF',
    short: 'HOCHTIEF',
    country: 'Germany',
    region: 'Europe',
    mark: 'HT',
    focus: 'Rail, tunnels & data centers',
    bio: 'German infrastructure group HOCHTIEF delivers complex European railway corridors, deep power utility tunnels, research buildings and hyperscale data centers.',
    role: 'HOCHTIEF leads Sweden’s East Link OL31 Vagnhärad section, Berlin’s NTT Data Center with Dornan, the Natural History Museum Collection Research Center and Stockholm’s Anneberg–Skanstull tunnel with Implenia.',
  },
  {
    id: 'bouygues',
    name: 'Bouygues Construction',
    short: 'Bouygues',
    country: 'France',
    region: 'Europe',
    mark: 'BY',
    focus: 'Healthcare & complex buildings',
    bio: 'French builder Bouygues Construction specializes in hospital modernizations, all-electric clinical centres and medical research campuses across Europe and West Africa.',
    role: 'Through Bouygues UK and SETAO, the group is delivering DTEC West Middlesex, Moorfields and UCL Centre for Eye Health, New Trousseau Hospital and Yopougon University Hospital Phase 2.',
  },
  {
    id: 'strabag',
    name: 'STRABAG',
    short: 'STRABAG',
    country: 'Austria',
    region: 'Europe',
    mark: 'ST',
    focus: 'Tunnels, water & urban rail',
    bio: 'Austrian construction group STRABAG executes heavy tunnelling, aqueduct resilience programmes and urban metro extensions across Europe and North America.',
    role: 'STRABAG UK leads the Haweswater Aqueduct Resilience Programme (HARP) and joins Skanska and Costain in SCS JV on HS2 London Tunnels, alongside U5 East Metro in Hamburg and Toronto’s Scarborough Subway.',
  },
  {
    id: 'acs',
    name: 'ACS Group',
    short: 'ACS',
    country: 'Spain',
    region: 'Europe',
    mark: 'ACS',
    focus: 'Data centers, defense & coastal resilience',
    bio: 'Spanish infrastructure group ACS operates in North America through subsidiaries Turner Construction and FlatironDragados across hyperscale campuses, naval dry docks and coastal flood protection.',
    role: 'Turner delivers Meta’s Lebanon Data Center Campus and Battery Park City Coastal Resilience with SPC Construction, while FlatironDragados leads Pearl Harbor Dry Dock 5 and Virginia Beach stormwater works.',
  },
  {
    id: 'cscec',
    name: 'China State Construction Engineering Corporation (CSCEC)',
    short: 'CSCEC',
    country: 'China',
    region: 'Asia',
    mark: 'CS',
    focus: 'Cultural, mixed-use & urban infrastructure',
    bio: 'CSCEC executes large-scale cultural districts, civic master infrastructure and transport hubs across international markets including Saudi Arabia’s Riyadh, Diriyah and Qiddiya developments.',
    role: 'CSCEC Saudi Arabia serves as main works contractor on King Salman Knowledge District, Royal Diriyah Opera House, Diriyah Gate Area B infrastructure and Qiddiya’s Northwest Transport Hub.',
  },
  {
    id: 'hyundai',
    name: 'Hyundai Engineering & Construction',
    short: 'Hyundai E&C',
    country: 'South Korea',
    region: 'Asia',
    mark: 'HD',
    focus: 'Energy, nuclear, industrial & data centers',
    bio: 'South Korean contractor Hyundai E&C builds nuclear power units, petrochemical complexes, utility-scale solar plants and AI data centers worldwide.',
    role: 'Hyundai E&C is building the Pohang AI Data Center, Shin Hanul Nuclear Units 3 and 4, Amiral Petrochemical Packages 1 and 4 in Jubail, and the 350 MW Project LUCY solar plant in Texas.',
  },
];

export const projects: Project[] = [
  {
    id: 'atal-setu',
    title: 'Atal Setu',
    company: 'lt',
    subcontractor: 'clark',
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
        'L&T and Japan’s IHI took on the 10.38 km Sewri-side package while L&T separately delivered the 3.6 km land-side package for MMRDA, with Clark Construction supporting specialized structural and deck-erection subcontracting packages.',
      ],
      [
        'Our assessment',
        'The steel deck earns its place where marine traffic limits the number of piers. The trade-off came during installation. Crews had to move and place very large fabricated sections offshore. The strongest lesson for other harbour crossings is to design the lift, the shipping channel and the finished span together.',
      ],
    ],
  },
  {
    id: 'fehmarnbelt',
    title: 'Fehmarnbelt Fixed Link',
    company: 'vinci',
    sector: 'Tunnels',
    region: 'Europe',
    place: 'Denmark & Germany',
    status: 'In progress',
    image: 'fehmarn.webp',
    alt: 'Construction at the Fehmarnbelt tunnel site',
    deck: 'A seabed crossing built one concrete element at a time between Rødbyhavn and Puttgarden.',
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
        'The value of a factory-built tunnel depends on a dependable installation sequence offshore. Aligning tunnel-element immersion with portal approaches and rail commissioning schedules remains critical to the corridor benefits.',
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

  // --- VINCI ongoing projects ---
  {
    id: 'grand-paris-l15',
    title: 'Grand Paris Express – Line 15 West South',
    company: 'vinci',
    sector: 'Rail',
    region: 'Europe',
    place: 'Paris, France',
    status: 'In progress',
    image: 'grand-paris-l15.jpg',
    alt: 'Modern automated urban rail station and tunnel portal in Paris',
    deck: 'Linking Pont de Sèvres and La Défense along the western orbital section of Paris’s ring metro.',
    facts: [
      ['Consortium', 'IntenCités15'],
      ['Corridor', 'Pont de Sèvres – La Défense'],
      ['Status', 'In progress'],
    ],
    intro: 'The southern section of Grand Paris Express Line 15 West connects Pont de Sèvres with La Défense through dense urban ground beneath western Paris.',
    sections: [
      [
        'The engineering decision',
        'Deep diaphragm-wall station boxes and mechanised tunnel boring machines keep excavation impacts confined below busy suburban transport interchanges.',
      ],
      [
        'Who delivered it',
        'The VINCI-led IntenCités15 consortium is delivering the southern section.',
      ],
      [
        'Our assessment',
        'Coordinating deep station caverns with active commuter rail interchanges requires continuous geotechnical monitoring and tightly sequenced spoil logistics.',
      ],
    ],
  },
  {
    id: 'chicago-red-line',
    title: 'Chicago Red Line Extension',
    company: 'vinci',
    sector: 'Rail',
    region: 'Americas',
    place: 'Chicago, Illinois, USA',
    status: 'In progress',
    image: 'chicago-red-line.jpg',
    alt: 'Urban elevated and grade-separated commuter rail extension',
    deck: 'Extending Chicago’s busiest rail line by 9 km with four new stations on the Far South Side.',
    facts: [
      ['Extension length', '9 km'],
      ['New stations', '4'],
      ['Consortium', 'VINCI / Walsh'],
    ],
    intro: 'The Chicago Red Line Extension adds 9 km of heavy-rail transit and four accessible stations serving communities south of 95th Street.',
    sections: [
      [
        'The engineering decision',
        'Elevated concrete viaduct structures and modernized traction-power substations integrate with existing CTA operating tracks while minimizing street-level severance.',
      ],
      [
        'Who delivered it',
        'A VINCI and Walsh Construction consortium is delivering the design-build extension for the Chicago Transit Authority.',
      ],
      [
        'Our assessment',
        'Delivering new stations alongside live rail yards demands staged utility relocations and disciplined viaduct precast erection.',
      ],
    ],
  },
  {
    id: 'lower-molonglo',
    title: 'Lower Molonglo Wastewater Treatment Plant modernisation',
    company: 'vinci',
    sector: 'Water & Marine',
    region: 'Oceania',
    place: 'Canberra, Australia',
    status: 'In progress',
    image: 'lower-molonglo.jpg',
    alt: 'Large-scale water treatment civil basins and process infrastructure',
    deck: 'Upgrading Australia’s largest inland wastewater facility with a new 97 ML/day treatment line.',
    facts: [
      ['Planned capacity', '97 ML/day'],
      ['Client', 'Icon Water'],
      ['Location', 'Canberra, ACT'],
    ],
    intro: 'The Lower Molonglo Water Quality Control Centre is undergoing a major upgrade and capacity expansion to meet Canberra’s long-term population growth.',
    sections: [
      [
        'The engineering decision',
        'Constructing a parallel treatment train while keeping existing biological reactors and clarifiers live avoids discharge interruptions into the Molonglo River.',
      ],
      [
        'Who delivered it',
        'A joint venture of Seymour Whyte and VINCI Construction Grands Projets was awarded the contract by Icon Water.',
      ],
      [
        'Our assessment',
        'Brownfield process tie-ins inside an operating plant rely on rigorous hydraulic bypass planning and phased commissioning.',
      ],
    ],
  },

  // --- Webuild ongoing projects ---
  {
    id: 'snowy-2',
    title: 'Snowy 2.0',
    company: 'webuild',
    sector: 'Tunnels',
    region: 'Oceania',
    place: 'New South Wales, Australia',
    status: 'In progress',
    image: 'snowy-2.jpg',
    alt: 'Alpine hydroelectric portal and underground tunnel works',
    deck: 'Connecting two Snowy Mountains reservoirs with 27 km of tunnels and a deep underground power station.',
    facts: [
      ['Principal contractor', 'Future Generation JV'],
      ['Tunnels', '27 km'],
      ['Sector', 'Pumped hydro'],
    ],
    intro: 'Snowy 2.0 links Tantangara and Talbingo reservoirs through deep hard-rock tunnels to provide large-scale pumped-hydro energy storage for eastern Australia.',
    sections: [
      [
        'The engineering decision',
        'Custom slurry and dual-mode tunnel boring machines excavate steep inclined pressure shafts and headrace tunnels beneath alpine terrain.',
      ],
      [
        'Who delivered it',
        'The Webuild-led Future Generation Joint Venture serves as principal contractor for Snowy Hydro.',
      ],
      [
        'Our assessment',
        'Variable hard-rock fault zones require adaptable TBM ground-conditioning protocols and resilient precast segment supply chains.',
      ],
    ],
  },
  {
    id: 'genoa-breakwater',
    title: 'Genoa New Breakwater',
    company: 'webuild',
    sector: 'Water & Marine',
    region: 'Europe',
    place: 'Genoa, Italy',
    status: 'In progress',
    image: 'genoa-breakwater.jpg',
    alt: 'Offshore marine cranes placing concrete caissons along the Genoa breakwater',
    deck: 'Building a deep-water offshore breakwater exceeding 1.6 km of placed seabed works to protect Genoa’s port.',
    facts: [
      ['Consortium', 'PerGenova Breakwater'],
      ['October 2026 milestone', '> 1.6 km length'],
      ['Type', 'Offshore caisson breakwater'],
    ],
    intro: 'The Genoa New Breakwater repositions the port’s outer protection further offshore in deep Mediterranean waters to accommodate next-generation container ships.',
    sections: [
      [
        'The engineering decision',
        'Crews install submerged gravel columns, rock-fill embankments and massive prefabricated cellular concrete caissons up to 50 metres deep.',
      ],
      [
        'Who delivered it',
        'Webuild leads the PerGenova Breakwater Consortium alongside Fincantieri, Fincosit and Sidra.',
      ],
      [
        'Our assessment',
        'Deep-water caisson placement depends on tight marine weather windows and synchronized shore-to-barge caisson casting.',
      ],
    ],
  },
  {
    id: 'brenner-isarco',
    title: 'Brenner Base Tunnel – Isarco River Underpass',
    company: 'webuild',
    sector: 'Tunnels',
    region: 'Europe',
    place: 'Italy / Austria',
    status: 'In progress',
    image: 'brenner-isarco.jpg',
    alt: 'Underground tunnelling works on the Brenner Base Tunnel Italian portal',
    deck: 'Threading high-speed rail tunnels beneath the Isarco River near Fortezza at the southern Brenner portal.',
    facts: [
      ['Lot', 'Isarco River Underpass'],
      ['Method', 'Ground freezing & NATM'],
      ['Client', 'BBT SE'],
    ],
    intro: 'The Isarco River Underpass forms the critical southern connection linking the Brenner Base Tunnel main bores to Italy’s Fortezza rail station beneath alluvial riverbed soils.',
    sections: [
      [
        'The engineering decision',
        'Because excavation passes just metres beneath the Isarco River bed in water-bearing gravels, engineers deployed artificial ground freezing and jet-grouted diaphragms.',
      ],
      [
        'Who delivered it',
        'Webuild leads the construction consortium delivering the underpass works for BBT SE.',
      ],
      [
        'Our assessment',
        'Shallow under-river tunnelling demands real-time piezometric telemetry and continuous freeze-wall verification before advancing headings.',
      ],
    ],
  },
  {
    id: 'milan-metro-4',
    title: 'Milan Metro Line 4',
    company: 'webuild',
    sector: 'Rail',
    region: 'Europe',
    place: 'Milan, Italy',
    status: 'In progress',
    image: 'milan-metro-4.jpg',
    alt: 'Underground driverless metro platform and curved tunnel lining',
    deck: 'Delivering Milan’s east–west driverless M4 Blue Line linking Linate Airport to San Cristoforo.',
    facts: [
      ['Line', 'M4 Blue Line'],
      ['Operation', 'Driverless metro'],
      ['Corridor', 'Linate – San Cristoforo'],
    ],
    intro: 'Milan Metro Line 4 cuts across the historic city centre with 21 automated underground stations linking Linate Airport directly to the western suburbs.',
    sections: [
      [
        'The engineering decision',
        'Earth-pressure-balance TBMs excavated twin bores beneath historic buildings while archaeological excavations progressed inside top-down station boxes.',
      ],
      [
        'Who delivered it',
        'A Webuild-led consortium alongside ATM designed and built the line.',
      ],
      [
        'Our assessment',
        'Staged line openings demonstrate how early systems testing at eastern airport stations reduces overall commissioning risk.',
      ],
    ],
  },

  // --- Clark Construction ongoing projects ---
  {
    id: 'iron-mountain-dc',
    title: 'Iron Mountain 200+ MW Data Center Campus',
    company: 'clark',
    sector: 'Data centers',
    region: 'Americas',
    place: 'Sandston, Virginia, USA',
    status: 'Construction underway',
    image: 'iron-mountain-dc.jpg',
    alt: 'Hyperscale precast concrete data center campus in Virginia',
    deck: 'Fast-track precast concrete shells and high-density electrical yards for a 200+ MW campus.',
    facts: [
      ['Capacity', '200+ MW'],
      ['2026 milestone', 'Precast structure complete'],
      ['Location', 'Sandston, Virginia'],
    ],
    intro: 'Clark Construction is delivering Iron Mountain’s 200+ MW data center campus in Sandston, Virginia, with precast structural erection completed and site infrastructure advancing.',
    sections: [
      [
        'The engineering decision',
        'Off-site precast concrete wall panels and modular electrical skids compress dry-in timelines so mechanical and medium-voltage commissioning can start months earlier.',
      ],
      [
        'Who delivered it',
        'Clark Construction serves as general contractor for Iron Mountain Data Centers.',
      ],
      [
        'Our assessment',
        'Early substation coordination and parallel precast-to-MEP sequencing are decisive in hitting hyperscale power-on milestones.',
      ],
    ],
  },
  {
    id: 'bancroft-fulton',
    title: 'Bancroft-Fulton Student Housing (2200 Bancroft Way)',
    company: 'clark',
    sector: 'Buildings',
    region: 'Americas',
    place: 'Berkeley, California, USA',
    status: 'Construction underway',
    image: 'bancroft-fulton.jpg',
    alt: 'High-rise urban residential tower under construction in California',
    deck: 'A 23-story student housing high-rise bringing dense seismic concrete construction to downtown Berkeley.',
    facts: [
      ['Height', '23 stories'],
      ['Target completion', '2028'],
      ['Location', 'Berkeley, California'],
    ],
    intro: 'Clark Construction is building the 23-story Bancroft-Fulton student housing tower at 2200 Bancroft Way near the UC Berkeley campus, targeting 2028 completion.',
    sections: [
      [
        'The engineering decision',
        'A post-tensioned cast-in-place concrete frame and tight urban crane logistics optimize floor-to-floor cycle times on a constrained downtown parcel.',
      ],
      [
        'Who delivered it',
        'Clark Construction serves as prime general contractor for the 23-story university housing development.',
      ],
      [
        'Our assessment',
        'High-density student housing near active transit streets depends on prefabricated façade assemblies and disciplined just-in-time deliveries.',
      ],
    ],
  },
  {
    id: 'aspect-westend',
    title: 'Aspect at WestEnd Alexandria',
    company: 'clark',
    sector: 'Buildings',
    region: 'Americas',
    place: 'Alexandria, Virginia, USA',
    status: 'Construction underway',
    image: 'aspect-westend.jpg',
    alt: 'Mixed-use residential building and landscaped urban streetscape',
    deck: 'The first residential building breaking ground in Alexandria’s WestEnd mixed-use redevelopment.',
    facts: [
      ['Groundbreaking', 'June 2026'],
      ['General contractor', 'Clark Construction (CFP)'],
      ['First residents', 'Expected 2028'],
    ],
    intro: 'Aspect at WestEnd Alexandria broke ground in June 2026 as the inaugural residential anchor of the master-planned WestEnd neighbourhood.',
    sections: [
      [
        'The engineering decision',
        'Coordinating shared below-grade parking podiums and district utility tie-ins prepares the block for multi-phase residential and retail occupancies.',
      ],
      [
        'Who delivered it',
        'Clark Construction’s CFP division is serving as general contractor, with first residents expected in 2028.',
      ],
      [
        'Our assessment',
        'Sequencing podium slabs ahead of upper residential framing keeps early-phase site access clear for neighbouring parcels.',
      ],
    ],
  },
  {
    id: 'el-paso-va',
    title: 'El Paso VA Health Care Center',
    company: 'clark',
    sector: 'Buildings',
    region: 'Americas',
    place: 'El Paso, Texas, USA',
    status: 'Under construction',
    image: 'el-paso-va.jpg',
    alt: 'Contemporary multi-story VA healthcare center campus in Texas',
    deck: 'Delivering a 492,000 sq. ft. outpatient medical complex for veterans in West Texas.',
    facts: [
      ['Gross area', '492,000 sq. ft.'],
      ['Target completion', '2028'],
      ['Location', 'El Paso, Texas'],
    ],
    intro: 'Clark Construction is building the 492,000 sq. ft. El Paso VA Health Care Center to expand outpatient clinical, diagnostic and specialty care services.',
    sections: [
      [
        'The engineering decision',
        'BIM-coordinated overhead MEP racks and standardized clinical exam-room modules streamline installation across wide healthcare floorplates.',
      ],
      [
        'Who delivered it',
        'Clark Construction is delivering the federal healthcare facility, with completion slated for 2028.',
      ],
      [
        'Our assessment',
        'Pre-testing medical gas, imaging shielding and redundant backup power zones well before final turnover protects clinical commissioning dates.',
      ],
    ],
  },

  // --- Skanska ongoing projects ---
  {
    id: 'e16-laerdal',
    title: 'E16 Lærdal Tunnel Upgrade',
    company: 'skanska',
    sector: 'Tunnels',
    region: 'Europe',
    place: 'Vestland, Norway',
    status: 'In progress',
    image: 'e16-laerdal.jpg',
    alt: 'Long mountain road tunnel portal undergoing safety and systems upgrade',
    deck: 'Modernizing safety, ventilation and fire protection inside the world’s longest road tunnel.',
    facts: [
      ['Work started', '16 November 2026'],
      ['Contract duration', 'Through 2029'],
      ['Partners', 'Skanska & Vassbakk & Stol'],
    ],
    intro: 'Upgrade works on the 24.5 km E16 Lærdal Tunnel began on 16 November 2026 to bring emergency evacuation, ventilation and electrical systems up to modern European standards.',
    sections: [
      [
        'The engineering decision',
        'Nighttime traffic closures allow crews to install new technical rooms, water-mist fire suppression and upgraded lighting without severing the Oslo–Bergen corridor during daytime.',
      ],
      [
        'Who delivered it',
        'The Norwegian Public Roads Administration awarded the contract to Skanska and Vassbakk & Stol.',
      ],
      [
        'Our assessment',
        'Refurbishing a 24.5 km live mountain tunnel hinges on rapid shift-window mobilization and fire-life-safety redundancy.',
      ],
    ],
  },
  {
    id: 'georgia-dc',
    title: 'Georgia Data Center – 48 MW facility',
    company: 'skanska',
    sector: 'Data centers',
    region: 'Americas',
    place: 'Georgia, USA',
    status: 'In progress',
    image: 'georgia-dc.jpg',
    alt: '48 MW hyperscale data center building and cooling yard in Georgia',
    deck: 'Constructing a US$275 million, 48 MW mission-critical facility in Georgia.',
    facts: [
      ['Capacity', '48 MW'],
      ['Started', 'November 2026'],
      ['Target completion', 'October 2028'],
    ],
    intro: 'Skanska commenced construction in November 2026 on an additional 48 MW data center facility in Georgia valued at US$275 million.',
    sections: [
      [
        'The engineering decision',
        'High-capacity chilled-water loops and modular switchgear rooms accommodate dense compute racks under tight power-usage-effectiveness targets.',
      ],
      [
        'Who delivered it',
        'Skanska serves as construction manager and builder.',
      ],
      [
        'Our assessment',
        'Early procurement of long-lead transformers and generators protects the October 2028 handover target.',
      ],
    ],
  },
  {
    id: 'atnorth-espoo',
    title: 'atNorth Data Center Expansion',
    company: 'skanska',
    sector: 'Data centers',
    region: 'Europe',
    place: 'Espoo, Finland',
    status: 'In progress',
    image: 'atnorth-espoo.png',
    alt: 'Nordic data center expansion with heat-recovery infrastructure in Espoo',
    deck: 'Expanding Nordic high-density compute capacity in Espoo under a EUR 100 million contract.',
    facts: [
      ['Contract value', 'EUR 100 million'],
      ['Started', 'April 2026'],
      ['Location', 'Espoo, Finland'],
    ],
    intro: 'Work began in April 2026 on atNorth’s Espoo expansion, advancing core-and-shell erection alongside heat-recovery and fit-out preparation.',
    sections: [
      [
        'The engineering decision',
        'Cold-climate air-side economizers and waste-heat capture interfaces allow excess server thermal load to feed local district heating networks.',
      ],
      [
        'Who delivered it',
        'Skanska is delivering the expansion for atNorth.',
      ],
      [
        'Our assessment',
        'Integrating municipal district-heating tie-ins during core construction avoids costly retrofits once data halls go live.',
      ],
    ],
  },
  {
    id: 'virginia-dc',
    title: 'Virginia Data Center – additional phase',
    company: 'skanska',
    sector: 'Data centers',
    region: 'Americas',
    place: 'Virginia, USA',
    status: 'In progress',
    image: 'virginia-dc.jpg',
    alt: 'Five-hall data center phase in Northern Virginia',
    deck: 'Adding a 22,000 sq. m building housing five new data halls in Northern Virginia.',
    facts: [
      ['Area', '22,000 sq. m'],
      ['Data halls', '5'],
      ['Contract value', 'US$238 million'],
    ],
    intro: 'Skanska secured an additional US$238 million contract in 2026 to build a 22,000 sq. m data center featuring five dedicated data halls in Virginia.',
    sections: [
      [
        'The engineering decision',
        'Standardized multi-hall structural bays allow independent phased commissioning of individual data halls while fit-out continues next door.',
      ],
      [
        'Who delivered it',
        'Skanska is general contractor on the phase.',
      ],
      [
        'Our assessment',
        'Repeating tested hall layouts across consecutive campus phases drives predictable labor productivity and commissioning quality.',
      ],
    ],
  },

  // --- HOCHTIEF ongoing projects ---
  {
    id: 'east-link-ol31',
    title: 'East Link OL31 – Vagnhärad section',
    company: 'hochtief',
    sector: 'Rail',
    region: 'Europe',
    place: 'Södermanland, Sweden',
    status: 'In progress',
    image: 'east-link-ol31.jpg',
    alt: 'High-speed rail alignment, viaducts and tunnel portals in Sweden',
    deck: 'Delivering a 26 km high-speed rail section with tunnels, major bridges and a new station through 2034.',
    facts: [
      ['Length', '26 km'],
      ['Schedule', 'Through 2034'],
      ['Client', 'Trafikverket'],
    ],
    intro: 'East Link (Ostlänken) OL31 covers a complex 26 km railway corridor in Vagnhärad combining rock tunnels, valley bridges and station infrastructure.',
    sections: [
      [
        'The engineering decision',
        'Design-build alignment balances rock-cut excavations with bridge spans over environmentally sensitive valleys southwest of Stockholm.',
      ],
      [
        'Who delivered it',
        'Trafikverket awarded the contract to HOCHTIEF.',
      ],
      [
        'Our assessment',
        'Early rock-mass characterization and balanced earthworks haulage keep long multi-year rail corridors on budget.',
      ],
    ],
  },
  {
    id: 'ntt-berlin-dc',
    title: 'NTT Berlin Data Center',
    company: 'hochtief',
    sector: 'Data centers',
    region: 'Europe',
    place: 'Berlin, Germany',
    status: 'In progress',
    image: 'ntt-berlin-dc.jpg',
    alt: '36 MW data center and office complex in Berlin',
    deck: 'Constructing a 36 MW data center campus and office building for NTT Global Data Centers.',
    facts: [
      ['IT capacity', '36 MW'],
      ['First halls due', '2028'],
      ['Partners', 'HOCHTIEF & Dornan'],
    ],
    intro: 'HOCHTIEF is delivering a 36 MW data center and adjacent office facility for NTT in Berlin, with construction starting summer 2026 and initial data halls due in 2028.',
    sections: [
      [
        'The engineering decision',
        'Multi-story structural frames maximize IT power density on urban Berlin industrial land while integrating acoustic attenuation for chillers.',
      ],
      [
        'Who delivered it',
        'HOCHTIEF partnered with Turner subsidiary Dornan for MEP delivery.',
      ],
      [
        'Our assessment',
        'Integrating civil shell delivery with specialized MEP commissioning teams accelerates turnkey readiness.',
      ],
    ],
  },
  {
    id: 'nhm-berlin',
    title: 'Natural History Museum Collection Research Center',
    company: 'hochtief',
    sector: 'Buildings',
    region: 'Europe',
    place: 'Berlin-Adlershof, Germany',
    status: 'In progress',
    image: 'nhm-berlin.jpg',
    alt: 'Institutional museum research and archive facility in Berlin-Adlershof',
    deck: 'Building climate-controlled scientific archives and research labs in Berlin-Adlershof through 2029.',
    facts: [
      ['Start', 'September 2026'],
      ['Handover', 'Summer 2029'],
      ['Location', 'Berlin-Adlershof'],
    ],
    intro: 'Construction on the Natural History Museum Collection Research Center begins in September 2026, providing specialized conservation laboratories and specimen vaults.',
    sections: [
      [
        'The engineering decision',
        'High-mass insulated building envelopes and precision HVAC zoning maintain strict humidity and temperature stability for millions of scientific specimens.',
      ],
      [
        'Who delivered it',
        'HOCHTIEF won the build contract.',
      ],
      [
        'Our assessment',
        'Stringent fire-suppression and vapour-barrier detailing during envelope erection protect long-term conservation performance.',
      ],
    ],
  },
  {
    id: 'anneberg-skanstull',
    title: 'Anneberg–Skanstull Electricity Tunnel',
    company: 'hochtief',
    sector: 'Tunnels',
    region: 'Europe',
    place: 'Stockholm, Sweden',
    status: 'In progress',
    image: 'anneberg-skanstull.jpg',
    alt: 'Deep hard-rock power cable tunnel beneath Stockholm',
    deck: 'Boring a 14 km deep high-voltage electricity tunnel 50–100 metres beneath central Stockholm.',
    facts: [
      ['Length', '14 km'],
      ['Depth', '50–100 m'],
      ['Consortium', 'HOCHTIEF–Implenia'],
    ],
    intro: 'Part of Stockholm’s Citylink grid reinforcement, the Anneberg–Skanstull tunnel carries high-voltage power cables through hard granite bedrock beneath the capital.',
    sections: [
      [
        'The engineering decision',
        'Hard-rock tunnel boring avoids surface trenching across Stockholm’s islands and waterways while providing secure walk-in maintenance access.',
      ],
      [
        'Who delivered it',
        'The HOCHTIEF–Implenia consortium is constructing the tunnel for Svenska kraftnät.',
      ],
      [
        'Our assessment',
        'Careful pre-grouting ahead of the cutterhead prevents groundwater drawdown beneath historic timber-pile foundations.',
      ],
    ],
  },

  // --- Bouygues Construction ongoing projects ---
  {
    id: 'yopougon-hospital',
    title: 'Yopougon University Hospital Modernisation – Phase 2',
    company: 'bouygues',
    sector: 'Buildings',
    region: 'Africa',
    place: 'Abidjan, Côte d’Ivoire',
    status: 'In progress',
    image: 'yopougon-hospital.jpg',
    alt: 'Modernized university hospital wings in Abidjan',
    deck: 'Refurbishing and expanding clinical blocks at Abidjan’s flagship hospital while keeping wards operational.',
    facts: [
      ['Phase 2 launch', 'July 2026'],
      ['Subsidiary', 'SETAO (Bouygues)'],
      ['Operation', 'Live hospital site'],
    ],
    intro: 'Phase 2 of the Yopougon University Hospital Modernisation launched in July 2026 to upgrade emergency, surgical and inpatient wards without halting patient care.',
    sections: [
      [
        'The engineering decision',
        'Phased ward decanting, temporary utility bridges and dust-isolated clinical partitions allow heavy MEP and structural upgrades next to active care units.',
      ],
      [
        'Who delivered it',
        'Bouygues Construction delivers the work through its Ivorian subsidiary SETAO.',
      ],
      [
        'Our assessment',
        'Live-hospital refurbishments succeed when infection-control barriers and utility cutover plans are treated as critical-path engineering.',
      ],
    ],
  },
  {
    id: 'dtec-west-middlesex',
    title: 'Diagnostic, Treatment and Education Centre (DTEC)',
    company: 'bouygues',
    sector: 'Buildings',
    region: 'Europe',
    place: 'West Middlesex, London, UK',
    status: 'In progress',
    image: 'dtec-west-middlesex.jpg',
    alt: 'Five-story all-electric hospital clinical center in West London',
    deck: 'Building a five-story, all-electric diagnostic and clinical training centre at West Middlesex Hospital.',
    facts: [
      ['Height', '5 stories'],
      ['Energy', 'All-electric clinical building'],
      ['Builder', 'Bouygues UK'],
    ],
    intro: 'DTEC adds five floors of imaging, outpatient clinics and clinical education space at West Middlesex University Hospital using an all-electric low-carbon plant.',
    sections: [
      [
        'The engineering decision',
        'Air-source heat pumps replace fossil-fuel boilers while modular riser assemblies streamline clinical fit-out on a tight hospital campus.',
      ],
      [
        'Who delivered it',
        'Bouygues UK is delivering the facility.',
      ],
      [
        'Our assessment',
        'Decarbonizing acute hospital buildings requires early substation capacity upgrades alongside high-efficiency heat recovery.',
      ],
    ],
  },
  {
    id: 'moorfields-ucl',
    title: 'Moorfields and UCL Centre for Eye Health',
    company: 'bouygues',
    sector: 'Buildings',
    region: 'Europe',
    place: 'London, UK',
    status: 'Under construction',
    image: 'moorfields-ucl.jpg',
    alt: 'Moorfields and UCL Centre for Eye Health research complex in London',
    deck: 'Co-locating ophthalmic clinics, surgical suites and UCL research labs inside a 47,000 sq. m London hub.',
    facts: [
      ['Area', '47,000 sq. m'],
      ['Programme', 'Oriel Project'],
      ['Location', 'Camden, London'],
    ],
    intro: 'The 47,000 sq. m Centre for Eye Health unites Moorfields Eye Hospital clinical services with UCL Institute of Ophthalmology research facilities.',
    sections: [
      [
        'The engineering decision',
        'Vibration-isolated concrete floorplates protect sensitive optical imaging laboratories above urban rail lines while daylight atria support patient wayfinding.',
      ],
      [
        'Who delivered it',
        'Bouygues UK is constructing the centre.',
      ],
      [
        'Our assessment',
        'Blending clinical circulation with vibration-sensitive research labs calls for distinct structural stiffness and MEP zoning.',
      ],
    ],
  },
  {
    id: 'trousseau-hospital',
    title: 'New Trousseau Hospital',
    company: 'bouygues',
    sector: 'Buildings',
    region: 'Europe',
    place: 'Tours, France',
    status: 'In progress',
    image: 'trousseau-hospital.jpg',
    alt: 'Modern regional hospital expansion in Tours, France',
    deck: 'Delivering expanded acute medical and surgical capacity for Tours’ regional university hospital.',
    facts: [
      ['Location', 'Tours, France'],
      ['Sector', 'Healthcare'],
      ['Contractor', 'Bouygues Construction'],
    ],
    intro: 'The New Trousseau Hospital project modernizes regional inpatient, surgical and emergency care blocks for Tours University Hospital.',
    sections: [
      [
        'The engineering decision',
        'Flexible structural grids and standardized clinical room layouts enable future equipment upgrades without major demolition.',
      ],
      [
        'Who delivered it',
        'Bouygues Construction serves as prime contractor.',
      ],
      [
        'Our assessment',
        'Coordinating clinical user sign-offs early prevents late-stage medical-equipment and partition rework.',
      ],
    ],
  },

  // --- STRABAG ongoing projects ---
  {
    id: 'harp-aqueduct',
    title: 'Haweswater Aqueduct Resilience Programme (HARP)',
    company: 'strabag',
    sector: 'Water & Marine',
    region: 'Europe',
    place: 'Lake District–Greater Manchester, UK',
    status: 'In progress',
    image: 'harp-aqueduct.jpg',
    alt: 'Large water-supply tunnel and aqueduct civil engineering works in northern England',
    deck: 'Replacing critical tunnel sections along the 110 km aqueduct supplying drinking water to Greater Manchester.',
    facts: [
      ['Build period', '2026–present'],
      ['Aqueduct length', '110 km'],
      ['Contractor', 'STRABAG UK'],
    ],
    intro: 'HARP replaces ageing tunnelled sections along the Haweswater Aqueduct to secure clean water resilience for millions of residents in northwest England.',
    sections: [
      [
        'The engineering decision',
        'New concrete-lined replacement tunnels are bored offline parallel to the existing aqueduct so water supply remains uninterrupted until final tie-in.',
      ],
      [
        'Who delivered it',
        'STRABAG UK holds full design and construction scope for the replacement tunnel sections.',
      ],
      [
        'Our assessment',
        'Offline replacement tunnelling protects regional water security while allowing modern precast lining tolerances.',
      ],
    ],
  },
  {
    id: 'hs2-london-tunnels',
    title: 'HS2 London Tunnels and Approaches',
    company: 'strabag',
    sector: 'Rail',
    region: 'Europe',
    place: 'London, UK',
    status: 'In progress',
    image: 'hs2-london-tunnels.jpg',
    alt: 'Twin-bore high-speed rail tunnel excavation in West London',
    deck: 'Boring high-speed rail twin tunnels across West London for Britain’s HS2 programme.',
    facts: [
      ['Joint venture', 'SCS JV (STRABAG, Skanska, Costain)'],
      ['Timeline', '2017–present'],
      ['Location', 'London, UK'],
    ],
    intro: 'The HS2 London Tunnels contract drives twin high-speed rail bores through London Clay and Lambeth Group strata from Old Oak Common toward Euston.',
    sections: [
      [
        'The engineering decision',
        'Variable-density slurry TBMs and deep ventilation shafts manage settlement beneath dense West London rail corridors and utilities.',
      ],
      [
        'Who delivered it',
        'SCS JV—comprising STRABAG, Skanska and Costain—is delivering the tunnels.',
      ],
      [
        'Our assessment',
        'Urban high-speed tunnelling relies on continuous rail-bound segment logistics and automated ground-settlement telemetry.',
      ],
    ],
  },
  {
    id: 'u5-east-metro',
    title: 'U5 East Metro',
    company: 'strabag',
    sector: 'Rail',
    region: 'Europe',
    place: 'Hamburg, Germany',
    status: 'In progress',
    image: 'u5-east-metro.jpg',
    alt: 'Automated underground metro extension under construction in Hamburg',
    deck: 'Constructing the first eastern section of Hamburg’s automated U5 metro line.',
    facts: [
      ['Line', 'U5 East'],
      ['Location', 'Hamburg, Germany'],
      ['Contractor', 'STRABAG'],
    ],
    intro: 'Hamburg’s U5 East Metro adds high-capacity automated underground transit connecting eastern neighbourhoods with the city’s rapid-transit network.',
    sections: [
      [
        'The engineering decision',
        'Watertight diaphragm-wall station excavations handle high groundwater tables in glacial soils alongside shield-driven running tunnels.',
      ],
      [
        'Who delivered it',
        'STRABAG executes the civil tunnelling and station packages.',
      ],
      [
        'Our assessment',
        'Low-carbon concrete mixes and electrified site machinery cut embodied emissions during deep urban excavation.',
      ],
    ],
  },
  {
    id: 'scarborough-subway',
    title: 'Scarborough Subway Extension – Line 2',
    company: 'strabag',
    sector: 'Rail',
    region: 'Americas',
    place: 'Toronto, Ontario, Canada',
    status: 'In progress',
    image: 'scarborough-subway.jpg',
    alt: 'Large-diameter single-bore subway tunnel project in Toronto',
    deck: 'Excavating a 7.8 km single-bore metro tunnel extending Toronto’s Line 2 into Scarborough.',
    facts: [
      ['Tunnel length', '7.8 km'],
      ['Design', 'Single large-diameter bore'],
      ['Contractor', 'STRABAG'],
    ],
    intro: 'The Scarborough Subway Extension replaces an ageing elevated transit line with a 7.8 km underground extension of TTC Line 2.',
    sections: [
      [
        'The engineering decision',
        'Using a single large-diameter tunnel bore accommodates both tracks inside one structure, reducing street-level excavation footprints at stations.',
      ],
      [
        'Who delivered it',
        'STRABAG is executing the advance tunnel contract for Infrastructure Ontario and Metrolinx.',
      ],
      [
        'Our assessment',
        'Large-diameter single-bore tunnelling minimizes surface utility disruption along busy arterial avenues.',
      ],
    ],
  },

  // --- ACS Group ongoing projects ---
  {
    id: 'meta-lebanon-dc',
    title: 'Meta Data Center Campus',
    company: 'acs',
    sector: 'Data centers',
    region: 'Americas',
    place: 'Lebanon, Indiana, USA',
    status: 'In progress',
    image: 'meta-lebanon-dc.jpg',
    alt: 'Hyperscale Meta data center campus under construction in Indiana',
    deck: 'Building a multi-building hyperscale AI and cloud campus that broke ground in February 2026.',
    facts: [
      ['Groundbreaking', 'February 2026'],
      ['Builder', 'Turner Construction (ACS Group)'],
      ['Location', 'Lebanon, Indiana'],
    ],
    intro: 'Turner Construction, an ACS Group company, was selected to build Meta’s hyperscale data center campus in Lebanon, Indiana, breaking ground in February 2026.',
    sections: [
      [
        'The engineering decision',
        'Water-efficient closed-loop cooling systems and standardized hyperscale hall structural frames scale rapidly across the multi-acre campus.',
      ],
      [
        'Who delivered it',
        'Turner Construction (ACS Group) leads construction.',
      ],
      [
        'Our assessment',
        'Multi-building campus sequencing depends on early backbone utility trenches and dedicated offsite prefabrication yards.',
      ],
    ],
  },
  {
    id: 'pearl-harbor-dd5',
    title: 'Dry Dock 5 – Pearl Harbor Naval Shipyard',
    company: 'acs',
    sector: 'Water & Marine',
    region: 'Americas',
    place: 'Oahu, Hawaii, USA',
    status: 'Under construction',
    image: 'pearl-harbor-dd5.jpg',
    alt: 'Heavy marine graving dry dock construction at Pearl Harbor',
    deck: 'Delivering a US$2.84 billion graving dry dock supporting modern naval submarine maintenance.',
    facts: [
      ['Contract value', 'US$2.84 billion'],
      ['Target completion', 'September 2027'],
      ['Contractor', 'FlatironDragados (ACS Group)'],
    ],
    intro: 'Dry Dock 5 at Pearl Harbor Naval Shipyard replaces older docking infrastructure with a deeper, seismic-rated concrete graving dock scheduled for completion in September 2027.',
    sections: [
      [
        'The engineering decision',
        'Deep driven piles, tremie-concrete floor slabs and massive caisson gate seals resist hydrostatic uplift in volcanic harbour geology.',
      ],
      [
        'Who delivered it',
        'FlatironDragados (ACS Group) is delivering the US$2.84B contract.',
      ],
      [
        'Our assessment',
        'Island supply-chain logistics for cement, aggregate and specialized steel gates require months-ahead barge scheduling.',
      ],
    ],
  },
  {
    id: 'battery-park-resilience',
    title: 'North/West Battery Park City Coastal Resilience',
    company: 'acs',
    sector: 'Water & Marine',
    region: 'Americas',
    place: 'Manhattan, New York, USA',
    status: 'In progress',
    image: 'battery-park-resilience.jpg',
    alt: 'Lower Manhattan coastal floodwall and waterfront resilience works',
    deck: 'Protecting Lower Manhattan’s Hudson waterfront with integrated floodwalls, deployable gates and parklands.',
    facts: [
      ['Commenced', '2026'],
      ['Delivery', 'Turner & SPC Construction JV + FlatironDragados'],
      ['Location', 'Manhattan, New York'],
    ],
    intro: 'Major construction commenced in 2026 on the North/West Battery Park City Coastal Resilience project to defend Lower Manhattan from coastal storm surge and sea-level rise.',
    sections: [
      [
        'The engineering decision',
        'Buried concrete floodwalls, raised esplanade terraces and flip-up floodgates integrate surge protection into everyday public waterfront parks.',
      ],
      [
        'Who delivered it',
        'A Turner and SPC Construction joint venture backed by FlatironDragados expertise leads delivery.',
      ],
      [
        'Our assessment',
        'Threading floodwall cut-off piles through congested Lower Manhattan utilities requires surgical vacuum excavation and phased park closures.',
      ],
    ],
  },
  {
    id: 'virginia-beach-stormwater',
    title: 'Windsor Woods, Princess Anne Plaza and The Lakes Stormwater Improvements',
    company: 'acs',
    sector: 'Water & Marine',
    region: 'Americas',
    place: 'Virginia Beach, Virginia, USA',
    status: 'In progress',
    image: 'virginia-beach-stormwater.jpg',
    alt: 'Urban pump station, tide gates and flood-mitigation channel infrastructure',
    deck: 'Installing pump stations, tide barriers and flood channels to protect Virginia Beach neighbourhoods.',
    facts: [
      ['Construction phase', '2026'],
      ['Contractor', 'FlatironDragados (ACS Group)'],
      ['Location', 'Virginia Beach, Virginia'],
    ],
    intro: 'Following preconstruction, FlatironDragados moved into active 2026 construction on comprehensive stormwater pump stations, flood barriers and drainage channels in Virginia Beach.',
    sections: [
      [
        'The engineering decision',
        'Combining high-capacity stormwater pump stations with tidal check gates keeps neighbourhood runoff moving even during coastal king-tide surges.',
      ],
      [
        'Who delivered it',
        'FlatironDragados (ACS Group) serves as prime contractor.',
      ],
      [
        'Our assessment',
        'Maintaining live drainage capacity through active hurricane seasons requires temporary bypass pumping at every channel tie-in.',
      ],
    ],
  },

  // --- CSCEC ongoing projects ---
  {
    id: 'king-salman-district',
    title: 'King Salman Knowledge District – Main Works',
    company: 'cscec',
    sector: 'Buildings',
    region: 'Middle East',
    place: 'Riyadh, Saudi Arabia',
    status: 'In progress',
    image: 'king-salman-district.jpg',
    alt: 'Contemporary limestone and glass cultural district buildings in Riyadh',
    deck: 'Constructing a flagship mixed-use cultural and educational district in Riyadh.',
    facts: [
      ['Scope', 'Main works'],
      ['Contractor', 'CSCEC Saudi Arabia'],
      ['Location', 'Riyadh, Saudi Arabia'],
    ],
    intro: 'CSCEC is executing the main works package for Riyadh’s King Salman Knowledge District, creating interconnected museum, education and civic buildings.',
    sections: [
      [
        'The engineering decision',
        'Shaded Najdi-inspired limestone façades and high-mass thermal walls curb desert cooling loads across sprawling cultural courtyards.',
      ],
      [
        'Who delivered it',
        'China State Construction Engineering Corporation (CSCEC) is the main works contractor.',
      ],
      [
        'Our assessment',
        'Sequencing desert concrete pours during cooler night hours preserves early-age thermal curing quality.',
      ],
    ],
  },
  {
    id: 'royal-diriyah-opera',
    title: 'Royal Diriyah Opera House',
    company: 'cscec',
    sector: 'Buildings',
    region: 'Middle East',
    place: 'Diriyah, Riyadh, Saudi Arabia',
    status: 'In progress',
    image: 'royal-diriyah-opera.jpg',
    alt: 'Monumental contemporary opera house and performance complex in Diriyah',
    deck: 'Advancing structural slabs for Snøhetta-designed performance halls in historic Diriyah.',
    facts: [
      ['2026 milestone', 'First ground-level slab pour (Feb 2026)'],
      ['Contractor', 'CSCEC'],
      ['Location', 'Diriyah, Riyadh'],
    ],
    intro: 'Following its February 2026 ground-level slab milestone, the Royal Diriyah Opera House will deliver world-class acoustic auditoriums anchored in Diriyah’s mud-brick architectural vernacular.',
    sections: [
      [
        'The engineering decision',
        'Long-span steel auditorium trusses and box-in-box acoustic isolation walls separate main performance halls from adjacent amphitheatres.',
      ],
      [
        'Who delivered it',
        'CSCEC leads main construction alongside regional joint-venture partners.',
      ],
      [
        'Our assessment',
        'Performing-arts acoustics demand tight coordination between structural tolerances and stage-rigging MEP systems early in framing.',
      ],
    ],
  },
  {
    id: 'diriyah-gate-area-b',
    title: 'Diriyah Gate Infrastructure – Area B',
    company: 'cscec',
    sector: 'Highways',
    region: 'Middle East',
    place: 'Diriyah, Saudi Arabia',
    status: 'Under construction',
    image: 'diriyah-gate-area-b.jpg',
    alt: 'Grade-separated urban arterial corridors and utility infrastructure in Diriyah',
    deck: 'Delivering primary roads, underground utilities and district arteries for Diriyah Gate Area B.',
    facts: [
      ['Zone', 'Area B infrastructure'],
      ['Contractor', 'CSCEC Saudi Arabia'],
      ['Location', 'Diriyah, Saudi Arabia'],
    ],
    intro: 'Diriyah Gate Infrastructure – Area B establishes the heavy civil backbone—roadway corridors, stormwater drainage, power ducts and district-cooling mains—supporting surrounding cultural precincts.',
    sections: [
      [
        'The engineering decision',
        'Routing multi-utility corridors beneath pedestrian-friendly boulevard alignments enables concurrent superstructure construction on adjacent plots.',
      ],
      [
        'Who delivered it',
        'CSCEC leads infrastructure delivery.',
      ],
      [
        'Our assessment',
        'Handing over energized utility corridors ahead of vertical building peaks prevents costly site re-excavation.',
      ],
    ],
  },
  {
    id: 'qiddiya-transport-hub',
    title: 'Northwest Transport Hub – Qiddiya',
    company: 'cscec',
    sector: 'Rail',
    region: 'Middle East',
    place: 'Qiddiya, Saudi Arabia',
    status: 'In progress',
    image: 'qiddiya-transport-hub.png',
    alt: 'Multimodal rail and transit hub terminal in Qiddiya',
    deck: 'Building a multimodal rail and passenger interchange gateway for Qiddiya City.',
    facts: [
      ['Role', 'Multimodal transit hub'],
      ['Contractor', 'CSCEC'],
      ['Location', 'Qiddiya, Saudi Arabia'],
    ],
    intro: 'The Northwest Transport Hub serves as a primary passenger arrival and rail-bus interchange node connecting Qiddiya City with Riyadh’s wider transit network.',
    sections: [
      [
        'The engineering decision',
        'Long-span canopy roofs and multi-level concourse decks separate regional rail platforms, autonomous shuttles and high-volume event crowds.',
      ],
      [
        'Who delivered it',
        'CSCEC serves as main contractor.',
      ],
      [
        'Our assessment',
        'Designing crowd-flow surge capacity for major entertainment events is just as critical as structural span efficiency.',
      ],
    ],
  },

  // --- Hyundai E&C ongoing projects ---
  {
    id: 'pohang-ai-dc',
    title: 'Pohang AI Data Center',
    company: 'hyundai',
    sector: 'Data centers',
    region: 'Asia',
    place: 'Pohang, South Korea',
    status: 'Construction underway',
    image: 'pohang-ai-dc.jpg',
    alt: 'High-density AI data center with precast concrete frame in Pohang',
    deck: 'Erecting precast concrete structures for a high-density AI compute campus targeting November 2027 completion.',
    facts: [
      ['2026 milestone', 'Precast installation underway'],
      ['Target completion', 'November 2027'],
      ['Location', 'Pohang, South Korea'],
    ],
    intro: 'Hyundai E&C is building the Pohang AI Data Center to host high-density GPU clusters, advancing precast structural erection toward a November 2027 completion target.',
    sections: [
      [
        'The engineering decision',
        'Heavy-duty structural slabs and liquid-cooling distribution manifolds support rack power densities far beyond legacy enterprise data centers.',
      ],
      [
        'Who delivered it',
        'Hyundai Engineering & Construction leads construction.',
      ],
      [
        'Our assessment',
        'Precast structural systems paired with early liquid-cooling skid fabrication shave months off AI compute delivery schedules.',
      ],
    ],
  },
  {
    id: 'shin-hanul-3-4',
    title: 'Shin Hanul Nuclear Power Plant Units 3 and 4',
    company: 'hyundai',
    sector: 'Energy',
    region: 'Asia',
    place: 'Uljin, South Korea',
    status: 'Under construction',
    image: 'shin-hanul-3-4.jpg',
    alt: 'Heavy nuclear civil construction works at Shin Hanul in Uljin',
    deck: 'Constructing twin APR1400 nuclear power units along South Korea’s eastern coast.',
    facts: [
      ['Units', 'Units 3 & 4 (APR1400)'],
      ['Client', 'KHNP'],
      ['Location', 'Uljin, South Korea'],
    ],
    intro: 'Hyundai E&C serves as a main contractor in the consortium building Shin Hanul Units 3 and 4 for Korea Hydro & Nuclear Power (KHNP).',
    sections: [
      [
        'The engineering decision',
        'Seismic-qualified basemats, containment post-tensioning and modularized turbine-island piping uphold strict nuclear quality-assurance standards.',
      ],
      [
        'Who delivered it',
        'Hyundai E&C leads main consortium construction for KHNP.',
      ],
      [
        'Our assessment',
        'Repeating proven APR1400 modular sequences from Units 1 and 2 brings measurable productivity gains across rebar and formwork trades.',
      ],
    ],
  },
  {
    id: 'amiral-petrochemical',
    title: 'Amiral Petrochemical Complex – Packages 1 and 4',
    company: 'hyundai',
    sector: 'Energy',
    region: 'Middle East',
    place: 'Jubail, Saudi Arabia',
    status: 'Under construction',
    image: 'amiral-petrochemical.jpg',
    alt: 'Petrochemical cracker towers and process pipe racks in Jubail',
    deck: 'Delivering mixed-feed cracker and utility EPC packages for Aramco and TotalEnergies through June 2027.',
    facts: [
      ['Packages', 'Packages 1 & 4'],
      ['Schedule', 'Through June 2027'],
      ['Location', 'Jubail, Saudi Arabia'],
    ],
    intro: 'Hyundai E&C is executing EPC Packages 1 and 4—covering the mixed-feed cracker and key utilities—for the Amiral petrochemical complex in Jubail Industrial City.',
    sections: [
      [
        'The engineering decision',
        'Offshore modular pipe-rack fabrication and heavy-lift cranes reduce congestion across desert process plots.',
      ],
      [
        'Who delivered it',
        'Hyundai Engineering & Construction holds the EPC contracts for Aramco and TotalEnergies.',
      ],
      [
        'Our assessment',
        'Synchronizing port heavy-haul deliveries from Jubail’s quay with cracker furnace erection protects the June 2027 mechanical completion target.',
      ],
    ],
  },
  {
    id: 'project-lucy-solar',
    title: 'Project LUCY – 350 MW Solar Plant',
    company: 'hyundai',
    sector: 'Energy',
    region: 'Americas',
    place: 'Concho County, Texas, USA',
    status: 'In progress',
    image: 'project-lucy-solar.jpg',
    alt: 'Utility-scale 350 MW solar photovoltaic array across Concho County, Texas',
    deck: 'Building a 350 MW utility-scale solar facility in West Texas targeting July 2027 operation.',
    facts: [
      ['Capacity', '350 MW'],
      ['Started', 'January 2026'],
      ['Target COD', 'July 2027'],
    ],
    intro: 'Main construction began in January 2026 on Project LUCY, a 350 MW solar plant in Concho County, Texas, targeting commercial operation in July 2027.',
    sections: [
      [
        'The engineering decision',
        'Single-axis tracking racks and high-voltage collector substations optimize West Texas solar irradiance and ERCOT grid interconnection.',
      ],
      [
        'Who delivered it',
        'Hyundai E&C leads the Team Korea development and construction effort.',
      ],
      [
        'Our assessment',
        'Sequencing tracker pile-driving ahead of inverter skids and HV transformer delivery keeps utility-scale solar builds predictable.',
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
  {
    id: 'genoa-breakwater-progress',
    company: 'webuild',
    project: 'genoa-breakwater',
    date: '2026-10-16',
    tag: 'Site update',
    type: 'News',
    title: 'Genoa New Breakwater advances beyond 1.6 km offshore length',
    deck: 'Caisson placement and seabed reinforcement push ahead along Genoa’s outer port perimeter.',
    body: 'Webuild reported in October 2026 that the PerGenova Breakwater Consortium has surpassed 1.6 km of offshore breakwater progress, with marine cranes and caisson placement advancing.',
    outlook: 'Continuing offshore superstructure works prepare Genoa’s port basins for larger deep-draft container vessels.',
  },
  {
    id: 'georgia-dc-award',
    company: 'skanska',
    project: 'georgia-dc',
    date: '2026-11-05',
    tag: 'Contract award',
    type: 'Plans',
    title: 'Skanska starts US$275m 48 MW Georgia data center build',
    deck: 'Mission-critical construction kicked off in November 2026 with completion targeted in October 2028.',
    body: 'Skanska began building an additional 48 MW data center campus facility in Georgia in November 2026 under a US$275 million contract.',
    outlook: 'Mechanical and electrical commissioning is scheduled ahead of the planned October 2028 delivery date.',
  },
  {
    id: 'laerdal-upgrade-start',
    company: 'skanska',
    project: 'e16-laerdal',
    date: '2026-11-16',
    tag: 'Project milestone',
    type: 'News',
    title: 'E16 Lærdal Tunnel safety upgrade begins in Norway',
    deck: 'Skanska and Vassbakk & Stol commence a multi-year modernization running through 2029.',
    body: 'Upgrade work inside Norway’s 24.5 km E16 Lærdal Tunnel started on 16 November 2026 to install modernized ventilation, fire safety and technical rooms.',
    outlook: 'Staged nighttime works will continue through 2029 while preserving daytime road connections.',
  },
  {
    id: 'diriyah-opera-slab',
    company: 'cscec',
    project: 'royal-diriyah-opera',
    date: '2026-02-18',
    tag: 'Project milestone',
    type: 'News',
    title: 'CSCEC completes first ground-level slab pour at Royal Diriyah Opera House',
    deck: 'Substructure milestones give way to main auditorium framing in Diriyah.',
    body: 'CSCEC reported in February 2026 the first ground-level concrete slab pour on the Royal Diriyah Opera House in Saudi Arabia.',
    outlook: 'Subsequent structural works move into acoustic wall cores and long-span performance hall roofs.',
  },
  {
    id: 'pohang-ai-dc-precast',
    company: 'hyundai',
    project: 'pohang-ai-dc',
    date: '2026-09-10',
    tag: 'Site update',
    type: 'News',
    title: 'Hyundai E&C advances precast structure at Pohang AI Data Center',
    deck: 'High-density AI compute facility remains on track for November 2027 handover.',
    body: 'Hyundai Engineering & Construction confirmed in September 2026 that precast concrete frame installation is underway at the Pohang AI Data Center.',
    outlook: 'Electrical substation and liquid-cooling plant installations follow shell closure ahead of November 2027 completion.',
  },
];

export const photographyCredits: PhotographyCredit[] = [
  { id: 'atal-setu', image: 'atal.webp', title: 'Atal Setu, Mumbai', credit: 'Photographed by Drone Master.', originalUrl: 'https://unsplash.com/photos/mH71SDPicoE', licenseName: 'Unsplash License', licenseUrl: 'https://unsplash.com/license' },
  { id: 'fehmarnbelt', image: 'fehmarn.webp', title: 'Fehmarnbelt tunnel entrance, Rødbyhavn', credit: 'Photographed by M.lundwall.', originalUrl: 'https://commons.wikimedia.org/wiki/File:Femeren-tunnel-may-2025.jpg', licenseName: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  { id: 'salesforce-tower', image: 'salesforce-tower.jpg', title: 'Salesforce Tower', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'laguardia', image: 'laguardia.jpg', title: 'Terminal B at LaGuardia Airport, New York', credit: 'Photographed by David from Simply Aviation in 2022.', originalUrl: 'https://commons.wikimedia.org/wiki/File:Terminal_B_at_LaGuardia_Airport_(1).jpg', licenseName: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
  { id: 'brenner', image: 'brenner.webp', title: 'Wolf access tunnel, Brenner Base Tunnel', credit: 'Photographed by BBT SE.', originalUrl: 'https://commons.wikimedia.org/wiki/File:Brenner_Base_Tunnel_Zufahrtstunnel_Wolf.jpg', licenseName: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  { id: 'elizabeth-line', image: 'elizabeth-line.jpg', title: 'Crossrail platform at Farringdon, London', credit: 'Photographed by Tom Page in 2019.', originalUrl: 'https://commons.wikimedia.org/wiki/File:Crossrail_platform_at_Farringdon.jpg', licenseName: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
  { id: 'bharatmala', image: 'bharatmala.jpg', title: 'Bharatmala Pariyojana Highway Network', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'jamnagar-refinery', image: 'jamnagar-refinery.jpg', title: 'Reliance Jamnagar Refinery Expansion', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'gift-city', image: 'gift-city.jpg', title: 'Gujarat International Finance Tec-City – GIFT City', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'grand-paris-l15', image: 'grand-paris-l15.jpg', title: 'Grand Paris Express – Line 15 West South', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'chicago-red-line', image: 'chicago-red-line.jpg', title: 'Chicago Red Line Extension', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'lower-molonglo', image: 'lower-molonglo.jpg', title: 'Lower Molonglo Wastewater Treatment Plant modernisation', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'snowy-2', image: 'snowy-2.jpg', title: 'Snowy 2.0', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'genoa-breakwater', image: 'genoa-breakwater.jpg', title: 'Genoa New Breakwater', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'brenner-isarco', image: 'brenner-isarco.jpg', title: 'Brenner Base Tunnel – Isarco River Underpass', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'milan-metro-4', image: 'milan-metro-4.jpg', title: 'Milan Metro Line 4', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'iron-mountain-dc', image: 'iron-mountain-dc.jpg', title: 'Iron Mountain 200+ MW Data Center Campus', credit: 'Editorial architectural illustration generated for Span Review.' },
  { id: 'bancroft-fulton', image: 'bancroft-fulton.jpg', title: 'Bancroft-Fulton Student Housing (2200 Bancroft Way)', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'aspect-westend', image: 'aspect-westend.jpg', title: 'Aspect at WestEnd Alexandria', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'el-paso-va', image: 'el-paso-va.jpg', title: 'El Paso VA Health Care Center', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'e16-laerdal', image: 'e16-laerdal.jpg', title: 'E16 Lærdal Tunnel Upgrade', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'georgia-dc', image: 'georgia-dc.jpg', title: 'Georgia Data Center – 48 MW facility', credit: 'Editorial architectural illustration generated for Span Review.' },
  { id: 'atnorth-espoo', image: 'atnorth-espoo.png', title: 'atNorth Data Center Expansion', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'virginia-dc', image: 'virginia-dc.jpg', title: 'Virginia Data Center – additional phase', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'east-link-ol31', image: 'east-link-ol31.jpg', title: 'East Link OL31 – Vagnhärad section', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'ntt-berlin-dc', image: 'ntt-berlin-dc.jpg', title: 'NTT Berlin Data Center', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'nhm-berlin', image: 'nhm-berlin.jpg', title: 'Natural History Museum Collection Research Center', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'anneberg-skanstull', image: 'anneberg-skanstull.jpg', title: 'Anneberg–Skanstull Electricity Tunnel', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'yopougon-hospital', image: 'yopougon-hospital.jpg', title: 'Yopougon University Hospital Modernisation – Phase 2', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'dtec-west-middlesex', image: 'dtec-west-middlesex.jpg', title: 'Diagnostic, Treatment and Education Centre (DTEC)', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'moorfields-ucl', image: 'moorfields-ucl.jpg', title: 'Moorfields and UCL Centre for Eye Health', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'trousseau-hospital', image: 'trousseau-hospital.jpg', title: 'New Trousseau Hospital', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'harp-aqueduct', image: 'harp-aqueduct.jpg', title: 'Haweswater Aqueduct Resilience Programme (HARP)', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'hs2-london-tunnels', image: 'hs2-london-tunnels.jpg', title: 'HS2 London Tunnels and Approaches', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'u5-east-metro', image: 'u5-east-metro.jpg', title: 'U5 East Metro', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'scarborough-subway', image: 'scarborough-subway.jpg', title: 'Scarborough Subway Extension – Line 2', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'meta-lebanon-dc', image: 'meta-lebanon-dc.jpg', title: 'Meta Data Center Campus', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'pearl-harbor-dd5', image: 'pearl-harbor-dd5.jpg', title: 'Dry Dock 5 – Pearl Harbor Naval Shipyard', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'battery-park-resilience', image: 'battery-park-resilience.jpg', title: 'North/West Battery Park City Coastal Resilience', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'virginia-beach-stormwater', image: 'virginia-beach-stormwater.jpg', title: 'Windsor Woods, Princess Anne Plaza and The Lakes Stormwater Improvements', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'king-salman-district', image: 'king-salman-district.jpg', title: 'King Salman Knowledge District – Main Works', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'royal-diriyah-opera', image: 'royal-diriyah-opera.jpg', title: 'Royal Diriyah Opera House', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'diriyah-gate-area-b', image: 'diriyah-gate-area-b.jpg', title: 'Diriyah Gate Infrastructure – Area B', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'qiddiya-transport-hub', image: 'qiddiya-transport-hub.png', title: 'Northwest Transport Hub – Qiddiya', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'pohang-ai-dc', image: 'pohang-ai-dc.jpg', title: 'Pohang AI Data Center', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'shin-hanul-3-4', image: 'shin-hanul-3-4.jpg', title: 'Shin Hanul Nuclear Power Plant Units 3 and 4', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'amiral-petrochemical', image: 'amiral-petrochemical.jpg', title: 'Amiral Petrochemical Complex – Packages 1 and 4', credit: 'Sourced via Wikimedia Commons.' },
  { id: 'project-lucy-solar', image: 'project-lucy-solar.jpg', title: 'Project LUCY – 350 MW Solar Plant', credit: 'Sourced via Wikimedia Commons.' },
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
