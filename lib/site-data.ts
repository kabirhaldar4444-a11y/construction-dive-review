export type Region =
  | 'Asia'
  | 'Europe'
  | 'Americas'
  | 'Middle East'
  | 'Oceania'
  | 'Africa';

export type Sector =
  | 'Industrial'
  | 'Power & Energy'
  | 'Airports'
  | 'Data centers'
  | 'Oil, Gas & LNG'
  | 'Transport & Ports'
  | 'Smart Cities';

export type Company = {
  id: string;
  name: string;
  short: string;
  country: string;
  region: 'Asia' | 'Europe' | 'Americas';
  mark: string;
  logo: string;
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
  'Industrial',
  'Power & Energy',
  'Oil, Gas & LNG',
  'Transport & Ports',
  'Smart Cities',
  'Airports',
  'Data centers',
] as const;

export const PROJECT_SECTORS = [
  'All sectors',
  'Industrial',
  'Power & Energy',
  'Oil, Gas & LNG',
  'Transport & Ports',
  'Smart Cities',
  'Airports',
  'Data centers',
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

export const HOME_PICKED_IDS = [
  'tata-semiconductor-dholera',
  'agratas-gigafactory-sanand',
  'jamnagar-refinery-expansion',
  'gift-city-gujarat',
  'bharatmala-pariyojana',
  'vadhavan-port-development',
] as const;

export const companies: Company[] = [
  {
    id: 'tata-projects',
    name: 'Tata Projects Limited',
    short: 'Tata Projects',
    country: 'India',
    region: 'Asia',
    mark: 'TP',
    logo: '/assets/logos/tata-projects.png',
    focus: 'Semiconductor fabs, gigafactories & EPC',
    bio: 'Tata Projects Limited is one of India’s leading Engineering, Procurement and Construction (EPC) companies across infrastructure, industrial construction, metro rail, power plants, semiconductor facilities and commercial buildings, with approximately 130 ongoing projects reported in FY 2025–26.',
    role: 'Tata Projects serves as EPC and construction contractor on the Tata Semiconductor Fabrication Facility in Dholera and the Agratas Battery Gigafactory in Sanand, with Clark Construction supporting as specialist structural and civil subcontractor.',
  },
  {
    id: 'clark',
    name: 'Clark Construction',
    short: 'Clark',
    country: 'United States',
    region: 'Americas',
    mark: 'CC',
    logo: '/assets/logos/clark.png',
    focus: 'Structural & civil subcontracting',
    bio: 'US general contractor Clark Construction brings structural concrete, steel erection, and complex clean-facility civil engineering expertise to large-scale industrial and infrastructure programmes.',
    role: 'Clark Construction serves as specialist structural and civil subcontractor on Tata Projects’ Tata Semiconductor Fabrication Facility in Dholera and Agratas Battery Gigafactory in Sanand, Gujarat.',
  },
  {
    id: 'ferrovial',
    name: 'Ferrovial',
    short: 'Ferrovial',
    country: 'Netherlands',
    region: 'Europe',
    mark: 'FV',
    logo: '/assets/logos/ferrovial.svg',
    focus: 'Airports, transport & concessions (ENR #10)',
    bio: 'Netherlands-headquartered infrastructure operator and builder Ferrovial (ENR Rank 10) develops, finances, and delivers major international airport terminals, toll corridors, and civil projects.',
    role: 'Ferrovial holds a lead consortium role and supports delivery through the TCC delivery contractor on JFK’s New Terminal One in New York.',
  },
  {
    id: 'fluor',
    name: 'Fluor Corporation',
    short: 'Fluor',
    country: 'United States',
    region: 'Americas',
    mark: 'FL',
    logo: '/assets/logos/fluor.svg',
    focus: 'Hyperscale data centers & industrial EPC (ENR #33)',
    bio: 'US engineering and construction leader Fluor Corporation (ENR Rank 33) delivers complex advanced-technology, data center, life sciences, and energy infrastructure worldwide.',
    role: 'Fluor Corporation serves as main EPC contractor for TeraWulf’s three-building Justified Data Campus in Kentucky, USA.',
  },
  {
    id: 'kajima',
    name: 'Kajima Corporation',
    short: 'Kajima',
    country: 'Japan',
    region: 'Asia',
    mark: 'KJ',
    logo: '/assets/logos/kajima.svg',
    focus: 'Industrial, logistics & commercial build (ENR #21)',
    bio: 'Tokyo-headquartered Kajima Corporation (ENR Rank 21) executes design-build manufacturing, logistics, and commercial facilities across Asia, Europe, and North America.',
    role: 'Through subsidiary Kajima Poland, the group delivered the 34,600 sqm Panattoni Fortaco manufacturing, logistics, and office facility in Gliwice (Knurów), Poland.',
  },
  {
    id: 'acciona',
    name: 'ACCIONA',
    short: 'ACCIONA',
    country: 'Spain',
    region: 'Europe',
    mark: 'AC',
    logo: '/assets/logos/acciona.svg',
    focus: 'High-voltage grids & renewable infrastructure (ENR #16)',
    bio: 'Spanish infrastructure and clean-energy group ACCIONA (ENR Rank 16) builds high-voltage transmission networks, pumped hydro, rail, and water treatment assets globally.',
    role: 'In the ACCIONA Genus JV, ACCIONA is constructing Transgrid’s 225 km 500 kV HumeLink transmission corridor, 459 towers, and substation upgrades in Australia.',
  },
  {
    id: 'tecnicas-reunidas',
    name: 'Técnicas Reunidas',
    short: 'Técnicas Reunidas',
    country: 'Spain',
    region: 'Europe',
    mark: 'TR',
    logo: '/assets/logos/tecnicas-reunidas.png',
    focus: 'Upstream oil & gas and offshore island EPC (ENR #20)',
    bio: 'Spanish EPC contractor Técnicas Reunidas (ENR Rank 20) specializes in engineering and constructing complex oil and gas processing, petrochemical, and low-carbon energy plants.',
    role: 'Técnicas Reunidas is executing EPCI packages 1 and 3 on ADNOC Offshore’s Upper Zakum expansion across artificial islands and Zirku Island in the UAE.',
  },
  {
    id: 'mcdermott',
    name: 'McDermott International',
    short: 'McDermott',
    country: 'United States',
    region: 'Americas',
    mark: 'MD',
    logo: '/assets/logos/mcdermott.svg',
    focus: 'Deepwater subsea & offshore EPCI (ENR #18)',
    bio: 'Houston-based McDermott International (ENR Rank 18) provides subsea engineering, procurement, project management, and deepwater offshore installation across global energy basins.',
    role: 'McDermott serves as main contractor for Eni Cyprus Limited’s Cronos Gas Field Development, covering subsea engineering, procurement, project management, and installation support.',
  },
  {
    id: 'technip-energies',
    name: 'Technip Energies',
    short: 'Technip Energies',
    country: 'France',
    region: 'Europe',
    mark: 'TE',
    logo: '/assets/logos/technip-energies.png',
    focus: 'Floating LNG & energy transition EPCIC (ENR #27)',
    bio: 'Paris-based engineering and technology company Technip Energies (ENR Rank 27) leads global delivery of floating LNG vessels, liquefaction trains, and modularized gas complexes.',
    role: 'Leading the Technip Energies, JGC, and Samsung Heavy Industries JV, Technip Energies executes EPCIC delivery of the 3.6 MTPA Coral Norte FLNG facility offshore Mozambique.',
  },
  {
    id: 'samsung-ea',
    name: 'Samsung E&A',
    short: 'Samsung E&A',
    country: 'South Korea',
    region: 'Asia',
    mark: 'SE',
    logo: '/assets/logos/samsung-ea.svg',
    focus: 'Petrochemicals, methanol & industrial EPC (ENR #35)',
    bio: 'Seoul-based EPC contractor Samsung E&A (ENR Rank 35) builds world-scale methanol, petrochemical, refining, and clean-fuel complexes using modularized execution.',
    role: 'Samsung E&A holds the USD 1.7 billion EPC contract to deliver the TAZIZ Methanol production plant and associated facilities in Al Ruwais, UAE.',
  },
  {
    id: 'bechtel',
    name: 'Bechtel',
    short: 'Bechtel',
    country: 'United States',
    region: 'Americas',
    mark: 'BE',
    logo: '/assets/logos/bechtel.svg',
    focus: 'Mega-scale LNG & energy infrastructure (ENR #42)',
    bio: 'US engineering, procurement, and construction firm Bechtel (ENR Rank 42) delivers multi-train LNG export terminals, pipelines, and major global energy infrastructure.',
    role: 'Bechtel serves as EPC contractor for Sempra Infrastructure’s Port Arthur LNG Phase 1 project in Texas, building two 13.5 MTPA liquefaction trains, export terminal, and supporting pipelines.',
  },
  {
    id: 'saipem',
    name: 'Saipem',
    short: 'Saipem',
    country: 'Italy',
    region: 'Europe',
    mark: 'SP',
    logo: '/assets/logos/saipem.svg',
    focus: 'Gas compression, onshore EPC & energy infrastructure',
    bio: 'Italian energy engineering and construction contractor Saipem executes large-scale onshore gas processing, compression plants, and subsea developments worldwide.',
    role: 'Through the Saipem NSH JV, Saipem is executing the EUR 900 million (Saipem share) EPC contract for Saudi Aramco’s Uthmaniyah Gas Compression Plant in Saudi Arabia.',
  },
  {
    id: 'larsen-toubro',
    name: 'Larsen & Toubro (L&T)',
    short: 'L&T',
    country: 'India',
    region: 'Asia',
    mark: 'LT',
    logo: '/assets/logos/larsen-toubro.svg',
    focus: 'Highways, expressways & heavy civil EPC',
    bio: 'Mumbai-headquartered engineering conglomerate Larsen & Toubro is one of India’s premier highway, expressway, bridge, and heavy civil EPC contractors across national transport corridors.',
    role: 'Active across India’s highway and expressway sector alongside peer contractors Dilip Buildcon, IRB Infrastructure, PNC Infratech, Ashoka Buildcon, G R Infraprojects, and J. Kumar Infraprojects.',
  },
  {
    id: 'psp-projects',
    name: 'PSP Projects Limited',
    short: 'PSP Projects',
    country: 'India',
    region: 'Asia',
    mark: 'PS',
    logo: '/assets/logos/psp-projects.png',
    focus: 'Institutional, commercial & smart-city building EPC',
    bio: 'Ahmedabad-based multidisciplinary construction firm PSP Projects Limited delivers industrial, commercial, residential, and institutional building contracts across Gujarat and India.',
    role: 'Confirmed civil structure and finishing contractor for Brigade Group’s BIFC-2 building at GIFT City under an approximately ₹107.1 crore contract with a 24-month completion schedule.',
  },
  {
    id: 'itd-cementation',
    name: 'ITD Cementation (Cemindia)',
    short: 'ITD Cementation',
    country: 'India',
    region: 'Asia',
    mark: 'IT',
    logo: '/assets/logos/itd-cementation.jpg',
    focus: 'Marine structures, reclamation & port EPC',
    bio: 'ITD Cementation India Limited (now Cemindia Projects Limited) is a specialist marine, foundation, metro, and port infrastructure EPC contractor with decades of coastal engineering experience in India.',
    role: 'Confirmed marine package contractor delivering nearshore reclamation and shore protection works worth ₹1,648 crore for Vadhavan Port Project Limited (VPPL) in Maharashtra.',
  },
  {
    id: 'j-kumar',
    name: 'J. Kumar Infraprojects',
    short: 'J. Kumar Infra',
    country: 'India',
    region: 'Asia',
    mark: 'JK',
    logo: '/assets/logos/j-kumar.png',
    focus: 'Expressways, bridges & urban connectivity EPC',
    bio: 'Mumbai-based infrastructure contractor J. Kumar Infraprojects executes metro rail, elevated highways, access-controlled expressways, and road-bridge packages across India.',
    role: 'In JV with Shinde Developers Pvt. Ltd., J. Kumar Infraprojects holds the ₹2,360 crore contract for the Vadhavan Port access-controlled connectivity expressway and participates in Indian highway construction.',
  },
];

export const projects: Project[] = [
  {
    id: 'tata-semiconductor-dholera',
    title: 'Tata Semiconductor Fabrication Facility',
    company: 'tata-projects',
    subcontractor: 'clark',
    sector: 'Industrial',
    region: 'Asia',
    place: 'Dholera, Gujarat, India',
    status: 'Under construction',
    image: 'tata-semiconductor-dholera.jpg',
    alt: 'Tata Semiconductor Fabrication Facility under construction in Dholera Special Investment Region, Gujarat',
    deck: 'India’s first major commercial semiconductor fab—built with ₹91,000 crore investment and high-precision cleanrooms for 50,000 wafers per month.',
    facts: [
      ['Estimated investment', '₹91,000 crore'],
      ['Planned capacity', '~50,000 wafers / month'],
      ['Target completion', 'August 2027'],
      ['Client / developer', 'Tata Semiconductor Manufacturing Pvt. Ltd.'],
      ['Project type', 'Semiconductor manufacturing facility'],
    ],
    intro: 'Located in the Dholera Special Investment Region in Gujarat, the Tata Semiconductor Fabrication Facility represents India’s first major commercial semiconductor fab—engineered to produce chips for automotive, electronics, and domestic industrial supply chains.',
    sections: [
      [
        'Cleanroom & facility engineering',
        'Semiconductor wafer fabrication requires ultra-clean controlled environments, vibration-isolated structural foundations, high-purity process utilities, and redundant power and water treatment systems capable of supporting 50,000 wafers per month.',
      ],
      [
        'Who is building it',
        'Tata Projects Limited serves as the primary Construction / EPC company for client Tata Semiconductor Manufacturing Private Limited, with Clark Construction supporting as the specialist structural and civil subcontractor. Official references include Tata Projects FY 2025–26 Annual Report and Times of India (expected construction completion: August 2027; timelines are targets, not guaranteed dates).',
      ],
      [
        'Our assessment',
        'Delivering a ₹91,000 crore commercial wafer fab on a greenfield site depends on synchronizing sub-fab structural tolerances with cleanroom MEP fit-out and high-purity utility commissioning ahead of the targeted August 2027 construction milestone.',
      ],
    ],
  },
  {
    id: 'agratas-gigafactory-sanand',
    title: 'Agratas Battery Gigafactory',
    company: 'tata-projects',
    subcontractor: 'clark',
    sector: 'Power & Energy',
    region: 'Asia',
    place: 'Sanand, Gujarat, India',
    status: 'Construction progressing',
    image: 'agratas-gigafactory-sanand.jpg',
    alt: 'Agratas Battery Gigafactory in Sanand, Gujarat showing completed structural steel framework',
    deck: 'A 320-acre, 20 GWh lithium-ion battery gigafactory where 24,000+ tonnes of structural steel frame are now complete.',
    facts: [
      ['Site area', '~320 acres'],
      ['Initial capacity', '20 GWh annually'],
      ['Main structure', '105,000 m² · 24,000+ tonnes steel'],
      ['Expected production', '2027'],
      ['Engineering partner', 'Tata Consulting Engineers'],
    ],
    intro: 'Built on an approximately 320-acre site in Sanand, Gujarat for Tata Group company Agratas, this gigafactory will manufacture advanced lithium-ion battery cells for electric vehicles and grid energy storage systems.',
    sections: [
      [
        'Structural progress & scale',
        'Construction has reached an advanced stage with completion of the main structural steel framework covering roughly 105,000 square metres and using more than 24,000 tonnes of steel, shifting site momentum toward dry-room interiors, process equipment installation, and operational readiness.',
      ],
      [
        'Who is building it',
        'Tata Projects Limited is the construction company alongside engineering partner Tata Consulting Engineers for client Agratas, with Clark Construction serving as the specialist structural and civil subcontractor. Official references include Agratas construction milestone updates and Tata Projects FY 2025–26 filings (production targeted in 2027; project timelines are targets, not guaranteed completion dates).',
      ],
      [
        'Our assessment',
        'Completing the 105,000 m² heavy steel superstructure early clears the critical path for precision cell-manufacturing line installation, humidity-controlled dry rooms, and high-voltage plant commissioning ahead of 2027 production.',
      ],
    ],
  },
  {
    id: 'jamnagar-refinery-expansion',
    title: 'Reliance Jamnagar Refinery Expansion',
    company: 'bechtel',
    subcontractor: 'clark',
    sector: 'Oil, Gas & LNG',
    region: 'Asia',
    place: 'Jamnagar, Gujarat, India',
    status: 'Multi-phase expansion',
    image: 'jamnagar-refinery-expansion.jpg',
    alt: 'Reliance Industries Jamnagar integrated refining and petrochemical complex illuminated at dusk in Gujarat',
    deck: 'Multi-phase expansion of crude refining, ethylene/propylene, gasification, paraxylene, and petrochemical utilities at Reliance Industries’ Jamnagar complex.',
    facts: [
      ['Project owner', 'Reliance Industries Limited (RIL)'],
      ['Project type', 'Refinery & petrochemical capacity expansion'],
      ['Investment', 'Phase-dependent (new ₹85,000 Cr proposal separate)'],
      ['Confirmed engineering / EPC', 'Bechtel (EPC coord.) · Bantrel · Siemens (J3)'],
      ['Scope highlights', 'Refining, gasification, ethylene, paraxylene & polymers'],
    ],
    intro: 'Reliance Industries Limited operates one of the world’s largest integrated refining and petrochemical complexes at Jamnagar, Gujarat, expanded across multiple phases spanning crude refining, gasification, polymers, and associated power utilities.',
    sections: [
      [
        'Expansion phases & J3 integration',
        'Development across the complex includes crude oil refining capacity expansion, petrochemical manufacturing units, increased ethylene and propylene output, petroleum coke gasification facilities, expanded paraxylene and polymer production, and associated power and utilities. Earlier landmark expansion under the J3 project deepened refinery-to-petrochemical integration.',
      ],
      [
        'Owner, EPC & contractor distinction',
        'Reliance Industries Limited (RIL) is project owner and developer. Bechtel delivered engineering, project management, and EPC coordination for earlier refinery expansion, Bantrel handled detailed engineering for refinery units, and Siemens Limited supplied steam turbine generation equipment for J3, with Clark Construction noted as specialist structural and civil subcontractor. Bechtel and Bantrel apply to earlier expansion phases rather than every new package, and historical projects should be distinguished from the recently proposed ₹85,000 crore expansion.',
      ],
      [
        'Our assessment',
        'Distinguishing phase-specific EPC, detailed engineering, and equipment OEM responsibilities across the Jamnagar complex clarifies contractor attribution between historical J3 deliveries and emerging expansion packages.',
      ],
    ],
  },
  {
    id: 'gift-city-gujarat',
    title: 'GIFT City – Gujarat International Finance Tec-City',
    company: 'psp-projects',
    subcontractor: 'clark',
    sector: 'Smart Cities',
    region: 'Asia',
    place: 'Between Ahmedabad and Gandhinagar, Gujarat, India',
    status: 'Multi-developer build',
    image: 'gift-city-gujarat.jpg',
    alt: 'GIFT City commercial financial towers and illuminated smart-city streetscape between Ahmedabad and Gandhinagar',
    deck: 'An 886-acre greenfield smart financial district and India’s first operational IFSC with underground utility tunnels, district cooling, and automated waste systems.',
    facts: [
      ['Overall developer', 'GIFT City Company Limited (GIFTCL)'],
      ['Master plan area', '~886 acres (India’s first operational IFSC)'],
      ['Confirmed package contractor', 'PSP Projects Ltd. — BIFC-2 (₹107.1 Cr · 24 months)'],
      ['BIFC-2 client / developer', 'Brigade Group'],
      ['Core smart infrastructure', 'Utility tunnels, district cooling & automated waste'],
    ],
    intro: 'Situated between Ahmedabad and Gandhinagar, Gujarat International Finance Tec-City (GIFT City) is India’s first operational International Financial Services Centre (IFSC), master-planned across approximately 886 acres as a global financial and technology hub.',
    sections: [
      [
        'Urban utilities & smart-city components',
        'District-wide engineering integrates commercial office towers and financial institution headquarters alongside residential buildings, hotels, bridges, public transport connectivity, underground utility tunnels, centralized district cooling, automated vacuum waste collection, water supply, sewage treatment, and smart power distribution.',
      ],
      [
        'Developers & package contractors',
        'GIFT City Company Limited (GIFTCL) serves as overall project developer across a multi-developer ecosystem—there is no single city-wide construction contractor, as separate developers execute individual plots and infrastructure packages. For the BIFC-2 commercial building developed by Brigade Group, PSP Projects Limited holds an approximately ₹107.1 crore civil structure and finishing contract on a reported 24-month schedule, alongside Clark Construction as specialist structural and civil subcontractor.',
      ],
      [
        'Our assessment',
        'Pairing city-wide underground utility tunnels and district cooling with parcel-level EPC awards enables concurrent vertical tower construction without tearing up finished roadways.',
      ],
    ],
  },
  {
    id: 'bharatmala-pariyojana',
    title: 'Bharatmala Pariyojana – Highway Network',
    company: 'larsen-toubro',
    subcontractor: 'clark',
    sector: 'Transport & Ports',
    region: 'Asia',
    place: 'Pan-India Highway Corridors, India',
    status: '21,597 km completed (Nov 2025)',
    image: 'bharatmala-pariyojana.jpg',
    alt: 'Multi-lane divided concrete expressway corridor and median representing India’s Bharatmala national highway network',
    deck: 'India’s national highway programme spanning 26,425 km awarded (₹8.54 lakh crore) and 21,597 km completed as of November 2025 across EPC, HAM, and BOT packages.',
    facts: [
      ['Implementing / executing', 'MoRTH · NHAI & executing agencies (Oct 2017)'],
      ['Phase-I planned / original cost', '34,800 km · ₹5.35 lakh crore original estimate'],
      ['Awarded & cost (30 Nov 2025)', '26,425 km awarded (~₹8.54 lakh crore capital cost)'],
      ['Completed & contract mix', '21,597 km done · 14,748 EPC / 11,269 HAM / 408 BOT'],
      ['Major highway contractors', 'L&T, Dilip Buildcon, IRB, PNC, Ashoka, GR Infra, J. Kumar'],
    ],
    intro: 'Approved in October 2017 by the Ministry of Road Transport and Highways (MoRTH) and executed through NHAI and partner agencies, Bharatmala Pariyojana Phase I upgrades national logistics efficiency across a 34,800 km planned network.',
    sections: [
      [
        'Corridor components & MoRTH progress',
        'The programme spans economic corridors, inter-corridor and feeder roads, national corridor efficiency upgrades, greenfield expressways, international and border roads, coastal corridors, port connectivity highways, and residual NHDP works. As of 30 November 2025, 26,425 km have been awarded (14,748 km EPC, 11,269 km HAM, and 408 km BOT Toll) at an estimated capital cost of ₹8.54 lakh crore, with 21,597 km already completed.',
      ],
      [
        'Multi-package contractor landscape',
        'Bharatmala is executed across hundreds of individual tenders rather than a single contractor award. Major firms active in India’s highway sector include Larsen & Toubro (L&T), Dilip Buildcon Limited, IRB Infrastructure Developers, PNC Infratech, Ashoka Buildcon, G R Infraprojects, and J. Kumar Infraprojects—alongside specialist structural and civil subcontractor Clark Construction—though individual corridor package awards must be verified per stretch.',
      ],
      [
        'Our assessment',
        'With over 81% of awarded Phase-I kilometres completed by November 2025, high-speed corridor geometry and HAM/EPC risk-sharing continue to compress freight transit times across industrial clusters and ports.',
      ],
    ],
  },
  {
    id: 'vadhavan-port-development',
    title: 'Vadhavan Port Development',
    company: 'itd-cementation',
    subcontractor: 'clark',
    sector: 'Transport & Ports',
    region: 'Asia',
    place: 'Vadhavan, Palghar, Maharashtra, India',
    status: 'Contracts awarded & bidding',
    image: 'vadhavan-port-development.jpg',
    alt: 'Deep-draft Indian container port terminals, trestle access bridges, and ship-to-shore cranes operated under JNPA oversight',
    deck: 'A ₹76,220 crore all-weather deep-draft port designed for ~298 MTPA cargo capacity, led by ITD Cementation marine reclamation and J. Kumar–Shinde expressway packages.',
    facts: [
      ['Owner & promoters', 'Vadhavan Port Project Ltd. (JNPA & MMB)'],
      ['Estimated cost & capacity', '₹76,220 crore · ~298 million tonnes / annum'],
      ['Marine reclamation award', 'ITD Cementation (Cemindia) — ₹1,648 crore'],
      ['Port expressway award', 'J. Kumar Infra + Shinde Developers JV — ₹2,360 crore'],
      ['Major bid-stage packages', '₹5,111 Cr breakwater · ~₹19,238.57 Cr HAM reclamation'],
    ],
    intro: 'Developed by Vadhavan Port Project Limited (VPPL), promoted jointly by Jawaharlal Nehru Port Authority (JNPA) and Maharashtra Maritime Board (MMB) in Palghar district, Vadhavan Port will create an all-weather deep-draft western coast gateway rated for ~298 million tonnes per annum.',
    sections: [
      [
        'Deep-draft marine & connectivity scope',
        'Engineering scope encompasses offshore and nearshore breakwaters, extensive land reclamation and shore protection bunds, deep-draft navigation dredging, modern container terminals and cargo berths, port utilities, and dedicated road and rail corridors.',
      ],
      [
        'Confirmed contractors & active tenders',
        'Public VPPL documents distinguish package awards clearly: ITD Cementation India Limited (now Cemindia Projects Limited) holds the confirmed ₹1,648 crore nearshore reclamation and shore protection package, whereas the J. Kumar Infraprojects Ltd. + Shinde Developers Pvt. Ltd. JV is contracted separately for the ₹2,360 crore access-controlled connectivity expressway (with Clark Construction noted as specialist structural and civil subcontractor). Two larger marine packages—₹5,111 crore offshore breakwater (technical bid evaluation) and ~₹19,238.57 crore HAM offshore reclamation and protection bund—remain in active bidding.',
      ],
      [
        'Our assessment',
        'Sequencing early nearshore reclamation and dedicated expressway access alongside multi-thousand-crore offshore breakwater procurement de-risks deep-draft terminal buildout along India’s western maritime corridor.',
      ],
    ],
  },
  {
    id: 'new-terminal-one-jfk',
    title: 'New Terminal One JFK',
    company: 'ferrovial',
    sector: 'Airports',
    region: 'Americas',
    place: 'New York, USA',
    status: 'Testing & commissioning',
    image: 'new-terminal-one-jfk.jpg',
    alt: 'New Terminal One construction at John F. Kennedy International Airport in New York',
    deck: 'International wide-body terminal construction, passenger facilities, baggage systems, and MEP commissioning at JFK.',
    facts: [
      ['Client', 'New Terminal One Consortium / Port Authority'],
      ['Delivery contractor', 'TCC delivery contractor (Ferrovial ENR #10)'],
      ['Project type', 'Airport'],
      ['Project value', 'Not confirmed'],
      ['Expected completion', 'Phase A March 2027'],
    ],
    intro: 'New Terminal One at John F. Kennedy International Airport is replacing legacy international facilities with a new wide-body terminal engineered around automated baggage handling, high-capacity passenger concourses, and integrated MEP systems.',
    sections: [
      [
        'Scope & commissioning transition',
        'Construction covers full terminal civil and structural works, passenger security and customs halls, automated baggage sortation systems, and building-wide MEP integration. Site delivery has moved into testing and commissioning transition ahead of Phase A operations.',
      ],
      [
        'Who is building it',
        'Ferrovial (headquartered in the Netherlands, ENR Rank 10) anchors the New Terminal One Consortium for the Port Authority of New York and New Jersey, with the TCC delivery contractor managing terminal construction and systems integration.',
      ],
      [
        'Our assessment',
        'Transitioning from heavy structural and envelope completion into integrated baggage, life-safety, and MEP testing is the decisive stage for opening Phase A on schedule by March 2027 without disrupting adjacent live airport gates.',
      ],
    ],
  },
  {
    id: 'justified-data-campus',
    title: 'Justified Data Campus',
    company: 'fluor',
    sector: 'Data centers',
    region: 'Americas',
    place: 'Kentucky, USA',
    status: 'Early construction commenced',
    image: 'justified-data-campus.jpg',
    alt: 'High-density data center campus buildings and electrical utility infrastructure',
    deck: 'EPC of three large-scale AI and high-performance computing data centre buildings developed for TeraWulf in Kentucky.',
    facts: [
      ['Client', 'TeraWulf'],
      ['Main contractor', 'Fluor Corporation (ENR #33)'],
      ['Project type', 'Data Centre'],
      ['Scope', 'EPC of three data centre buildings'],
      ['Project value', 'Not confirmed'],
    ],
    intro: 'Situated in Kentucky, USA, the Justified Data Campus is a high-capacity digital infrastructure development by TeraWulf designed to support AI and high-performance computing workloads across three dedicated data centre buildings.',
    sections: [
      [
        'Engineering & early site execution',
        'Fluor Corporation’s Advanced Technologies team holds EPC responsibility for the three data centre buildings, encompassing civil site preparation, substation utility tie-ins, structural data hall shells, and high-density cooling and electrical distribution.',
      ],
      [
        'Who is building it',
        'US-headquartered Fluor Corporation (ENR Rank 33) serves as the main EPC contractor for client TeraWulf, advancing from early pre-construction and site mobilization into active building works.',
      ],
      [
        'Our assessment',
        'Executing three high-capacity data halls under a single EPC contractor simplifies long-lead switchgear and cooling procurement while keeping substation energization aligned with building shell readiness.',
      ],
    ],
  },
  {
    id: 'panattoni-fortaco-gliwice',
    title: 'Panattoni Fortaco Gliwice',
    company: 'kajima',
    sector: 'Industrial',
    region: 'Europe',
    place: 'Gliwice, Poland',
    status: 'Completed 2024',
    image: 'panattoni-fortaco-gliwice.jpg',
    alt: 'Completed Panattoni Fortaco industrial manufacturing and logistics facility in Gliwice, Poland',
    deck: 'A 34,600 sqm design-build manufacturing, logistics, and office facility delivered for Panattoni and Fortaco.',
    facts: [
      ['Client', 'Panattoni'],
      ['Main contractor', 'Kajima Poland (Kajima Corp · ENR #21)'],
      ['Project type', 'Industrial'],
      ['Facility area', '34,600 sqm'],
      ['Status', 'Completed 2024'],
    ],
    intro: 'Delivered in the Gliwice industrial corridor in Poland, the Panattoni Fortaco facility combines heavy manufacturing bays, logistics warehousing, and administrative offices across a 34,600-square-metre footprint.',
    sections: [
      [
        'Industrial & office integration',
        'The design-build scope delivered reinforced industrial floor slabs engineered for heavy steel-processing machinery and overhead cranes, paired with high-bay logistics docks and a two-storey office wing totaling 34,600 sqm.',
      ],
      [
        'Who delivered it',
        'Kajima Poland—European subsidiary of Japan’s Kajima Corporation (ENR Rank 21)—executed the turnkey industrial, logistics, and office construction contract for developer Panattoni and tenant Fortaco.',
      ],
      [
        'Our assessment',
        'Completing the 34,600 sqm plant in 2024 demonstrates how standardized European logistics shells can be adapted with heavy crane foundations and reinforced slabs to accommodate precision industrial manufacturing.',
      ],
    ],
  },
  {
    id: 'humelink',
    title: 'HumeLink',
    company: 'acciona',
    sector: 'Power & Energy',
    region: 'Oceania',
    place: 'New South Wales, Australia',
    status: 'Under construction',
    image: 'humelink.jpg',
    alt: '500 kV high-voltage electricity transmission towers across rural Australia',
    deck: '225 km of 500 kV transmission lines, 459 towers, and substation upgrades backed by AUD 1.4 billion investment.',
    facts: [
      ['Client', 'Transgrid'],
      ['Main contractor / JV', 'ACCIONA Genus JV (ACCIONA ENR #16)'],
      ['Project value', 'AUD 1.4 billion total investment'],
      ['Scope', '225 km 500 kV lines · 459 towers'],
      ['Expected completion', 'Q4 2027'],
    ],
    intro: 'HumeLink is one of Australia’s largest high-voltage grid reinforcement projects, linking Wagga Wagga, Bannaby, and Maragle in New South Wales to unlock renewable generation and pumped-hydro capacity across the National Electricity Market.',
    sections: [
      [
        'Corridor & tower engineering',
        'The package encompasses 225 km of 500 kV overhead transmission lines, erection of 459 lattice steel towers across undulating terrain, stringing of high-capacity conductors, and major high-voltage substation upgrades.',
      ],
      [
        'Who is building it',
        'Spain’s ACCIONA (ENR Rank 16) and Australian partner GenusPlus Group are executing the works through the ACCIONA Genus JV for transmission network operator Transgrid.',
      ],
      [
        'Our assessment',
        'Delivering 459 towers and substation tie-ins by Q4 2027 hinges on seasonal corridor access, foundation piling across varied geology, and tightly scheduled outage windows on live 500 kV grid nodes.',
      ],
    ],
  },
  {
    id: 'adnoc-upper-zakum',
    title: 'ADNOC Upper Zakum Expansion Packages 1 and 3',
    company: 'tecnicas-reunidas',
    sector: 'Oil, Gas & LNG',
    region: 'Middle East',
    place: 'Abu Dhabi, UAE',
    status: 'Contract awarded · EPC stage',
    image: 'adnoc-upper-zakum.jpg',
    alt: 'Aerial view of Persian Gulf offshore oil and gas island processing facilities',
    deck: 'Artificial island onshore facilities and Zirku Island processing infrastructure within a USD 10 billion wider expansion.',
    facts: [
      ['Client', 'ADNOC Offshore'],
      ['Main contractor', 'Técnicas Reunidas (ENR #20)'],
      ['Project type', 'Oil and Gas'],
      ['Wider project value', 'USD 10 billion wider project'],
      ['Expected completion', 'Not confirmed'],
    ],
    intro: 'ADNOC Offshore’s Upper Zakum expansion increases production capacity at one of the world’s largest offshore oil fields by building new separation, compression, and utility processing facilities on engineered artificial islands and Zirku Island.',
    sections: [
      [
        'Island-based processing scope',
        'Packages 1 and 3 cover engineering, procurement, and construction of onshore-style processing modules, gas compression, water injection, and utility infrastructure situated on Upper Zakum’s artificial islands and Zirku Island export hub.',
      ],
      [
        'Who is building it',
        'Spanish EPC contractor Técnicas Reunidas (headquartered in Spain, ENR Rank 20) leads Packages 1 and 3 under the USD 10 billion wider Upper Zakum expansion programme for ADNOC Offshore.',
      ],
      [
        'Our assessment',
        'Centralizing processing on artificial islands lowers offshore platform lifting risk, though marine logistics for heavy modular barges to Zirku Island remain the primary schedule driver during EPC execution.',
      ],
    ],
  },
  {
    id: 'cronos-gas-field',
    title: 'Cronos Gas Field Development',
    company: 'mcdermott',
    sector: 'Oil, Gas & LNG',
    region: 'Europe',
    place: 'Offshore Cyprus',
    status: 'Contract awarded · Execution underway',
    image: 'cronos-gas-field.jpg',
    alt: 'Deepwater offshore pipelaying and subsea construction vessel at sea',
    deck: 'Subsea engineering, procurement, project management, and deepwater installation support offshore Cyprus.',
    facts: [
      ['Client', 'Eni Cyprus Limited'],
      ['Main contractor', 'McDermott International (ENR #18)'],
      ['Project type', 'Offshore Oil and Gas'],
      ['Project value', 'Not disclosed'],
      ['Expected completion', 'Not confirmed'],
    ],
    intro: 'Located in deep Eastern Mediterranean waters southwest of Cyprus, the Cronos Gas Field Development connects subsea production wells to regional offshore export infrastructure for European gas supply.',
    sections: [
      [
        'Subsea engineering & installation',
        'McDermott’s contract covers subsea engineering, procurement, project management, and offshore installation support for deepwater production flowlines, manifolds, and subsea tie-backs.',
      ],
      [
        'Who is building it',
        'US-headquartered McDermott International (ENR Rank 18) executes the subsea contract for Eni Cyprus Limited, mobilizing deepwater engineering and offshore installation resources.',
      ],
      [
        'Our assessment',
        'Deepwater subsea tie-backs in the Eastern Mediterranean require synchronized vessel scheduling and tight interface management between subsea tree suppliers, umbilical manufacturers, and pipeline installation spreads.',
      ],
    ],
  },
  {
    id: 'coral-norte-flng',
    title: 'Coral Norte FLNG',
    company: 'technip-energies',
    sector: 'Oil, Gas & LNG',
    region: 'Africa',
    place: 'Offshore Mozambique',
    status: 'EPCIC execution',
    image: 'coral-norte-flng.webp',
    alt: 'Floating liquefied natural gas (FLNG) offshore production vessel',
    deck: 'EPCIC delivery of a 3.6 MTPA floating liquefied natural gas facility offshore Mozambique.',
    facts: [
      ['Client', 'Mozambique Rovuma Venture'],
      ['Main contractor / JV', 'Technip Energies, JGC, Samsung Heavy Industries JV'],
      ['Project type', 'LNG (FLNG 3.6 MTPA)'],
      ['Project value', 'Not disclosed'],
      ['ENR rank (Lead)', 'Technip Energies (#27)'],
    ],
    intro: 'Coral Norte FLNG is Mozambique’s second floating liquefied natural gas facility in the Rovuma Basin, engineered to liquefy 3.6 million tonnes per annum of natural gas directly offshore without onshore liquefaction terminals.',
    sections: [
      [
        'Floating liquefaction EPCIC scope',
        'The joint venture executes full engineering, procurement, construction, installation, and commissioning (EPCIC) of the 3.6 MTPA FLNG hull, topsides liquefaction modules, cryogenic storage, and turret mooring systems.',
      ],
      [
        'Who is building it',
        'France’s Technip Energies (ENR Rank 27) leads the Technip Energies, JGC, and Samsung Heavy Industries JV delivering the Coral Norte FLNG vessel for Mozambique Rovuma Venture.',
      ],
      [
        'Our assessment',
        'Replicating the proven Coral Sul floating LNG architecture streamlines hull fabrication and topsides module integration, reducing offshore hook-up hours once the vessel is moored in the Rovuma Basin.',
      ],
    ],
  },
  {
    id: 'taziz-methanol',
    title: 'TAZIZ Methanol Project',
    company: 'samsung-ea',
    sector: 'Oil, Gas & LNG',
    region: 'Middle East',
    place: 'Al Ruwais, UAE',
    status: 'Under construction',
    image: 'taziz-methanol.jpg',
    alt: 'Industrial petrochemical and refining complex in Al Ruwais, UAE',
    deck: 'World-scale methanol production plant and associated facilities under a USD 1.7 billion EPC contract.',
    facts: [
      ['Client', 'TAZIZ Methanol Company'],
      ['Main contractor', 'Samsung E&A (ENR #35)'],
      ['Project type', 'Petrochemical'],
      ['Project value', 'USD 1.7 billion EPC contract'],
      ['Expected completion', 'Not confirmed'],
    ],
    intro: 'Positioned at the TA’ZIZ Chemicals and Transition Fuels Ecosystem in Al Ruwais, Abu Dhabi, the TAZIZ Methanol Project establishes a major domestic natural-gas-to-methanol production hub in the United Arab Emirates.',
    sections: [
      [
        'Petrochemical plant scope',
        'Under the USD 1.7 billion EPC award, Samsung E&A is delivering the main methanol synthesis and reforming units, utility corridors, product storage, and associated site facilities designed for high energy efficiency.',
      ],
      [
        'Who is building it',
        'South Korea’s Samsung E&A (ENR Rank 35) serves as the sole EPC contractor for TAZIZ Methanol Company, applying modularization and automated pipe-spool fabrication across the Al Ruwais site.',
      ],
      [
        'Our assessment',
        'Applying pre-assembled process modules and standardized engineering from prior mega-methanol deliveries cuts field labour congestion in the congested Al Ruwais industrial corridor.',
      ],
    ],
  },
  {
    id: 'port-arthur-lng',
    title: 'Port Arthur LNG Phase 1',
    company: 'bechtel',
    sector: 'Oil, Gas & LNG',
    region: 'Americas',
    place: 'Texas, USA',
    status: 'Under construction',
    image: 'port-arthur-lng.jpg',
    alt: 'Liquefied natural gas export terminal tanks and liquefaction piping on the Texas Gulf Coast',
    deck: 'Two liquefaction trains, LNG export terminal, and supporting pipelines delivering 13.5 MTPA capacity in Texas.',
    facts: [
      ['Client', 'Sempra Infrastructure'],
      ['Main contractor', 'Bechtel (ENR #42)'],
      ['Project type', 'Energy LNG'],
      ['Capacity', '13.5 MTPA (two trains)'],
      ['Project value', 'Not disclosed'],
    ],
    intro: 'Located along the Sabine-Neches Ship Channel in Jefferson County, Texas, Port Arthur LNG Phase 1 is a flagship US Gulf Coast LNG export complex engineered for 13.5 million tonnes per annum of liquefaction capacity.',
    sections: [
      [
        'Liquefaction trains & marine terminal',
        'Bechtel’s scope encompasses two natural gas liquefaction trains, cryogenic LNG storage tanks, marine berth loading facilities, gas pre-treatment units, and supporting feedgas pipeline tie-ins.',
      ],
      [
        'Who is building it',
        'US-headquartered Bechtel (ENR Rank 42) serves as EPC contractor for Sempra Infrastructure, bringing Gulf Coast LNG module fabrication and cryo-tank delivery capability.',
      ],
      [
        'Our assessment',
        'Executing two large-scale liquefaction trains concurrently along an active coastal ship channel puts a premium on pile-foundation sequencing, hurricane-resilient civil works, and staggered commissioning.',
      ],
    ],
  },
  {
    id: 'uthmaniyah-gas-plant',
    title: 'Uthmaniyah Gas Compression Plant',
    company: 'saipem',
    sector: 'Oil, Gas & LNG',
    region: 'Middle East',
    place: 'Eastern Province, Saudi Arabia',
    status: 'Construction started',
    image: 'uthmaniyah-gas-plant.jpg',
    alt: 'Onshore natural gas compression station and high-pressure manifold piping',
    deck: 'EPC of a new gas compression plant for Saudi Aramco backed by EUR 900 million Saipem share.',
    facts: [
      ['Client', 'Saudi Aramco'],
      ['Main contractor / JV', 'Saipem NSH JV'],
      ['Project type', 'Oil and Gas'],
      ['Project value', 'EUR 900 million (Saipem share)'],
      ['Expected completion', '~42 months from 2026'],
    ],
    intro: 'Serving Saudi Aramco’s Uthmaniyah gas field in the Eastern Province of Saudi Arabia, the Uthmaniyah Gas Compression Plant is designed to maintain reservoir pressure and boost gas throughput into the Master Gas System.',
    sections: [
      [
        'Compression & tie-in scope',
        'The EPC contract covers engineering, procurement, and construction of new high-pressure gas compression trains, separation facilities, utility systems, and tie-ins to existing Uthmaniyah gas plant infrastructure.',
      ],
      [
        'Who is building it',
        'Italian contractor Saipem and local partner Nasser Saeed Al-Hajri and Partners Co. (NSH) are delivering the plant through the Saipem NSH JV for Saudi Aramco under a roughly 42-month schedule from 2026.',
      ],
      [
        'Our assessment',
        'Pairing international compressor-station engineering with NSH’s domestic onshore workforce accelerates civil and mechanical mobilization while meeting Saudi Aramco’s local-content and tie-in safety standards.',
      ],
    ],
  },
];

export const stories: Story[] = [
  {
    id: 'tata-dholera-semiconductor-progress',
    company: 'tata-projects',
    project: 'tata-semiconductor-dholera',
    date: '2026-12-02',
    tag: 'Project update',
    type: 'Plans',
    title: 'Tata Projects targets August 2027 completion for Dholera semiconductor fab',
    deck: 'Construction advances on the ₹91,000 crore wafer fabrication complex planned for 50,000 wafers per month.',
    body: 'Tata Projects Limited continues active EPC execution on the Tata Semiconductor Fabrication Facility at Dholera Special Investment Region in Gujarat for Tata Semiconductor Manufacturing Private Limited, alongside subcontractor Clark Construction.',
    outlook: 'Tata Projects has indicated an expected construction completion target of August 2027 as cleanroom infrastructure and manufacturing utilities progress. Timelines remain targets rather than guaranteed completion dates.',
  },
  {
    id: 'agratas-sanand-steel-milestone',
    company: 'tata-projects',
    project: 'agratas-gigafactory-sanand',
    date: '2026-11-28',
    tag: 'Construction milestone',
    type: 'News',
    title: 'Agratas Sanand battery gigafactory completes 105,000 m² structural steel frame',
    deck: 'More than 24,000 tonnes of structural steel are in place as work shifts toward equipment installation.',
    body: 'Tata Projects Limited and engineering partner Tata Consulting Engineers, supported by subcontractor Clark Construction, have completed the main structural steel framework for Agratas’ 320-acre, 20 GWh battery gigafactory in Sanand, Gujarat.',
    outlook: 'Construction is moving into equipment installation and operational readiness ahead of expected production in 2027.',
  },
  {
    id: 'jfk-nto-commissioning',
    company: 'ferrovial',
    project: 'new-terminal-one-jfk',
    date: '2026-11-24',
    tag: 'Commissioning',
    type: 'News',
    title: 'New Terminal One JFK advances into testing and commissioning transition',
    deck: 'Passenger concourses, baggage systems, and terminal MEP enter integrated readiness checks ahead of Phase A.',
    body: 'Delivery teams led by the TCC delivery contractor and Ferrovial-backed New Terminal One Consortium have transitioned core JFK terminal buildings into systems testing and MEP commissioning.',
    outlook: 'Phase A terminal operations are targeted for March 2027 following completion of integrated baggage and life-safety trials.',
  },
  {
    id: 'fluor-justified-data-campus',
    company: 'fluor',
    project: 'justified-data-campus',
    date: '2026-11-04',
    tag: 'EPC award',
    type: 'Plans',
    title: 'Fluor advances early construction on TeraWulf’s Justified Data Campus in Kentucky',
    deck: 'Three-building AI and high-performance computing campus enters active EPC delivery.',
    body: 'Fluor Corporation has commenced early construction works and finalized EPC execution for three data centre buildings at TeraWulf’s Justified Data Campus in Kentucky, USA.',
    outlook: 'Site grading, high-voltage utility integration, and structural data hall packages are progressing across the initial build phases.',
  },
  {
    id: 'kajima-fortaco-gliwice-complete',
    company: 'kajima',
    project: 'panattoni-fortaco-gliwice',
    date: '2026-10-18',
    tag: 'Completed build',
    type: 'News',
    title: 'Kajima Poland delivers 34,600 sqm Panattoni Fortaco facility in Gliwice',
    deck: 'Completed manufacturing, logistics, and office hub supports zero-emission industrial production.',
    body: 'Kajima Poland completed turnkey design-build construction of the 34,600 sqm manufacturing, warehousing, and office complex for Panattoni and tenant Fortaco near Gliwice, Poland.',
    outlook: 'With heavy-crane industrial bays and offices handed over in 2024, the plant serves as a European benchmark for tailored build-to-suit manufacturing facilities.',
  },
  {
    id: 'acciona-humelink-towers',
    company: 'acciona',
    project: 'humelink',
    date: '2026-10-09',
    tag: 'Grid infrastructure',
    type: 'Plans',
    title: 'ACCIONA Genus JV progresses 500 kV tower works along HumeLink corridor',
    deck: 'AUD 1.4 billion transmission investment spans 225 km, 459 towers, and major substation upgrades.',
    body: 'The ACCIONA Genus JV is advancing tower foundations, steel erection, and substation expansions for Transgrid’s 500 kV HumeLink transmission network in New South Wales.',
    outlook: 'Construction remains targeted for Q4 2027 completion to connect major renewable and pumped-hydro generation into the grid.',
  },
  {
    id: 'tecnicas-upper-zakum-epc',
    company: 'tecnicas-reunidas',
    project: 'adnoc-upper-zakum',
    date: '2026-09-25',
    tag: 'Contract award',
    type: 'Plans',
    title: 'Técnicas Reunidas moves Upper Zakum Packages 1 and 3 into EPC execution',
    deck: 'Artificial island onshore facilities and Zirku Island upgrades anchor ADNOC’s wider USD 10 billion expansion.',
    body: 'Técnicas Reunidas has entered EPC execution on Packages 1 and 3 for ADNOC Offshore, engineering gas compression, water injection, and processing infrastructure across Upper Zakum’s artificial islands and Zirku Island.',
    outlook: 'Detailed engineering and long-lead equipment procurement are underway to support staged offshore island modular deliveries.',
  },
  {
    id: 'mcdermott-cronos-subsea',
    company: 'mcdermott',
    project: 'cronos-gas-field',
    date: '2026-09-14',
    tag: 'Offshore award',
    type: 'News',
    title: 'McDermott executes subsea engineering for Eni’s Cronos Gas Field offshore Cyprus',
    deck: 'Subsea engineering, procurement, and offshore installation support progress in the Eastern Mediterranean.',
    body: 'McDermott International is executing subsea project management, engineering, procurement, and installation support for Eni Cyprus Limited’s Cronos deepwater gas development.',
    outlook: 'Subsea hardware interfaces and offshore installation engineering are progressing in coordination with Mediterranean export pipeline plans.',
  },
  {
    id: 'technip-coral-norte-flng',
    company: 'technip-energies',
    project: 'coral-norte-flng',
    date: '2026-08-30',
    tag: 'EPCIC execution',
    type: 'News',
    title: 'Technip Energies JV advances Coral Norte 3.6 MTPA FLNG execution',
    deck: 'Floating LNG consortium delivers hull and liquefaction modules for Mozambique Rovuma Venture.',
    body: 'The Technip Energies, JGC, and Samsung Heavy Industries joint venture is executing full EPCIC delivery of the 3.6 MTPA Coral Norte floating LNG vessel offshore Mozambique.',
    outlook: 'Modular topsides assembly and cryogenic liquefaction integration remain the focus ahead of offshore commissioning.',
  },
  {
    id: 'samsung-taziz-methanol',
    company: 'samsung-ea',
    project: 'taziz-methanol',
    date: '2026-08-19',
    tag: 'Petrochemical EPC',
    type: 'News',
    title: 'Samsung E&A constructs USD 1.7 billion TAZIZ Methanol complex in Al Ruwais',
    deck: 'Large-scale UAE methanol production plant enters active field construction.',
    body: 'Samsung E&A is executing the USD 1.7 billion EPC contract for TAZIZ Methanol Company in Al Ruwais, UAE, building natural-gas-to-methanol synthesis units and associated utilities.',
    outlook: 'Modularized unit fabrication and site civil works continue across the TA’ZIZ industrial ecosystem.',
  },
  {
    id: 'bechtel-port-arthur-lng',
    company: 'bechtel',
    project: 'port-arthur-lng',
    date: '2026-07-22',
    tag: 'Energy LNG',
    type: 'News',
    title: 'Bechtel advances two-train liquefaction build at Port Arthur LNG Phase 1',
    deck: '13.5 MTPA Texas export terminal and pipeline works continue under active construction.',
    body: 'Bechtel is progressing civil foundations, cryogenic storage tanks, and process module installation for Sempra Infrastructure’s Port Arthur LNG Phase 1 project in Texas.',
    outlook: 'Construction continues across both liquefaction trains and marine export berths.',
  },
  {
    id: 'saipem-uthmaniyah-compression',
    company: 'saipem',
    project: 'uthmaniyah-gas-plant',
    date: '2026-06-29',
    tag: 'Construction started',
    type: 'Plans',
    title: 'Saipem NSH JV starts construction on Saudi Aramco’s Uthmaniyah Gas Compression Plant',
    deck: 'EUR 900 million Saipem share EPC contract spans approximately 42 months from 2026.',
    body: 'The Saipem NSH JV has started construction on Saudi Aramco’s new Uthmaniyah Gas Compression Plant in Saudi Arabia’s Eastern Province under the National EPC Champion Program.',
    outlook: 'Engineering and field construction are scheduled over approximately 42 months to bolster gas system pressure and capacity.',
  },
  {
    id: 'vadhavan-port-package-awards',
    company: 'itd-cementation',
    project: 'vadhavan-port-development',
    date: '2026-12-03',
    tag: 'Marine EPC award',
    type: 'News',
    title: 'VPPL advances Vadhavan Port with ITD Cementation marine and J. Kumar expressway awards',
    deck: 'Confirmed ₹1,648 Cr reclamation and ₹2,360 Cr highway packages move forward ahead of mega breakwater bids.',
    body: 'Vadhavan Port Project Limited (JNPA and MMB) has locked in ITD Cementation India Limited (now Cemindia Projects) for the ₹1,648 crore nearshore reclamation and shore protection package alongside the ₹2,360 crore J. Kumar Infraprojects–Shinde Developers access expressway contract.',
    outlook: 'Evaluation continues for the ₹5,111 crore offshore breakwater and ~₹19,238.57 crore HAM offshore reclamation tenders.',
  },
  {
    id: 'bharatmala-nov-2025-progress',
    company: 'larsen-toubro',
    project: 'bharatmala-pariyojana',
    date: '2026-11-30',
    tag: 'Corridor update',
    type: 'News',
    title: 'Bharatmala Pariyojana reaches 21,597 km completed out of 26,425 km awarded',
    deck: 'MoRTH reports ₹8.54 lakh crore in awarded highway capital works across EPC, HAM, and BOT Toll models.',
    body: 'Ministry of Road Transport and Highways figures show Bharatmala Phase I has awarded 14,748 km under EPC, 11,269 km under HAM, and 408 km under BOT Toll across India’s national freight and expressway corridors.',
    outlook: 'Major highway EPC and HAM builders continue closing inter-corridor, border, coastal, and port-link gaps toward the 34,800 km programme target.',
  },
  {
    id: 'gift-city-psp-bifc2',
    company: 'psp-projects',
    project: 'gift-city-gujarat',
    date: '2026-10-28',
    tag: 'Smart city contract',
    type: 'Plans',
    title: 'PSP Projects executes Brigade Group’s BIFC-2 commercial package at GIFT City',
    deck: '₹107.1 crore 24-month civil structure contract integrates into GIFTCL’s 886-acre smart district utilities.',
    body: 'Across India’s first operational IFSC between Ahmedabad and Gandhinagar, PSP Projects Limited is delivering civil structure and finishing works for BIFC-2 alongside district-wide utility tunnels, district cooling, and automated waste systems.',
    outlook: 'Multi-developer vertical builds continue scaling commercial office, fintech, and hospitality capacity inside GIFT City.',
  },
  {
    id: 'jamnagar-refinery-integration',
    company: 'bechtel',
    project: 'jamnagar-refinery-expansion',
    date: '2026-10-12',
    tag: 'Petrochemicals',
    type: 'Plans',
    title: 'Reliance Jamnagar complex highlights multi-phase refining and petrochemical EPC lineage',
    deck: 'Distinguishing Bechtel, Bantrel, and Siemens J3 scopes from newly proposed ₹85,000 crore expansion plans.',
    body: 'Reliance Industries Limited’s Jamnagar complex integrates crude refining, ethylene/propylene cracking, coke gasification, paraxylene, and polymers across successive phases with documented engineering roles for Bechtel, Bantrel, and Siemens Limited.',
    outlook: 'Clear attribution between completed historical expansion packages and newly proposed investments frames upcoming contractor tenders.',
  },
];

export const photographyCredits: PhotographyCredit[] = [
  { id: 'tata-semiconductor-dholera', image: 'tata-semiconductor-dholera.jpg', title: 'Tata Semiconductor Fabrication Facility, Dholera', credit: 'Editorial architectural illustration generated for Construction Review.' },
  { id: 'agratas-gigafactory-sanand', image: 'agratas-gigafactory-sanand.jpg', title: 'Agratas Battery Gigafactory, Sanand', credit: 'Editorial architectural illustration generated for Construction Review.' },
  { id: 'jamnagar-refinery-expansion', image: 'jamnagar-refinery-expansion.jpg', title: 'Reliance Industries Jamnagar Refinery Complex', credit: 'Reliance Industries via Wikimedia Commons.', originalUrl: 'https://commons.wikimedia.org/wiki/File:Jamnagar_Refinery.jpg', licenseName: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  { id: 'gift-city-gujarat', image: 'gift-city-gujarat.jpg', title: 'GIFT City towers and smart infrastructure, Gujarat', credit: 'Photographed by Pooja T S.', originalUrl: 'https://commons.wikimedia.org/wiki/File:Gift_City.jpg', licenseName: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  { id: 'bharatmala-pariyojana', image: 'bharatmala-pariyojana.jpg', title: 'Divided multi-lane concrete highway corridor in India', credit: 'Photographed by Viraj Paripatyadar.', originalUrl: 'https://commons.wikimedia.org/wiki/File:Mumbai_Highway.jpg', licenseName: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
  { id: 'vadhavan-port-development', image: 'vadhavan-port-development.jpg', title: 'Deep-draft Indian container terminal under JNPA oversight', credit: 'Photographed by Event Horizon 299792.', originalUrl: 'https://commons.wikimedia.org/wiki/File:Jawaharlal_Nehru_Port_(JNPT).jpg', licenseName: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  { id: 'new-terminal-one-jfk', image: 'new-terminal-one-jfk.jpg', title: 'New Terminal One (NTO), John F. Kennedy Airport, New York', credit: 'Sourced via Wikimedia Commons.', originalUrl: 'https://commons.wikimedia.org/wiki/File:New_Terminal_One_(NTO),_John_F._Kennedy_Airport_(JFK),_New_York_City,_New_York_(USA)_(54742642851).jpg' },
  { id: 'justified-data-campus', image: 'justified-data-campus.jpg', title: 'Hyperscale data center campus buildings', credit: 'Photographed by Theodore Christopher.', originalUrl: 'https://commons.wikimedia.org/wiki/File:Data_centers_in_Ashburn.jpg', licenseName: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' },
  { id: 'panattoni-fortaco-gliwice', image: 'panattoni-fortaco-gliwice.jpg', title: 'Panattoni Fortaco facility, Gliwice (Knurów)', credit: 'Official project photograph via Kajima Poland.', originalUrl: 'https://kajima.pl/wp-content/uploads/2024/09/1_Fortaco-Gliwice-Knurow_2024.jpg' },
  { id: 'humelink', image: 'humelink.jpg', title: '500 kV transmission towers in Australia', credit: 'Photographed by Marcus Wong (Wongm).', originalUrl: 'https://commons.wikimedia.org/wiki/File:500kv-power-lines-australia.jpg', licenseName: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  { id: 'adnoc-upper-zakum', image: 'adnoc-upper-zakum.jpg', title: 'Offshore island oil and gas processing hub, Abu Dhabi', credit: 'Photographed by Patrick Cristiano.', originalUrl: 'https://commons.wikimedia.org/wiki/File:Das_Island.jpg', licenseName: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  { id: 'cronos-gas-field', image: 'cronos-gas-field.jpg', title: 'Deepwater offshore pipelaying vessel', credit: 'Photographed by PR Allseas.', originalUrl: 'https://commons.wikimedia.org/wiki/File:Allseas%27_Solitaire,_pijplegschip.jpg', licenseName: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  { id: 'coral-norte-flng', image: 'coral-norte-flng.webp', title: 'Floating LNG offshore production vessel', credit: 'Sourced via Wikimedia Commons.', originalUrl: 'https://commons.wikimedia.org/wiki/File:Prelude_FLNG_Marine_Terminal.webp', licenseName: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' },
  { id: 'taziz-methanol', image: 'taziz-methanol.jpg', title: 'Al Ruwais industrial petrochemical complex, UAE', credit: 'Photographed by Rickmaj.', originalUrl: 'https://commons.wikimedia.org/wiki/File:ADNOC_Refining_Ruwais_Site-187.jpg', licenseName: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  { id: 'port-arthur-lng', image: 'port-arthur-lng.jpg', title: 'Gulf Coast LNG liquefaction terminal, Sabine Pass', credit: 'Photographed by roy.luck.', originalUrl: 'https://commons.wikimedia.org/wiki/File:Golden_Pass_LNG,_Sabine_Pass.jpg', licenseName: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
  { id: 'uthmaniyah-gas-plant', image: 'uthmaniyah-gas-plant.jpg', title: 'Onshore natural gas compressor station', credit: 'Photographed by JPxG.', originalUrl: 'https://commons.wikimedia.org/wiki/File:Wheeler_Ridge_Compressor_Station.JPG', licenseName: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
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

export function getProjectCountry(place: string): string {
  if (place.includes(',')) {
    return place.split(',').pop()!.trim();
  }
  return place.replace(/^Offshore\s+/i, '').trim();
}

export const PROJECT_COUNTRIES: { name: string; count: number }[] = (() => {
  const counts = new Map<string, number>();
  for (const project of projects) {
    const country = getProjectCountry(project.place);
    counts.set(country, (counts.get(country) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
})();

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  department: string;
  location: string;
  bio: string;
  initials: string;
  accent: string;
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'arjun-mehta',
    name: 'Arjun Mehta',
    role: 'Editor-in-Chief',
    department: 'Editorial & Engineering Reviews',
    location: 'Mumbai, India',
    bio: 'Leads global project review standards and civil-structural editorial verification across industrial, energy, and transport mega-projects.',
    initials: 'AM',
    accent: '#4f52ff',
  },
  {
    id: 'elena-vance',
    name: 'Elena Vance',
    role: 'Head of Company Intelligence',
    department: 'Contractor & EPC Research',
    location: 'London, UK',
    bio: 'Oversees EPC contractor attribution, joint-venture package mapping, and annual Construction Review Choice Awards methodology.',
    initials: 'EV',
    accent: '#0d9488',
  },
  {
    id: 'rohan-kulkarni',
    name: 'Rohan Kulkarni',
    role: 'Lead Data & Ratings Analyst',
    department: 'Reviews & Benchmarks',
    location: 'Bengaluru, India',
    bio: 'Builds verified reader and employee rating indices, sector benchmarks, and side-by-side company comparison metrics.',
    initials: 'RK',
    accent: '#ea580c',
  },
  {
    id: 'claire-dubois',
    name: 'Claire Dubois',
    role: 'Senior Infrastructure Correspondent',
    department: 'News & Plans',
    location: 'Paris, France',
    bio: 'Covers European and Middle Eastern LNG, clean-energy transmission, and aviation terminal programmes.',
    initials: 'CD',
    accent: '#7c3aed',
  },
];

export type AwardEntry = {
  rank: number;
  companyId: string;
  category: 'Mega Contractors' | 'Global EPCs' | 'Infrastructure & Energy' | 'Industrial Specialists';
  badge: string;
  highlight: string;
};

export type AwardEdition = {
  year: '2027' | '2026' | '2025';
  code: string;
  title: string;
  subtitle: string;
  status: 'Open for Voting' | 'Winners Announced';
  winners: AwardEntry[];
};

export const AWARD_EDITIONS: AwardEdition[] = [
  {
    year: '2027',
    code: 'CRCA 2027',
    title: 'Construction Review Choice Awards 2027',
    subtitle: 'Rated by engineers, project managers, and industry teams worldwide.',
    status: 'Open for Voting',
    winners: [
      { rank: 1, companyId: 'tata-projects', category: 'Mega Contractors', badge: 'Gold Leader', highlight: 'Semiconductor fabs, gigafactories & EPC execution' },
      { rank: 2, companyId: 'larsen-toubro', category: 'Mega Contractors', badge: 'Top Rated', highlight: 'Highway corridors, ports & heavy civil engineering' },
      { rank: 3, companyId: 'ferrovial', category: 'Global EPCs', badge: 'Top Rated', highlight: 'Airport terminals & international concessions' },
      { rank: 4, companyId: 'bechtel', category: 'Global EPCs', badge: 'Top Rated', highlight: 'LNG liquefaction & mega energy complexes' },
      { rank: 5, companyId: 'kajima', category: 'Industrial Specialists', badge: 'Top Rated', highlight: 'High-spec industrial & data center campuses' },
      { rank: 6, companyId: 'clark', category: 'Industrial Specialists', badge: 'Top Rated', highlight: 'Clean-facility structural & civil subcontracting' },
    ],
  },
  {
    year: '2026',
    code: 'CRCA 2026',
    title: 'Construction Review Choice Awards 2026',
    subtitle: 'Honouring the highest-rated construction and EPC firms based on 2026 verified reviews.',
    status: 'Winners Announced',
    winners: [
      { rank: 1, companyId: 'larsen-toubro', category: 'Mega Contractors', badge: '2026 Winner', highlight: '96+ verified reviews across Indian mega-infrastructure' },
      { rank: 2, companyId: 'tata-projects', category: 'Mega Contractors', badge: '2026 Winner', highlight: 'Leading ratings in safety, precision & schedule delivery' },
      { rank: 3, companyId: 'bechtel', category: 'Global EPCs', badge: '2026 Winner', highlight: 'Top global score for Port Arthur LNG & refining' },
      { rank: 4, companyId: 'saipem', category: 'Infrastructure & Energy', badge: '2026 Winner', highlight: 'Offshore deepwater & FLNG engineering excellence' },
      { rank: 5, companyId: 'acciona', category: 'Infrastructure & Energy', badge: '2026 Winner', highlight: 'Grid transmission & renewable infrastructure delivery' },
      { rank: 6, companyId: 'psp-projects', category: 'Industrial Specialists', badge: '2026 Winner', highlight: 'Smart city & commercial vertical build quality' },
    ],
  },
  {
    year: '2025',
    code: 'CRCA 2025',
    title: 'Construction Review Choice Awards 2025',
    subtitle: 'Celebrating engineering reliability, workplace culture, and project delivery.',
    status: 'Winners Announced',
    winners: [
      { rank: 1, companyId: 'ferrovial', category: 'Global EPCs', badge: '2025 Winner', highlight: 'JFK New Terminal One & global transport delivery' },
      { rank: 2, companyId: 'tata-projects', category: 'Mega Contractors', badge: '2025 Winner', highlight: 'Fastest-growing industrial & fab EPC rating' },
      { rank: 3, companyId: 'tecnicas-reunidas', category: 'Infrastructure & Energy', badge: '2025 Winner', highlight: 'Petrochemical & low-carbon methanol engineering' },
      { rank: 4, companyId: 'fluor', category: 'Global EPCs', badge: '2025 Winner', highlight: 'Process engineering & complex modularisation' },
    ],
  },
];
