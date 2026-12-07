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
  | 'Oil, Gas & LNG';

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
  'Airports',
  'Data centers',
  'Oil, Gas & LNG',
] as const;

export const PROJECT_SECTORS = [
  'All sectors',
  'Industrial',
  'Power & Energy',
  'Airports',
  'Data centers',
  'Oil, Gas & LNG',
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
  'new-terminal-one-jfk',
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
];

export const photographyCredits: PhotographyCredit[] = [
  { id: 'tata-semiconductor-dholera', image: 'tata-semiconductor-dholera.jpg', title: 'Tata Semiconductor Fabrication Facility, Dholera', credit: 'Editorial architectural illustration generated for Construction Review.' },
  { id: 'agratas-gigafactory-sanand', image: 'agratas-gigafactory-sanand.jpg', title: 'Agratas Battery Gigafactory, Sanand', credit: 'Editorial architectural illustration generated for Construction Review.' },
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
