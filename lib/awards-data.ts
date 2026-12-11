export type AwardDirectoryItem = {
  name: string;
  url: string;
  deadline: string;
  awardingDate: string;
  region: string;
};

export type VerifiedWinnerCategory =
  | 'Project of the Year'
  | 'Bridges & Tunnels'
  | 'Airports & Ports'
  | 'Energy, Power & Industrial'
  | 'Rail & Highways'
  | 'Buildings & Commercial'
  | 'Contractor & Safety Excellence';

export type VerifiedWinner = {
  id: string;
  year: 2023 | 2024 | 2025 | 2026;
  awardBody: string;
  category: VerifiedWinnerCategory;
  distinction: string;
  title: string;
  contractor: string;
  companyId?: string;
  location: string;
  summary: string;
  sourceUrl: string;
};

export const AWARD_REGION_ORDER = [
  'International',
  'USA',
  'UK',
  'UK & Republic of Ireland',
  'Canada',
  'North America',
  'Europe',
  'Middle East',
  'MENA',
  'Asia',
  'Asia Pacific',
  'Australia',
  'Australasia',
  'Republic of Ireland',
  'Scotland',
  'Wales',
  'Northern Ireland',
  'Northern Ireland & Republic of Ireland',
  'South America',
  'Africa',
] as const;

export const WINNER_CATEGORIES: readonly VerifiedWinnerCategory[] = [
  'Project of the Year',
  'Bridges & Tunnels',
  'Airports & Ports',
  'Energy, Power & Industrial',
  'Rail & Highways',
  'Buildings & Commercial',
  'Contractor & Safety Excellence',
];

export const CONSTRUCTION_AWARDS_DIRECTORY: AwardDirectoryItem[] = [
  {
    "name": "International Architecture Awards",
    "url": "https://internationalarchitectureawards.com/",
    "deadline": "1st Dec",
    "awardingDate": "~19th Aug",
    "region": "International"
  },
  {
    "name": "LIV Hospitality Design Awards",
    "url": "https://livawards.com/",
    "deadline": "20th Dec",
    "awardingDate": "~2nd Apr",
    "region": "International"
  },
  {
    "name": "RIBA UK and International Awards",
    "url": "https://www.architecture.com/awards-and-competitions-landing-page",
    "deadline": "14th Jan",
    "awardingDate": "1st Jul",
    "region": "International"
  },
  {
    "name": "APLD International Landscape Design Awards",
    "url": "https://www.apld.org/landscape-design-awards-program",
    "deadline": "15th Jan",
    "awardingDate": "~1st Feb",
    "region": "International"
  },
  {
    "name": "Urban Design & Architecture Design Awards",
    "url": "http://www.architecturepressrelease.com/udad-awards-brief/",
    "deadline": "31st Jan",
    "awardingDate": "~25th Jan",
    "region": "International"
  },
  {
    "name": "Hospitality Design Awards",
    "url": "https://hospitalitydesignawards.com/",
    "deadline": "~9th Feb",
    "awardingDate": "~5th May",
    "region": "International"
  },
  {
    "name": "Council on Tall Buildings and Urban Habitat CTBUH Awards",
    "url": "https://awards.ctbuh.org/",
    "deadline": "~13th Feb",
    "awardingDate": "~6th Oct",
    "region": "International"
  },
  {
    "name": "Azure AZ Awards",
    "url": "https://awards.azuremagazine.com/",
    "deadline": "~13th Feb",
    "awardingDate": "~21st Jun",
    "region": "International"
  },
  {
    "name": "World's 50 Best Bars - Best Bar Design Award",
    "url": "https://www.theworlds50best.com/stories/News/best-bar-design-award-2026-launch.html",
    "deadline": "~16th Feb",
    "awardingDate": "~22nd Oct",
    "region": "International"
  },
  {
    "name": "WA Awards (World Architecture)",
    "url": "https://worldarchitecture.org/architecture-awards/",
    "deadline": "~23rd Feb",
    "awardingDate": "~15th Mar",
    "region": "International"
  },
  {
    "name": "Architectural Review AR New into Old Awards",
    "url": "https://newintoold.architectural-review.com/2027/en/page/home",
    "deadline": "26th Feb",
    "awardingDate": "~14th Jul",
    "region": "International"
  },
  {
    "name": "Architectural Review AR Public Awards",
    "url": "https://arpublic.architectural-review.com/2026/en/page/home",
    "deadline": "~27th Feb",
    "awardingDate": "~1st Jun",
    "region": "International"
  },
  {
    "name": "Architizer A+ Awards",
    "url": "https://awards.architizer.com/architecture/awards/",
    "deadline": "~27th Feb",
    "awardingDate": "~3rd Jun",
    "region": "International"
  },
  {
    "name": "Society of Experiential Graphic Design (SEGD) Global Design Awards",
    "url": "https://segd.org/awards/the-segd-global-design-awards/",
    "deadline": "~28th Feb",
    "awardingDate": "~23rd Aug",
    "region": "International"
  },
  {
    "name": "A Building Materials, Construction Components, Structures & Systems Design Award",
    "url": "https://competition.adesignaward.com/design-award-call-for-entries.php?C=19",
    "deadline": "~28th Feb",
    "awardingDate": "~1st May",
    "region": "International"
  },
  {
    "name": "World Habitat Awards",
    "url": "https://world-habitat.org/awards2027/enter/",
    "deadline": "~4th Mar",
    "awardingDate": "~14th Dec",
    "region": "International"
  },
  {
    "name": "Construction Eagles Awards",
    "url": "https://industryeaglesawards.com/construction-eagles-awards",
    "deadline": "8th Mar",
    "awardingDate": "10th Jun",
    "region": "International"
  },
  {
    "name": "International Code Council Awards",
    "url": "https://www.iccsafe.org/about/news-and-events/code-council-awards/",
    "deadline": "~15th Mar",
    "awardingDate": "~20th Oct",
    "region": "International"
  },
  {
    "name": "TITAN Property Awards",
    "url": "https://thepropertyawards.com/",
    "deadline": "17th Mar",
    "awardingDate": "14th May",
    "region": "International"
  },
  {
    "name": "NY Architectural & Interior Design Awards",
    "url": "https://nyarchitectureawards.com/",
    "deadline": "17th Mar",
    "awardingDate": "14th May",
    "region": "International"
  },
  {
    "name": "International Architecture & Design Awards (IADA)",
    "url": "https://ad-c.org/",
    "deadline": "~20th Mar",
    "awardingDate": "~24th Apr",
    "region": "International"
  },
  {
    "name": "Glass Magazine Awards",
    "url": "https://www.glassmagazine.com/article/submissions-2026-glass-magazine-awards-now-open",
    "deadline": "~31st Mar",
    "awardingDate": "~4th Nov",
    "region": "International"
  },
  {
    "name": "ArchFrame Design Awards",
    "url": "https://www.thearchframe.com/archframe-design-awards/",
    "deadline": "~31st Mar",
    "awardingDate": "~30th Apr",
    "region": "International"
  },
  {
    "name": "Autodesk Construction Champion Awards",
    "url": "https://construction.autodesk.com/champion/",
    "deadline": "~31st Mar",
    "awardingDate": "~15th Aug",
    "region": "International"
  },
  {
    "name": "Tall Buildings Awards",
    "url": "https://www.tallbuildingsawards.co.uk/",
    "deadline": "~2nd Apr",
    "awardingDate": "~25th Jun",
    "region": "International"
  },
  {
    "name": "Society of Fire Protection Engineers SFPE Awards",
    "url": "https://www.sfpe.org/about-sfpe/awardshonors#:~:text=The%20SFPE%20Board%20of%20Directors%20established%20the%20Award%20for%20Chapter,Gold%2C%20Silver%2C%20and%20Bronze.",
    "deadline": "~6th Apr",
    "awardingDate": "~15th Jul",
    "region": "International"
  },
  {
    "name": "Structural Awards",
    "url": "https://www.istructe.org/structuralawards/home",
    "deadline": "~13th Apr",
    "awardingDate": "~11th Nov",
    "region": "International"
  },
  {
    "name": "The SFE Façade Design and Engineering Awards",
    "url": "https://www.sfecompetition.org/about.html",
    "deadline": "~15th Apr",
    "awardingDate": "4th Nov",
    "region": "International"
  },
  {
    "name": "CGconnect 3D Awards",
    "url": "https://3dawards.cgarchitect.com/",
    "deadline": "~30th Apr",
    "awardingDate": "~19th Jun",
    "region": "International"
  },
  {
    "name": "International Green Apple Awards for Beautiful Buildings",
    "url": "https://www.thegreenorganisation.info/beautiful-buildings-award/",
    "deadline": "~30th Apr",
    "awardingDate": "~30th Jun",
    "region": "International"
  },
  {
    "name": "Architecture in Perspective Annual Competition",
    "url": "https://www.asai.org/competition/",
    "deadline": "~1st May",
    "awardingDate": "~7th Oct",
    "region": "International"
  },
  {
    "name": "Bentley Systems’ YII Awards",
    "url": "https://yii.bentley.com/en",
    "deadline": "~3rd May",
    "awardingDate": "~7th Oct",
    "region": "International"
  },
  {
    "name": "Autodesk Design & Make Awards",
    "url": "https://www.autodesk.com/campaigns/design-make-awards",
    "deadline": "~4th May",
    "awardingDate": "~20th Jun",
    "region": "International"
  },
  {
    "name": "Houzee Awards",
    "url": "https://architecture-collection.com/houzee-awards/",
    "deadline": "7th May",
    "awardingDate": "28th May",
    "region": "International"
  },
  {
    "name": "DNA Paris Design Awards",
    "url": "https://dna.paris/",
    "deadline": "~8th May",
    "awardingDate": "~1st Oct",
    "region": "International"
  },
  {
    "name": "World Architecture Festival WAF Awards",
    "url": "https://www.worldarchitecturefestival.com/live/en/page/home",
    "deadline": "~15th May",
    "awardingDate": "12th Nov",
    "region": "International"
  },
  {
    "name": "Architizer Vision Awards",
    "url": "https://info.architizer.com/vision-awards",
    "deadline": "~22nd May",
    "awardingDate": "~1st Oct",
    "region": "International"
  },
  {
    "name": "Equipment Today Contractors’ Top 50 New Products",
    "url": "https://www.forconstructionpros.com/page/contractors-top-50",
    "deadline": "~22nd May",
    "awardingDate": "~2nd Sep",
    "region": "International"
  },
  {
    "name": "Timber Trades Journal TTJ Awards",
    "url": "https://awards-ttj.ttjonline.com/",
    "deadline": "~29th May",
    "awardingDate": "~18th Sep",
    "region": "International"
  },
  {
    "name": "INT Interior Design Awards",
    "url": "https://intdesignaward.com/",
    "deadline": "~31st May",
    "awardingDate": "~30th Jun",
    "region": "International"
  },
  {
    "name": "PCBC Gold Nugget Awards",
    "url": "https://www.pcbc.com/pcbc2026/Public/Content.aspx?ID=4245&sortMenu=107001",
    "deadline": "~1st Jun",
    "awardingDate": "~29th Jul",
    "region": "International"
  },
  {
    "name": "Dezeen Awards",
    "url": "https://www.dezeen.com/awards/",
    "deadline": "~3rd Jun",
    "awardingDate": "~21st Nov",
    "region": "International"
  },
  {
    "name": "Women with Metal The Aluminium Awards",
    "url": "https://womenwithmetal.com/the-aluminium-awards-2026",
    "deadline": "~15th Jun",
    "awardingDate": "~6th Oct",
    "region": "International"
  },
  {
    "name": "IOM3 Sustainable Future Awards",
    "url": "https://www.iom3.org/events-awards/competitions/iom3sustainable-future-awards.html",
    "deadline": "~19th Jun",
    "awardingDate": "~2nd Nov",
    "region": "International"
  },
  {
    "name": "Inspireli Awards",
    "url": "https://www.inspireli.com/en/awards/photogallery",
    "deadline": "~23rd Jun",
    "awardingDate": "~6th Oct",
    "region": "International"
  },
  {
    "name": "World Architecture Book of the Year Awards",
    "url": "https://www.worldarchitecturefestival.com/WAF2026/en/page/architecture-book-of-the-year-award",
    "deadline": "~26th Jun",
    "awardingDate": "~1st Dec",
    "region": "International"
  },
  {
    "name": "Architectural Review AR Emerging Awards",
    "url": "https://emerging.architectural-review.com/2025/en/page/home",
    "deadline": "~26th Jun",
    "awardingDate": "15th Oct",
    "region": "International"
  },
  {
    "name": "Queen Elizabeth Prize for Engineering",
    "url": "https://qeprize.org/nominate",
    "deadline": "~26th Jun",
    "awardingDate": "2nd Feb",
    "region": "International"
  },
  {
    "name": "ITA Tunnelling Awards",
    "url": "https://awards.ita-aites.org/",
    "deadline": "~30th Jun",
    "awardingDate": "4th Nov",
    "region": "International"
  },
  {
    "name": "World Demolition Awards",
    "url": "https://demolitionsummit.com/awards2026",
    "deadline": "~30th Jun",
    "awardingDate": "3rd Nov",
    "region": "International"
  },
  {
    "name": "RIBA Royal Gold Medal",
    "url": "https://www.riba.org/explore/awards/uk-awards/royal-gold-medal/royal-gold-medal-award-nominations/",
    "deadline": "~1st Jul",
    "awardingDate": "~6th Feb",
    "region": "International"
  },
  {
    "name": "Architectural Review AR House Awards",
    "url": "https://arhouse.architectural-review.com/",
    "deadline": "~3rd Jul",
    "awardingDate": "~15th Dec",
    "region": "International"
  },
  {
    "name": "Leadership in Engineering Achievement Program LEAP Awards",
    "url": "https://www.designworldonline.com/2026-leap-awards-nominations-open-april-9th-and-gets-a-fresh-look/",
    "deadline": "~17th Jul",
    "awardingDate": "~30th Oct",
    "region": "International"
  },
  {
    "name": "The Civic Trust Awards",
    "url": "http://www.civictrustawards.org.uk/the-award/how-to-apply/",
    "deadline": "~24th Jul",
    "awardingDate": "~4th Apr",
    "region": "International"
  },
  {
    "name": "The Outstanding Building of the Year (TOBY) International Awards",
    "url": "https://www.bomagla.org/the-outstanding-building-of-the-year-toby-awards/#:~:text=The%20Outstanding%20Building%20of%20the%20Year%20(TOBY)%20award%20from%20BOMA,buildings%20%26%20excellence%20in%20building%20management.",
    "deadline": "~24th Jul",
    "awardingDate": "~30th Jun",
    "region": "International"
  },
  {
    "name": "ISTT NO-DIG Awards",
    "url": "https://istt.com/announcements/No-Dig-Award-2026",
    "deadline": "~30th Jul",
    "awardingDate": "~5th Nov",
    "region": "International"
  },
  {
    "name": "The Steelie Awards (World Steel Association)",
    "url": "https://www.worldsteel.org/about-us/steelie-awards.html",
    "deadline": "~31st Jul",
    "awardingDate": "12th Oct",
    "region": "International"
  },
  {
    "name": "Gold Key Awards for Excellence in Hospitality Design",
    "url": "https://goldkeyawards.com/",
    "deadline": "~31st Jul",
    "awardingDate": "9th Nov",
    "region": "International"
  },
  {
    "name": "LOOP Design Awards",
    "url": "http://www.loopdesignawards.com",
    "deadline": "~31st Jul",
    "awardingDate": "~15th Sep",
    "region": "International"
  },
  {
    "name": "Architecture MasterPrize",
    "url": "https://architectureprize.com/",
    "deadline": "~31st Jul",
    "awardingDate": "~30th Oct",
    "region": "International"
  },
  {
    "name": "World Interiors News WIN Awards",
    "url": "https://www.worldinteriorsnewsawards.com/",
    "deadline": "~6th Aug",
    "awardingDate": "~15th Nov",
    "region": "International"
  },
  {
    "name": "Accelerate to Zero Awards",
    "url": "https://be-stfest.org/accelerate-to-zero-awards",
    "deadline": "~28th Aug",
    "awardingDate": "5th Nov",
    "region": "International"
  },
  {
    "name": "RIBAJ Rising Stars",
    "url": "https://www.ribaj.com/intelligence/enter-rising-stars",
    "deadline": "~2nd Sep",
    "awardingDate": "27th Oct",
    "region": "International"
  },
  {
    "name": "FIDIC Contract Users' Awards",
    "url": "https://events.fidic.org/icuc26/11173819",
    "deadline": "~5th Sep",
    "awardingDate": "2nd Dec",
    "region": "International"
  },
  {
    "name": "BLT Built Design Awards",
    "url": "https://bltawards.com/",
    "deadline": "~6th Sep",
    "awardingDate": "~1st Oct",
    "region": "International"
  },
  {
    "name": "FX International Interior Design Awards",
    "url": "http://www.fxdesignawards.co.uk/",
    "deadline": "~10th Sep",
    "awardingDate": "~26th Nov",
    "region": "International"
  },
  {
    "name": "Architecture Drawing Prize",
    "url": "https://www.worldarchitecturefestival.com/WAF2026/en/page/the-architecture-drawing-prize",
    "deadline": "~25th Sep",
    "awardingDate": "27th Jan",
    "region": "International"
  },
  {
    "name": "Dewan Award For Architecture",
    "url": "https://dewan-award.com/2026-competition/",
    "deadline": "~28th Sep",
    "awardingDate": "~17th Jan",
    "region": "International"
  },
  {
    "name": "Global Future Design Awards",
    "url": "https://www.architecturepressrelease.com/gfd-awards-2026/",
    "deadline": "15th Oct",
    "awardingDate": "10th Nov",
    "region": "International"
  },
  {
    "name": "Architecture & Design Collection Awards",
    "url": "https://architecture-collection.com/",
    "deadline": "16th Oct",
    "awardingDate": "18th Nov",
    "region": "International"
  },
  {
    "name": "GAI Education Awards",
    "url": "https://www.gai.org.uk/GAI/GAI/GAIEducationAwards/GAI-Education-Awards-2025.aspx?hkey=3b410fcd-58a9-46d8-953d-9c087185cc92",
    "deadline": "20th Oct",
    "awardingDate": "20th Nov",
    "region": "International"
  },
  {
    "name": "OPAL Awards",
    "url": "https://outstandingpropertyaward.com/",
    "deadline": "22nd Oct",
    "awardingDate": "~29th Mar",
    "region": "International"
  },
  {
    "name": "Surface Design Awards",
    "url": "https://www.surfacedesignshow.com/awards",
    "deadline": "23rd Oct",
    "awardingDate": "2nd Feb",
    "region": "International"
  },
  {
    "name": "WAN Awards",
    "url": "https://www.wanawards.com/",
    "deadline": "29th Oct",
    "awardingDate": "~5th Mar",
    "region": "International"
  },
  {
    "name": "Pritzker Architecture Prize",
    "url": "https://www.pritzkerprize.com/",
    "deadline": "1st Nov",
    "awardingDate": "1st May",
    "region": "International"
  },
  {
    "name": "The Architecture Community World Design Awards",
    "url": "https://www.thearchitecturecommunity.com/world-design-awards/",
    "deadline": "5th Nov",
    "awardingDate": "30th Nov",
    "region": "International"
  },
  {
    "name": "MIPIM Awards",
    "url": "https://www.mipimawards.com/mipimawards2024/en/page/homepage",
    "deadline": "6th Nov",
    "awardingDate": "18th Mar",
    "region": "International"
  },
  {
    "name": "W Awards",
    "url": "https://w-awards.architectural-review.com/2027/en/page/home",
    "deadline": "27th Nov",
    "awardingDate": "~21st May",
    "region": "International"
  },
  {
    "name": "International Residential Architecture Awards",
    "url": "https://www.thearchitecturecommunity.com/ira-awards/",
    "deadline": "30th Nov",
    "awardingDate": "~20th Dec",
    "region": "International"
  },
  {
    "name": "The Architecture Community - Architect of the Year Awards",
    "url": "https://www.thearchitecturecommunity.com/architect-of-the-year-awards-2026/",
    "deadline": "30th Nov",
    "awardingDate": "~5th Dec",
    "region": "International"
  },
  {
    "name": "APR International Interior Design Awards",
    "url": "http://www.architecturepressrelease.com/apr-international-interior-design-awards/",
    "deadline": "30th Nov",
    "awardingDate": "20th Dec",
    "region": "International"
  },
  {
    "name": "Creative Interiors Awards",
    "url": "https://creativeinteriorsawards.com/",
    "deadline": "30th Nov",
    "awardingDate": "~1st May",
    "region": "International"
  },
  {
    "name": "Institute of Industrial & Systems Engineers (IISE) Awards",
    "url": "https://www.iise.org/Details.aspx?id=592",
    "deadline": "1st Dec",
    "awardingDate": "~18th May",
    "region": "USA"
  },
  {
    "name": "International Property Awards (USA)",
    "url": "https://propertyawards.net/",
    "deadline": "7th Dec",
    "awardingDate": "7th Jan",
    "region": "USA"
  },
  {
    "name": "AIA New York Design Awards",
    "url": "http://aiany.aiany.org/index.php?section=design_awards_overview",
    "deadline": "8th Dec",
    "awardingDate": "~25th Apr",
    "region": "USA"
  },
  {
    "name": "AGA Excellence in Hot-Dip Galvanizing Awards",
    "url": "http://www.galvanizeit.org/submit",
    "deadline": "18th Dec",
    "awardingDate": "~16th Mar",
    "region": "USA"
  },
  {
    "name": "Palladio Awards",
    "url": "http://www.palladioawards.com",
    "deadline": "19th Dec",
    "awardingDate": "~10th Jun",
    "region": "USA"
  },
  {
    "name": "Next Level Awards",
    "url": "https://www.conexpoconagg.com/for-exhibitors/awards-and-recognition?tab=next-level-awards",
    "deadline": "~1st Jan",
    "awardingDate": "~6th Mar",
    "region": "USA"
  },
  {
    "name": "ACEC Engineering Excellence Awards",
    "url": "https://www.acec.org/awards/engineering-excellence-awards/",
    "deadline": "6th Jan",
    "awardingDate": "20th Apr",
    "region": "USA"
  },
  {
    "name": "ForConstructionPros.com PACER Award",
    "url": "https://www.forconstructionpros.com/business/labor-workforce-development/article/22939854/nominations-open-for-for-construction-pros-pacer-award",
    "deadline": "~10th Jan",
    "awardingDate": "~1st Nov",
    "region": "USA"
  },
  {
    "name": "Progressive Architecture Awards",
    "url": "http://paawards.com/",
    "deadline": "~19th Jan",
    "awardingDate": "~1st Feb",
    "region": "USA"
  },
  {
    "name": "Plant Engineering Product of the Year Awards",
    "url": "https://www.plantengineering.com/product-of-the-year/",
    "deadline": "29th Jan",
    "awardingDate": "1st Jun",
    "region": "USA"
  },
  {
    "name": "American Architecture Awards",
    "url": "https://www.americanarchitectureawards.com/",
    "deadline": "~1st Feb",
    "awardingDate": "~15th Oct",
    "region": "USA"
  },
  {
    "name": "American Society of Landscape Architects (ASLA) Awards",
    "url": "https://www.asla.org/awards-events-main-landing/honors-awards/pro-student-awards",
    "deadline": "14th Feb",
    "awardingDate": "21st Sep",
    "region": "USA"
  },
  {
    "name": "Intervention & Coiled Tubing Association - Intervention Technology Award",
    "url": "https://icota.com/awards/awards-entry-form",
    "deadline": "~25th Feb",
    "awardingDate": "~25th Mar",
    "region": "USA"
  },
  {
    "name": "Prevention through Design PtD Award",
    "url": "https://www.cdc.gov/niosh/topics/ptd/award/default.html#:~:text=The%20NIOSH%20PtD%20annual%20award,knowledge%20that%20enables%20PtD%20solutions",
    "deadline": "~3rd Mar",
    "awardingDate": "~22nd Jul",
    "region": "USA"
  },
  {
    "name": "Affordable Housing Finance Readers' Choice Awards",
    "url": "https://www.ahfawards.com/a",
    "deadline": "~31st Mar",
    "awardingDate": "16th Nov",
    "region": "USA"
  },
  {
    "name": "Green Cross for Safety Awards",
    "url": "https://www.nsc.org/support-nsc/green-cross/about-the-awards",
    "deadline": "~31st Mar",
    "awardingDate": "~17th Sep",
    "region": "USA"
  },
  {
    "name": "ACI Excellence in Concrete Construction Awards",
    "url": "https://www.concrete.org/newsandevents/honorsandawards/awards/projectawards.aspx",
    "deadline": "~1st Apr",
    "awardingDate": "12th Oct",
    "region": "USA"
  },
  {
    "name": "Aurora Award Design for Living",
    "url": "https://sebcshow.com/auroraawards/",
    "deadline": "~10th Apr",
    "awardingDate": "~31st Jul",
    "region": "USA"
  },
  {
    "name": "AIA Michigan: Design and Honor Awards",
    "url": "https://aiamichigan.wildapricot.org/event-6561488",
    "deadline": "~24th Apr",
    "awardingDate": "~16th Jun",
    "region": "USA"
  },
  {
    "name": "Concrete Foundations Association CFA Awards",
    "url": "https://www.cfaconcretepros.org/association-awards",
    "deadline": "~24th Apr",
    "awardingDate": "~21st Jul",
    "region": "USA"
  },
  {
    "name": "Anchin Construction and Design Awards",
    "url": "https://www.anchin.com/events/2025-anchin-construction-design-awards/",
    "deadline": "~26th Apr",
    "awardingDate": "~18th Jun",
    "region": "USA"
  },
  {
    "name": "Fortune Best Workplaces in Construction",
    "url": "https://www.greatplacetowork.com/best-workplaces/construction",
    "deadline": "~8th May",
    "awardingDate": "~6th Oct",
    "region": "USA"
  },
  {
    "name": "Fortune Best Workplaces in Engineering",
    "url": "https://www.greatplacetowork.com/best-workplaces/engineering",
    "deadline": "~8th May",
    "awardingDate": "~28th Sep",
    "region": "USA"
  },
  {
    "name": "AIA Houston Design Awards",
    "url": "https://aiahouston.org/v/site-home/Design-Awards/3c/",
    "deadline": "~22nd May",
    "awardingDate": "~4th Jun",
    "region": "USA"
  },
  {
    "name": "ASCE Outstanding Projects And Leaders (OPAL) Awards",
    "url": "https://www.asce.org/career-growth/awards-and-honors/outstanding-projects-and-leaders-awards",
    "deadline": "~1st Jun",
    "awardingDate": "~10th Oct",
    "region": "USA"
  },
  {
    "name": "Institute of Classical Architecture & Art Philip Trammell Shutze Awards",
    "url": "https://classicist-se.org/award/shutze-awards-submission-and-eligibility/",
    "deadline": "~1st Jun",
    "awardingDate": "~26th Sep",
    "region": "USA"
  },
  {
    "name": "ASCE Outstanding Civil Engineering Achievement (OCEA) Award",
    "url": "https://www.asce.org/career-growth/awards-and-honors/outstanding-civil-engineering-achievement-award",
    "deadline": "~1st Jun",
    "awardingDate": "15th Oct",
    "region": "USA"
  },
  {
    "name": "National Association of Women in Construction NAWIC Awards",
    "url": "https://www.nawic.org/awards",
    "deadline": "~10th Jun",
    "awardingDate": "~9th Aug",
    "region": "USA"
  },
  {
    "name": "Docomomo Modernism in America Awards",
    "url": "http://www.docomomo-us.org/awards",
    "deadline": "~11th Jun",
    "awardingDate": "~10th Nov",
    "region": "USA"
  },
  {
    "name": "Most Respected Private Semiconductor Company Awards",
    "url": "https://www.gsaglobal.org/gsa-awards/most-respected-private-semiconductor-company-award/",
    "deadline": "~12th Jun",
    "awardingDate": "~7th Dec",
    "region": "USA"
  },
  {
    "name": "AIA Oregon Architecture Awards",
    "url": "https://aiaoregon.app.box.com/s/mtaro3p6ahkghu6vxi7momjjoe7g43k4",
    "deadline": "~31st Jul",
    "awardingDate": "~25th Sep",
    "region": "USA"
  },
  {
    "name": "ALLPLAN Awards",
    "url": "https://sds2.com/solid-steel-awards",
    "deadline": "~31st Jul",
    "awardingDate": "~25th Sep",
    "region": "USA"
  },
  {
    "name": "AIA Practicing Architecture Awards - Architecture Firm Award",
    "url": "https://www.aia.org/design-excellence/awards/architecture-firm-award#:~:text=The%20Architecture%20Firm%20Award%20is%20open%20to%20any%20firm%20or,based%20in%20the%20United%20States.",
    "deadline": "~6th Aug",
    "awardingDate": "~12th Dec",
    "region": "USA"
  },
  {
    "name": "AIA Practicing Architecture Awards - Gold Medal",
    "url": "https://www.aia.org/design-excellence/awards/gold-medal#:~:text=The%20Gold%20Medal%20is%20open,are%20ineligible%20to%20be%20nominated.",
    "deadline": "~6th Aug",
    "awardingDate": "~12th Dec",
    "region": "USA"
  },
  {
    "name": "Good Brick Awards",
    "url": "http://www.preservationhouston.org/good-brick-awards-tour/how-to-nominate-a-project-for-a-good-brick-award/",
    "deadline": "~14th Sep",
    "awardingDate": "4th Mar",
    "region": "USA"
  },
  {
    "name": "Faith and Form/IFRAA International Awards Program for Religious Art & Architecture",
    "url": "http://www.faithandformawards.com/",
    "deadline": "~9th Oct",
    "awardingDate": "~1st Dec",
    "region": "USA"
  },
  {
    "name": "Pavement Awards",
    "url": "https://www.forconstructionpros.com/pavement-maintenance/business/management/article/22966247/nominations-open-for-2027-pavement-awards",
    "deadline": "12th Oct",
    "awardingDate": "25th Jan",
    "region": "USA"
  },
  {
    "name": "National Excellence in Construction Awards",
    "url": "https://cdn.filestackcontent.com/djqhVbyMSLqbstWHzpFd?2026%20ABC%20National%20EIC%20Application%20Guide%20FINAL.pdf",
    "deadline": "13th Nov",
    "awardingDate": "10th Mar",
    "region": "USA"
  },
  {
    "name": "MASterworks Design Awards",
    "url": "https://www.mas.org/awards/masterworks/",
    "deadline": "13th Nov",
    "awardingDate": "~21st Apr",
    "region": "USA"
  },
  {
    "name": "AEMP Fleet Masters Awards",
    "url": "https://aemp.org/page/FleetMasters",
    "deadline": "14th Nov",
    "awardingDate": "~13th Mar",
    "region": "USA"
  },
  {
    "name": "Concrete Design Awards Wisconsin",
    "url": "https://wrmca.com/resources/concrete-design-awards/",
    "deadline": "20th Nov",
    "awardingDate": "~28th Feb",
    "region": "USA"
  },
  {
    "name": "Green Building Awards (San Mateo County)",
    "url": "https://sustainablesanmateo.org/awards-2026/",
    "deadline": "20th Nov",
    "awardingDate": "~30th Mar",
    "region": "USA"
  },
  {
    "name": "ME Digital Construction Awards",
    "url": "https://medigitalconstructionawards.com/",
    "deadline": "~15th Feb",
    "awardingDate": "~15th Mar",
    "region": "Middle East"
  },
  {
    "name": "Equality Diversity & Inclusion Awards in Construction",
    "url": "https://ediawards.com/",
    "deadline": "~22nd Mar",
    "awardingDate": "~1st May",
    "region": "Middle East"
  },
  {
    "name": "Zak Awards for Excellence in Facade Design & Engineering",
    "url": "https://zakawards.com/",
    "deadline": "~22nd Mar",
    "awardingDate": "~24th Apr",
    "region": "Middle East"
  },
  {
    "name": "Big 5 Impact Awards",
    "url": "https://www.big5global.com/whats-on/big-5-global-impact-awards/",
    "deadline": "~26th Jun",
    "awardingDate": "24th Nov",
    "region": "Middle East"
  },
  {
    "name": "Mechanical Electrical Plumbing MEP Middle East Awards",
    "url": "https://www.mepmiddleeast.com/mep-middle-east-awards-2026#:~:text=RECOGNISING%20THE%20CHANGEMAKERS%20TRANSFORMING%20THE,across%20the%20GCC's%20MEP%20industry.",
    "deadline": "~7th Aug",
    "awardingDate": "~30th Sep",
    "region": "Middle East"
  },
  {
    "name": "Saudi Building & Infrastructure Awards",
    "url": "https://ibmarawards.com/sbia/",
    "deadline": "~13th Aug",
    "awardingDate": "9th Dec",
    "region": "Middle East"
  },
  {
    "name": "Landscape Middle East Awards",
    "url": "https://www.landscape-awards.com/awards",
    "deadline": "~10th Sep",
    "awardingDate": "~17th Nov",
    "region": "Middle East"
  },
  {
    "name": "identity Design Awards",
    "url": "https://identity.ae/awards/",
    "deadline": "~11th Sep",
    "awardingDate": "~20th Nov",
    "region": "Middle East"
  },
  {
    "name": "Construction Week Middle East Awards",
    "url": "https://www.constructionweekonline.com/awards/cw-awards-middle-east-2026",
    "deadline": "~11th Sep",
    "awardingDate": "19th Nov",
    "region": "Middle East"
  },
  {
    "name": "Middle East Consultant Awards",
    "url": "https://meconsultantawards.com/",
    "deadline": "30th Oct",
    "awardingDate": "~9th Dec",
    "region": "Middle East"
  },
  {
    "name": "The Africa Prize for Engineering Innovation",
    "url": "https://africaprize.raeng.org.uk/about-the-prize/how-to-apply",
    "deadline": "~8th Sep",
    "awardingDate": "~1st Nov",
    "region": "Africa"
  },
  {
    "name": "WSH Asia Awards",
    "url": "https://award2026.wshasia.com/",
    "deadline": "~19th Feb",
    "awardingDate": "~10th Sep",
    "region": "Asia"
  },
  {
    "name": "RICS Awards China",
    "url": "https://www.rics.org/training-events/rics-awards/china-awards",
    "deadline": "~13th Mar",
    "awardingDate": "~1st Jul",
    "region": "Asia"
  },
  {
    "name": "RICS Awards Hong Kong",
    "url": "https://www.rics.org/training-events/rics-awards/hong-kong-awards",
    "deadline": "~8th May",
    "awardingDate": "~24th Oct",
    "region": "Asia"
  },
  {
    "name": "RICS Awards Southeast Asia",
    "url": "https://www.rics.org/training-events/rics-awards/southeast-asia-awards",
    "deadline": "~15th May",
    "awardingDate": "~30th Oct",
    "region": "Asia"
  },
  {
    "name": "RICS Awards South Asia",
    "url": "https://www.rics.org/training-events/rics-awards/south-asia-awards",
    "deadline": "~5th Jun",
    "awardingDate": "~17th Sep",
    "region": "Asia"
  },
  {
    "name": "Big 5 Impact Awards",
    "url": "https://www.big5global.com/whats-on/big-5-global-impact-awards/",
    "deadline": "~26th Jun",
    "awardingDate": "25th Nov",
    "region": "Asia"
  },
  {
    "name": "President's Design Award Singapore",
    "url": "https://pda.designsingapore.org/",
    "deadline": "~30th Aug",
    "awardingDate": "~18th Sep",
    "region": "Asia"
  },
  {
    "name": "International Property Awards (Asia Pacific)",
    "url": "https://propertyawards.net/enter/asia-pacific/",
    "deadline": "31st Dec",
    "awardingDate": "31st Jan",
    "region": "Asia Pacific"
  },
  {
    "name": "WorldGBC Asia Pacific Leadership in Green Building Awards",
    "url": "https://worldgbc.org/ap-leadership-awards/",
    "deadline": "~26th Jun",
    "awardingDate": "10th Dec",
    "region": "Asia Pacific"
  },
  {
    "name": "Dulux Colour Awards",
    "url": "https://www.dulux.com.au/specifier/services-and-programs/dulux-colour-awards",
    "deadline": "~20th Feb",
    "awardingDate": "~28th May",
    "region": "Australasia"
  },
  {
    "name": "The Urban Developer Awards",
    "url": "https://events.theurbandeveloper.com/tud-awards/",
    "deadline": "~2nd Apr",
    "awardingDate": "~24th Jul",
    "region": "Australasia"
  },
  {
    "name": "Australian Urban Design Awards",
    "url": "https://urbandesignawards.com.au/",
    "deadline": "~30th Jan",
    "awardingDate": "~18th Mar",
    "region": "Australia"
  },
  {
    "name": "Australian Interior Design Awards",
    "url": "https://australianinteriordesignawards.com/",
    "deadline": "~13th Feb",
    "awardingDate": "~29th May",
    "region": "Australia"
  },
  {
    "name": "Australian Construction Achievement Award",
    "url": "https://acaa.net.au/",
    "deadline": "~23rd Mar",
    "awardingDate": "~20th Aug",
    "region": "Australia"
  },
  {
    "name": "RICS Awards Australia",
    "url": "https://www.rics.org/training-events/rics-awards/australia-awards",
    "deadline": "~8th May",
    "awardingDate": "~12th Sep",
    "region": "Australia"
  },
  {
    "name": "Australian Engineering Excellence Awards",
    "url": "https://aeea.awardsplatform.com/#:~:text=KEY%20DATES&text=National%20awards%20presentation%3A%20Thursday%2C%2021%20November%202024%20in%20Brisbane.",
    "deadline": "~1st Jul",
    "awardingDate": "12th Nov",
    "region": "Australia"
  },
  {
    "name": "Engineers Australia Awards",
    "url": "https://aeea.engineersaustralia.org.au/",
    "deadline": "~1st Jul",
    "awardingDate": "12th Nov",
    "region": "Australia"
  },
  {
    "name": "IPWEA Engineering Excellence Awards",
    "url": "https://www.ipweansw.org/engineering-excellence-awards",
    "deadline": "~31st Aug",
    "awardingDate": "8th Apr",
    "region": "Australia"
  },
  {
    "name": "Canadian Construction Association Awards",
    "url": "https://www.cca-acc.com/workforce-excellence/cca-national-awards/",
    "deadline": "1st Dec",
    "awardingDate": "~14th Mar",
    "region": "Canada"
  },
  {
    "name": "International Property Awards (Canada)",
    "url": "http://propertyawards.net/",
    "deadline": "31st Dec",
    "awardingDate": "~30th Jan",
    "region": "Canada"
  },
  {
    "name": "Engineers Canada Awards",
    "url": "https://engineerscanada.ca/awards-and-honours/engineers-canada-awards",
    "deadline": "1st Feb",
    "awardingDate": "~25th May",
    "region": "Canada"
  },
  {
    "name": "Canada Green Building Council CaGBC Awards",
    "url": "https://www.cagbc.org/showcase/cagbc-awards/#:~:text=The%202024%20Award%20submissions%20period,close%20on%20March%2025%2C%202024.&text=All%20submissions%20will%20be%20reviewed,committee%20of%20reviewers%20in%20April.&text=Winners%20will%20be%20notified%20early%20in%20May.&text=Awards%20are%20presented%20at%20the,Gala%20in%20Toronto%2C%20this%20June.",
    "deadline": "~11th Mar",
    "awardingDate": "~18th Jun",
    "region": "Canada"
  },
  {
    "name": "Canadian Architect Awards of Excellence",
    "url": "https://www.canadianarchitect.com/awards-about/",
    "deadline": "~15th Sep",
    "awardingDate": "~1st Dec",
    "region": "Canada"
  },
  {
    "name": "Georgie Awards",
    "url": "https://georgieawards.ca/",
    "deadline": "3rd Nov",
    "awardingDate": "~22nd Mar",
    "region": "Canada"
  },
  {
    "name": "International Property Awards (Europe)",
    "url": "https://propertyawards.net/",
    "deadline": "31st Dec",
    "awardingDate": "22nd Jan",
    "region": "Europe"
  },
  {
    "name": "European Women in Construction & Engineering WICE Awards",
    "url": "https://wiceawards.com/index.html",
    "deadline": "~21st Jan",
    "awardingDate": "~22nd May",
    "region": "Europe"
  },
  {
    "name": "European Award Architectural Heritage Intervention",
    "url": "https://www.eu-architecturalheritage.org/en/european-award",
    "deadline": "~14th Mar",
    "awardingDate": "~1st Jun",
    "region": "Europe"
  },
  {
    "name": "BIG SEE Interior Design Awards (South East Europe)",
    "url": "https://bigsee.eu/call-for-entries-big-see-interior-design-awards-2026/",
    "deadline": "~15th Mar",
    "awardingDate": "~21st Oct",
    "region": "Europe"
  },
  {
    "name": "BIG SEE Architecture Awards (South East Europe)",
    "url": "https://www.contestwatchers.com/big-see-architecture-awards-2025/#:~:text=Nowadays%20BIG%20SEE%20Awards%20contribute,Architecture%20Ljubljana%20Festival%20in%202025.",
    "deadline": "~15th Mar",
    "awardingDate": "~16th May",
    "region": "Europe"
  },
  {
    "name": "Architectural Geometry Prize",
    "url": "https://www.gdprize.com/",
    "deadline": "31st Oct",
    "awardingDate": "28th Nov",
    "region": "Europe"
  },
  {
    "name": "International Property Awards (Dubai Africa & Arabia)",
    "url": "https://propertyawards.net/",
    "deadline": "10th Dec",
    "awardingDate": "~10th Jan",
    "region": "MENA"
  },
  {
    "name": "Big Project Middle East Awards",
    "url": "http://bigprojectmeawards.com/",
    "deadline": "29th Jan",
    "awardingDate": "17th Mar",
    "region": "MENA"
  },
  {
    "name": "Big 5 Impact Awards",
    "url": "https://www.big5global.com/global-impact-awards/",
    "deadline": "~26th Jun",
    "awardingDate": "24th Nov",
    "region": "MENA"
  },
  {
    "name": "MENA Green Building Awards",
    "url": "https://emiratesgbc.org/awards/",
    "deadline": "~10th Jul",
    "awardingDate": "~26th Nov",
    "region": "MENA"
  },
  {
    "name": "IISE Operational Excellence Division Teaching Award",
    "url": "http://www.iienet2.org/Details.aspx?id=17204",
    "deadline": "~15th Feb",
    "awardingDate": "~10th May",
    "region": "North America"
  },
  {
    "name": "Ceramics of Italy Tile Competition",
    "url": "http://www.tilecompetition.com/",
    "deadline": "~28th Feb",
    "awardingDate": "~2nd May",
    "region": "North America"
  },
  {
    "name": "North American Copper in Architecture Awards",
    "url": "https://www.copper.org/applications/architecture/awards/submit.php",
    "deadline": "~27th Mar",
    "awardingDate": "~1st Sep",
    "region": "North America"
  },
  {
    "name": "Zweigwhite Hot Firm List",
    "url": "https://zweiggroup.com/products/hot-firm-award-2026?srsltid=AfmBOooz4755tFTzm_ij-a8Ld6BFilNT6t5FwXaJjXQ-jMAi6PqAV4Nt",
    "deadline": "~15th May",
    "awardingDate": "~2nd Oct",
    "region": "North America"
  },
  {
    "name": "Excellence in Welding Awards",
    "url": "https://www.aws.org/About/Awards/Excellence-in-Welding/",
    "deadline": "~26th Jun",
    "awardingDate": "22nd Oct",
    "region": "North America"
  },
  {
    "name": "CEF Construction Excellence Awards",
    "url": "https://www.cefni.co.uk/construction-excellence-awards/",
    "deadline": "~29th May",
    "awardingDate": "~1st Oct",
    "region": "Northern Ireland"
  },
  {
    "name": "ICE Northern Ireland Awards",
    "url": "https://www.ice.org.uk/about-us/what-we-do/ice-near-you/uk/ice-northern-ireland/awards",
    "deadline": "29th Oct",
    "awardingDate": "~1st Mar",
    "region": "Northern Ireland"
  },
  {
    "name": "Octabuild Builders Merchant Excellence Awards",
    "url": "https://octabuild.ie/awards",
    "deadline": "~31st Mar",
    "awardingDate": "~1st Oct",
    "region": "Northern Ireland & Republic of Ireland"
  },
  {
    "name": "All Ireland Occupational Safety Awards",
    "url": "http://safetyawards.ie/about/introduction/",
    "deadline": "~19th Jun",
    "awardingDate": "~11th Oct",
    "region": "Northern Ireland & Republic of Ireland"
  },
  {
    "name": "Building and Architect of the Year Awards",
    "url": "https://www.buildingoftheyear.ie/our-events",
    "deadline": "18th Dec",
    "awardingDate": "29th Apr",
    "region": "Republic of Ireland"
  },
  {
    "name": "Architectural Association of Ireland AAI Awards",
    "url": "https://architecturalassociation.ie/aai-awards-entry-rules/",
    "deadline": "~27th Mar",
    "awardingDate": "~14th Mar",
    "region": "Republic of Ireland"
  },
  {
    "name": "Irish Construction Industry Awards",
    "url": "https://www.constructionawards.ie/",
    "deadline": "~26th Jun",
    "awardingDate": "16th Oct",
    "region": "Republic of Ireland"
  },
  {
    "name": "The Fit Out Awards",
    "url": "https://www.fitoutawards.ie/awards",
    "deadline": "~7th Aug",
    "awardingDate": "25th Nov",
    "region": "Republic of Ireland"
  },
  {
    "name": "Siemens Innovative Student Engineer of the Year Award",
    "url": "https://www.engineersireland.ie/Students/Student-Membership/Student-member-benefits/2022-Siemens-Innovative-Student-Engineer-of-the-Year-Award",
    "deadline": "~30th Sep",
    "awardingDate": "~3rd Nov",
    "region": "Republic of Ireland"
  },
  {
    "name": "Irish Construction Excellence Awards",
    "url": "http://iceawards.ie/",
    "deadline": "24th Nov",
    "awardingDate": "~28th May",
    "region": "Republic of Ireland"
  },
  {
    "name": "RIAS Awards",
    "url": "https://riasawards.org.uk/enter",
    "deadline": "14th Jan",
    "awardingDate": "~1st Jun",
    "region": "Scotland"
  },
  {
    "name": "Scottish Home Awards",
    "url": "http://scottishhomeawards.com/",
    "deadline": "~17th Mar",
    "awardingDate": "~18th Jun",
    "region": "Scotland"
  },
  {
    "name": "My Place Awards",
    "url": "https://scottishcivictrust.org.uk/activities/my-place/my-place-awards",
    "deadline": "~29th Apr",
    "awardingDate": "~13th Mar",
    "region": "Scotland"
  },
  {
    "name": "Scotland Energy Efficiency Awards",
    "url": "https://energyefficiencyawards.co.uk/scotland/",
    "deadline": "~12th May",
    "awardingDate": "~12th Jun",
    "region": "Scotland"
  },
  {
    "name": "Scottish Civil Engineering Awards",
    "url": "https://cecascotland.co.uk/awards/scea/",
    "deadline": "~29th May",
    "awardingDate": "~25th Sep",
    "region": "Scotland"
  },
  {
    "name": "Scottish Roofing Awards",
    "url": "https://nfrc.awardsplatform.com/",
    "deadline": "~31st Jul",
    "awardingDate": "~25th Oct",
    "region": "Scotland"
  },
  {
    "name": "International Property Awards (Central & South America)",
    "url": "https://propertyawards.net/enter/central-south-america/",
    "deadline": "9th Dec",
    "awardingDate": "9th Jan",
    "region": "South America"
  },
  {
    "name": "Architectural Review AR Future Project Awards",
    "url": "https://futureprojects.architectural-review.com/fpa/en/page/home",
    "deadline": "4th Dec",
    "awardingDate": "13th Apr",
    "region": "UK"
  },
  {
    "name": "Which? Trusted Trader of the Month",
    "url": "https://for-traders.which.co.uk/advice/trader-of-the-month-process#:~:text=You%20may%20submit%20an%20application,Manager%20on%20029%202267%200040.",
    "deadline": "~5th Dec",
    "awardingDate": "~5th Jan",
    "region": "UK"
  },
  {
    "name": "Building Controls Industry Association BCIA Awards",
    "url": "https://www.bcia.co.uk/bcia-awards-2027",
    "deadline": "11th Dec",
    "awardingDate": "6th May",
    "region": "UK"
  },
  {
    "name": "Enginuity Skills Awards (Engineering)",
    "url": "https://enginuity.org/skills-awards-2027",
    "deadline": "20th Dec",
    "awardingDate": "30th Jun",
    "region": "UK"
  },
  {
    "name": "NHBC Pride in the Job Awards",
    "url": "https://www.nhbc.co.uk/awards-and-events/pride-in-the-job",
    "deadline": "31st Dec",
    "awardingDate": "9th Nov",
    "region": "UK"
  },
  {
    "name": "International Property Awards (UK)",
    "url": "https://propertyawards.net/",
    "deadline": "31st Dec",
    "awardingDate": "22nd Jan",
    "region": "UK"
  },
  {
    "name": "UK Roofing Awards",
    "url": "http://www.nfrc.co.uk/uk-roofing-awards/awards-home",
    "deadline": "8th Jan",
    "awardingDate": "16th Apr",
    "region": "UK"
  },
  {
    "name": "FMB Master Builder Awards",
    "url": "https://www.fmb.org.uk/master-builder-awards.html",
    "deadline": "8th Jan",
    "awardingDate": "24th Sep",
    "region": "UK"
  },
  {
    "name": "RIBA Stirling Prize",
    "url": "https://www.architecture.com/awards-and-competitions-landing-page/awards/riba-stirling-prize",
    "deadline": "14th Jan",
    "awardingDate": "4th Nov",
    "region": "UK"
  },
  {
    "name": "Ground Engineering GE Awards",
    "url": "https://awards.geplus.co.uk/GEAW25/en/page/home",
    "deadline": "15th Jan",
    "awardingDate": "16th Jun",
    "region": "UK"
  },
  {
    "name": "Flood & Coast Excellence Awards",
    "url": "https://www.ciwemevents.com/event/floodandcoast/excellence-awards",
    "deadline": "~23rd Jan",
    "awardingDate": "~7th Jun",
    "region": "UK"
  },
  {
    "name": "AJ Small Projects Awards",
    "url": "https://smallprojects.architectsjournal.co.uk/",
    "deadline": "29th Jan",
    "awardingDate": "~1st May",
    "region": "UK"
  },
  {
    "name": "MacRobert Award",
    "url": "https://macrobertaward.raeng.org.uk/",
    "deadline": "31st Jan",
    "awardingDate": "~13th Jul",
    "region": "UK"
  },
  {
    "name": "Engineering Talent Awards",
    "url": "https://engineeringtalentawards.com/",
    "deadline": "~2nd Feb",
    "awardingDate": "~13th Sep",
    "region": "UK"
  },
  {
    "name": "Pro Landscaper Business Awards",
    "url": "https://www.prolandscaperbusinessawards.com/",
    "deadline": "4th Feb",
    "awardingDate": "23rd Apr",
    "region": "UK"
  },
  {
    "name": "AJ100 Awards",
    "url": "https://aj100awards.architectsjournal.co.uk/aj1002026/en/page/home",
    "deadline": "~6th Feb",
    "awardingDate": "~19th Jun",
    "region": "UK"
  },
  {
    "name": "Housebuilder Product Awards",
    "url": "https://www.house-builder.co.uk/events/housebuilder-product-awards-2026-call-for-entries-/",
    "deadline": "~13th Feb",
    "awardingDate": "~8th Jun",
    "region": "UK"
  },
  {
    "name": "AJ Retrofit & Reuse Awards",
    "url": "https://retrofit.architectsjournal.co.uk/",
    "deadline": "26th Feb",
    "awardingDate": "16th Sep",
    "region": "UK"
  },
  {
    "name": "Association of Professional Landscapers APL Awards",
    "url": "https://hta.org.uk/current-events/apl-awards-2027",
    "deadline": "~27th Feb",
    "awardingDate": "12th Mar",
    "region": "UK"
  },
  {
    "name": "Life Sciences & Research Clusters Awards",
    "url": "https://lifescienceconf.co.uk/2025/en/page/categories",
    "deadline": "~27th Feb",
    "awardingDate": "~23rd Jun",
    "region": "UK"
  },
  {
    "name": "Housing Design Awards",
    "url": "http://www.hdawards.org/",
    "deadline": "~6th Mar",
    "awardingDate": "~1st Sep",
    "region": "UK"
  },
  {
    "name": "New Civil Engineer NCE Graduate & Apprentice Awards",
    "url": "https://nceawards.newcivilengineer.com/nceawards2026/en/page/nce-graduate-and-apprentice-awards",
    "deadline": "~6th Mar",
    "awardingDate": "~2nd Jul",
    "region": "UK"
  },
  {
    "name": "UKCW Role Models Awards",
    "url": "https://www.ukconstructionweek.com/home/role-models#:~:text=For%202024%20we%20are%20splitting,this%20October%20at%20UKCW%20Birmingham.",
    "deadline": "~15th Mar",
    "awardingDate": "~2nd Oct",
    "region": "UK"
  },
  {
    "name": "National Fenestration Awards",
    "url": "https://www.fenestrationawards.co.uk/",
    "deadline": "~23rd Mar",
    "awardingDate": "24th Oct",
    "region": "UK"
  },
  {
    "name": "Top 50 Women in Engineering Awards WE50",
    "url": "https://www.wes.org.uk/we50-awards/",
    "deadline": "~27th Mar",
    "awardingDate": "~23rd Jun",
    "region": "UK"
  },
  {
    "name": "University of the Built Environment Apprenticeship Awards",
    "url": "https://www.ube.ac.uk/apprenticeship-awards/",
    "deadline": "12th Apr",
    "awardingDate": "17th Jun",
    "region": "UK"
  },
  {
    "name": "Schueco Excellence Awards",
    "url": "https://excellence-awards.awardsplatform.com/about/RKrwLGXg",
    "deadline": "~15th Apr",
    "awardingDate": "~26th Jun",
    "region": "UK"
  },
  {
    "name": "BIID Interior Design Awards",
    "url": "https://biid.org.uk/awards",
    "deadline": "~15th Apr",
    "awardingDate": "15th Oct",
    "region": "UK"
  },
  {
    "name": "AIA UK Design Awards",
    "url": "https://www.aiauk.org/design-awards-call-for-entries",
    "deadline": "~18th Apr",
    "awardingDate": "~28th May",
    "region": "UK"
  },
  {
    "name": "ASBP Awards",
    "url": "https://asbp.org.uk/asbp-awards",
    "deadline": "~22nd Apr",
    "awardingDate": "~24th Jun",
    "region": "UK"
  },
  {
    "name": "Exemplar Sustainable Buildings Awards",
    "url": "https://esba.uk/",
    "deadline": "~22nd Apr",
    "awardingDate": "~24th Jun",
    "region": "UK"
  },
  {
    "name": "Brownfield Awards",
    "url": "https://www.brownfield-awards.environment-analyst.com/",
    "deadline": "~23rd Apr",
    "awardingDate": "12th Nov",
    "region": "UK"
  },
  {
    "name": "Inspiring Women in Construction & Engineering Awards",
    "url": "https://inspiring.constructionnews.co.uk/2025/en/page/awards",
    "deadline": "~24th Apr",
    "awardingDate": "~16th Sep",
    "region": "UK"
  },
  {
    "name": "Concrete Society Awards",
    "url": "http://www.concrete-awards.org.uk/default.asp",
    "deadline": "~24th Apr",
    "awardingDate": "11th Nov",
    "region": "UK"
  },
  {
    "name": "Construction Awards of Excellence",
    "url": "https://builders.org.uk/events/construction-awards-of-excellence-2026/",
    "deadline": "~30th Apr",
    "awardingDate": "12th Nov",
    "region": "UK"
  },
  {
    "name": "BMJ Industry Awards",
    "url": "https://www.bmjindustryawards.co.uk/",
    "deadline": "~1st May",
    "awardingDate": "~25th Sep",
    "region": "UK"
  },
  {
    "name": "AJ Architecture Awards",
    "url": "https://awards.architectsjournal.co.uk/",
    "deadline": "~1st May",
    "awardingDate": "26th Nov",
    "region": "UK"
  },
  {
    "name": "Glossop Award",
    "url": "https://www.geolsoc.org.uk/Groups-and-Networks/Specialist-Groups/Engineering-Group/Glossop-Award",
    "deadline": "~4th May",
    "awardingDate": "3rd Nov",
    "region": "UK"
  },
  {
    "name": "BD Architect of the Year Awards",
    "url": "https://awards.bdonline.co.uk/",
    "deadline": "~8th May",
    "awardingDate": "~7th Oct",
    "region": "UK"
  },
  {
    "name": "The Times Homebuilding & Renovating Awards",
    "url": "https://www.homebuilding.co.uk/news/awards",
    "deadline": "~11th May",
    "awardingDate": "~1st Dec",
    "region": "UK"
  },
  {
    "name": "British Construction & Infrastructure Awards (BCIA)",
    "url": "https://bcia.newcivilengineer.com/bcia2023/en/page/home",
    "deadline": "~15th May",
    "awardingDate": "14th Oct",
    "region": "UK"
  },
  {
    "name": "Housebuilder Awards",
    "url": "https://www.house-builder.co.uk/events/housebuilder-awards-2026/",
    "deadline": "~15th May",
    "awardingDate": "12th Nov",
    "region": "UK"
  },
  {
    "name": "British Coatings Federation BCF Awards",
    "url": "https://coatings.org.uk/page/BCFAwards2026",
    "deadline": "~15th May",
    "awardingDate": "12th Nov",
    "region": "UK"
  },
  {
    "name": "Institution of Engineering and Technology IET Achievement Awards",
    "url": "https://www.theiet.org/impact-society/awards-scholarships/achievement-awards/",
    "deadline": "~18th May",
    "awardingDate": "16th Oct",
    "region": "UK"
  },
  {
    "name": "Building Awards",
    "url": "https://building-awards.com/",
    "deadline": "~22nd May",
    "awardingDate": "3rd Nov",
    "region": "UK"
  },
  {
    "name": "RICS Matrics Surveyor Awards",
    "url": "https://www.rics.org/training-events/rics-awards/matrics-surveyor-awards",
    "deadline": "~22nd May",
    "awardingDate": "13th Nov",
    "region": "UK"
  },
  {
    "name": "Wood Awards",
    "url": "https://www.woodawards.com/",
    "deadline": "~22nd May",
    "awardingDate": "25th Nov",
    "region": "UK"
  },
  {
    "name": "Love to Rent Awards",
    "url": "https://www.lovetorentawards.co.uk/",
    "deadline": "~23rd May",
    "awardingDate": "23rd Oct",
    "region": "UK"
  },
  {
    "name": "The ECA Edmundson Apprentice of the Year Award",
    "url": "https://www.eca.co.uk/events/awards/eca-edmundson-awards",
    "deadline": "~29th May",
    "awardingDate": "~16th Sep",
    "region": "UK"
  },
  {
    "name": "Brick Awards",
    "url": "https://www.brick.org.uk/brick-awards/",
    "deadline": "~29th May",
    "awardingDate": "4th Nov",
    "region": "UK"
  },
  {
    "name": "Landscape Institute Awards",
    "url": "https://awards.landscapeinstitute.org/",
    "deadline": "~29th May",
    "awardingDate": "13th Nov",
    "region": "UK"
  },
  {
    "name": "Offsite Construction Awards",
    "url": "https://www.offsiteawards.co.uk/",
    "deadline": "~29th May",
    "awardingDate": "~15th Sep",
    "region": "UK"
  },
  {
    "name": "Shed of the Year Awards",
    "url": "https://www.readersheds.co.uk/",
    "deadline": "~31st May",
    "awardingDate": "~18th Sep",
    "region": "UK"
  },
  {
    "name": "Building the Future Awards",
    "url": "https://buildingthefutureawards.co.uk/",
    "deadline": "~31st May",
    "awardingDate": "5th Nov",
    "region": "UK"
  },
  {
    "name": "Designerati Awards",
    "url": "https://www.designerati.co.uk/awards",
    "deadline": "~1st Jun",
    "awardingDate": "12th Nov",
    "region": "UK"
  },
  {
    "name": "The Princess Royal Award for Emerging Engineers",
    "url": "https://www.ice.org.uk/eea",
    "deadline": "~3rd Jun",
    "awardingDate": "~23rd Mar",
    "region": "UK"
  },
  {
    "name": "Constructing Excellence Awards",
    "url": "https://constructingexcellence.org.uk/constructing-excellence-awards-2/",
    "deadline": "~3rd Jun",
    "awardingDate": "6th Dec",
    "region": "UK"
  },
  {
    "name": "ACE Consultancy & Engineering Awards",
    "url": "https://www.acenet.co.uk/consultancy-and-engineering-awards/",
    "deadline": "~4th Jun",
    "awardingDate": "~30th Jan",
    "region": "UK"
  },
  {
    "name": "ECA Industry Awards",
    "url": "https://www.eca.co.uk/events/awards/eca-industry-awards",
    "deadline": "~5th Jun",
    "awardingDate": "~9th Oct",
    "region": "UK"
  },
  {
    "name": "Facade Awards UK",
    "url": "https://www.facadeawardsuk.com/",
    "deadline": "~5th Jun",
    "awardingDate": "6th Nov",
    "region": "UK"
  },
  {
    "name": "Construction News CN Workforce Awards",
    "url": "https://workforceawards.constructionnews.co.uk/2024/en/page/home",
    "deadline": "~12th Jun",
    "awardingDate": "3rd Nov",
    "region": "UK"
  },
  {
    "name": "Great Place to Work - UK's Best Workplaces in Construction, Engineering & Property",
    "url": "https://www.greatplacetowork.co.uk/best-workplaces/construction",
    "deadline": "18th Jun",
    "awardingDate": "1st Sep",
    "region": "UK"
  },
  {
    "name": "British Homes Awards",
    "url": "https://www.britishhomesawards.co.uk/",
    "deadline": "~18th Jun",
    "awardingDate": "~12th Sep",
    "region": "UK"
  },
  {
    "name": "Pitched Roofing Awards",
    "url": "https://pitchedroofingawards.co.uk/",
    "deadline": "~19th Jun",
    "awardingDate": "20th Nov",
    "region": "UK"
  },
  {
    "name": "Institution of Engineering and Technology IET Young Woman Engineer of the Year Awards",
    "url": "https://youngwomenengineer.theiet.org/",
    "deadline": "~19th Jun",
    "awardingDate": "~7th Dec",
    "region": "UK"
  },
  {
    "name": "National Building and Construction Awards",
    "url": "https://eventsandpr.co.uk/national-building-and-construction-awards/",
    "deadline": "~25th Jun",
    "awardingDate": "~9th Oct",
    "region": "UK"
  },
  {
    "name": "BPIC Awards",
    "url": "https://www.bpicnetwork.com/awards23",
    "deadline": "~30th Jun",
    "awardingDate": "3rd Dec",
    "region": "UK"
  },
  {
    "name": "UK Society for Trenchless Technology UKSTT Awards",
    "url": "https://www.ukstt.org.uk/award-entry-form-2026/",
    "deadline": "~3rd Jul",
    "awardingDate": "~30th Sep",
    "region": "UK"
  },
  {
    "name": "Building Innovation Awards",
    "url": "https://buildinginnovationawards.co.uk/",
    "deadline": "~3rd Jul",
    "awardingDate": "~29th Sep",
    "region": "UK"
  },
  {
    "name": "TechFest Awards",
    "url": "https://techfest.london/techfest2026/en/page/home",
    "deadline": "~3rd Jul",
    "awardingDate": "25th Nov",
    "region": "UK"
  },
  {
    "name": "RIBA Reinvention Award",
    "url": "https://www.architecture.com/awards-and-competitions-landing-page/awards/RIBA-Reinvention-Award",
    "deadline": "~10th Jul",
    "awardingDate": "15th Oct",
    "region": "UK"
  },
  {
    "name": "Building Engineering Services Association BESA Industry Awards",
    "url": "https://www.thebesa.com/the-besa-awards",
    "deadline": "~10th Jul",
    "awardingDate": "22nd Oct",
    "region": "UK"
  },
  {
    "name": "Structural Timber Awards",
    "url": "http://www.structuraltimberawards.co.uk/",
    "deadline": "~11th Jul",
    "awardingDate": "~7th Oct",
    "region": "UK"
  },
  {
    "name": "WhatHouse? Awards",
    "url": "https://whathouseawards.co.uk/",
    "deadline": "~17th Jul",
    "awardingDate": "20th Nov",
    "region": "UK"
  },
  {
    "name": "Builders' Merchants Awards",
    "url": "https://www.merchants-awards.co.uk/",
    "deadline": "~19th Jul",
    "awardingDate": "27th Nov",
    "region": "UK"
  },
  {
    "name": "CIBSE Young Engineers Awards",
    "url": "https://www.cibse.org/events/cibse-awards/cibse-young-engineers-awards/",
    "deadline": "~20th Jul",
    "awardingDate": "~8th Oct",
    "region": "UK"
  },
  {
    "name": "Inside Housing Development Awards",
    "url": "https://ihda.co.uk/",
    "deadline": "~31st Jul",
    "awardingDate": "24th Nov",
    "region": "UK"
  },
  {
    "name": "UK Fencing Awards",
    "url": "https://afiorg.uk/uk-fencing-awards/the-uk-fencing-awards/",
    "deadline": "~31st Jul",
    "awardingDate": "12th Nov",
    "region": "UK"
  },
  {
    "name": "G26 Awards (Glass and Glazing Industry)",
    "url": "https://g-awards.com/gawards2025/en/page/home",
    "deadline": "~10th Aug",
    "awardingDate": "27th Nov",
    "region": "UK"
  },
  {
    "name": "National Church Awards",
    "url": "https://www.nationalchurchestrust.org/impact/awards",
    "deadline": "~11th Aug",
    "awardingDate": "~22nd Oct",
    "region": "UK"
  },
  {
    "name": "British Demolition Awards",
    "url": "http://www.britishdemolitionawards.com/",
    "deadline": "~14th Aug",
    "awardingDate": "~4th Sep",
    "region": "UK"
  },
  {
    "name": "CIBSE Building Performance Awards",
    "url": "https://www.cibse.org/BPA",
    "deadline": "~1st Sep",
    "awardingDate": "4th Mar",
    "region": "UK"
  },
  {
    "name": "Plant & Civil Engineer Construction, Quarry & Recycling Awards",
    "url": "https://plantandcivilengineer.com/awards-2026/",
    "deadline": "~4th Sep",
    "awardingDate": "19th Nov",
    "region": "UK"
  },
  {
    "name": "Construction Computing Awards (The Hammers)",
    "url": "https://constructioncomputingawards.co.uk/",
    "deadline": "~11th Sep",
    "awardingDate": "12th Nov",
    "region": "UK"
  },
  {
    "name": "Construction Marketing Awards",
    "url": "https://cmawards.co.uk/",
    "deadline": "~11th Sep",
    "awardingDate": "19th Nov",
    "region": "UK"
  },
  {
    "name": "The Engineer Collaborate to Innovate Awards",
    "url": "https://awards.theengineer.co.uk/c2i24/en/page/home",
    "deadline": "~11th Sep",
    "awardingDate": "~26th Feb",
    "region": "UK"
  },
  {
    "name": "National Energy Efficiency Awards",
    "url": "https://energyefficiencyawards.co.uk/",
    "deadline": "~18th Sep",
    "awardingDate": "~9th Oct",
    "region": "UK"
  },
  {
    "name": "Women in Living 100 (WIL100)",
    "url": "https://living.insidehousing.co.uk/news/entries-open-inside-housing-living-celebrates-100-exceptional-women-across-living-sector-97607",
    "deadline": "~18th Sep",
    "awardingDate": "25th Nov",
    "region": "UK"
  },
  {
    "name": "Build It Awards",
    "url": "https://builditawards.co.uk/",
    "deadline": "~18th Sep",
    "awardingDate": "27th Nov",
    "region": "UK"
  },
  {
    "name": "Lifting Equipment Engineers Association LEEA Awards",
    "url": "https://awards.leeaint.com/",
    "deadline": "~21st Sep",
    "awardingDate": "24th Nov",
    "region": "UK"
  },
  {
    "name": "ICE Tom Barton Award",
    "url": "https://getitright.uk.com/news/giri-activity/nominations-open-for-2026-tom-barton-award",
    "deadline": "~8th Oct",
    "awardingDate": "~3rd Oct",
    "region": "UK"
  },
  {
    "name": "Institution of Civil Engineers ICE Awards",
    "url": "https://www.ice.org.uk/careers-learning/develop-your-career/awards-and-competitions/ice-awards",
    "deadline": "~8th Oct",
    "awardingDate": "~8th Oct",
    "region": "UK"
  },
  {
    "name": "Federation of Piling Specialists Awards",
    "url": "https://www.fps.org.uk/events/fps-awards-2025/#:~:text=This%20award%20is%20open%20to,experience%20levels%20and%20career%20stages.&text=This%20award%20celebrates%20outstanding%20teamwork,project%20or%20across%20multiple%20projects.",
    "deadline": "23rd Oct",
    "awardingDate": "4th Dec",
    "region": "UK"
  },
  {
    "name": "Royal Academy of Engineering Awards",
    "url": "https://raeng.org.uk/programmes-and-prizes/prizes",
    "deadline": "27th Oct",
    "awardingDate": "~8th Jul",
    "region": "UK"
  },
  {
    "name": "RIBAJ MacEwen Award",
    "url": "https://www.ribaj.com/buildings/enter-now-macewen-award",
    "deadline": "28th Oct",
    "awardingDate": "~21st Dec",
    "region": "UK"
  },
  {
    "name": "Royal Academy of Engineering Major Project Award for Sustainability",
    "url": "https://raeng.org.uk/programmes-and-prizes/prizes/major-project-award-for-sustainability",
    "deadline": "~29th Oct",
    "awardingDate": "~9th Jul",
    "region": "UK"
  },
  {
    "name": "Digital Construction Awards",
    "url": "https://digitalconstructionawards.co.uk/",
    "deadline": "7th Nov",
    "awardingDate": "~18th Mar",
    "region": "UK"
  },
  {
    "name": "RIBA House of the Year Award (Grand Designs)",
    "url": "https://www.architecture.com/awards-and-competitions-landing-page/awards/riba-house-of-the-year",
    "deadline": "11th Nov",
    "awardingDate": "~4th Dec",
    "region": "UK"
  },
  {
    "name": "The Pineapples",
    "url": "https://www.festivalofplace.co.uk/thepineapples",
    "deadline": "12th Nov",
    "awardingDate": "~24th Feb",
    "region": "UK"
  },
  {
    "name": "Tile Association Awards",
    "url": "https://www.ttaawards.com/",
    "deadline": "31st Dec",
    "awardingDate": "7th May",
    "region": "UK & Republic of Ireland"
  },
  {
    "name": "Planning Awards",
    "url": "https://www.planningawards.com/",
    "deadline": "~5th Feb",
    "awardingDate": "~4th Jun",
    "region": "UK & Republic of Ireland"
  },
  {
    "name": "Construction News Awards",
    "url": "https://awards.constructionnews.co.uk/cnaw2027/en/page/home",
    "deadline": "12th Feb",
    "awardingDate": "8th Jul",
    "region": "UK & Republic of Ireland"
  },
  {
    "name": "Construction News CN Specialists Awards",
    "url": "https://specialistsawards.constructionnews.co.uk/cnsp2026/en/page/home",
    "deadline": "~3rd Apr",
    "awardingDate": "~3rd Sep",
    "region": "UK & Republic of Ireland"
  },
  {
    "name": "RIDBA Building Awards",
    "url": "https://ridba.org.uk/ridba-building-awards-2025-winners/",
    "deadline": "~2nd May",
    "awardingDate": "~19th Sep",
    "region": "UK & Republic of Ireland"
  },
  {
    "name": "BALI National Landscape Awards",
    "url": "https://www.baliawards.co.uk/",
    "deadline": "~8th Jun",
    "awardingDate": "~5th Dec",
    "region": "UK & Republic of Ireland"
  },
  {
    "name": "Galvanizers Association Galvanizing Awards (GAGAs)",
    "url": "https://galvanizing.org.uk/construction-awards/",
    "deadline": "~26th Jun",
    "awardingDate": "~11th Aug",
    "region": "UK & Republic of Ireland"
  },
  {
    "name": "Digital Construction Live Awards",
    "url": "https://digitalconstructionlive.com/awards/",
    "deadline": "~25th Sep",
    "awardingDate": "~19th Feb",
    "region": "UK & Republic of Ireland"
  },
  {
    "name": "Wales Energy Efficiency Awards",
    "url": "https://energyefficiencyawards.co.uk/wales/",
    "deadline": "~24th Mar",
    "awardingDate": "~24th Apr",
    "region": "Wales"
  },
  {
    "name": "ICE Wales Cymru Project Awards",
    "url": "https://www.ice.org.uk/about-us/what-we-do/ice-near-you/uk/ice-wales-cymru/awards/project-awards",
    "deadline": "~10th Apr",
    "awardingDate": "~25th Sep",
    "region": "Wales"
  }
];

export const VERIFIED_AWARD_WINNERS: VerifiedWinner[] = [
  {
    "id": "fidic-2026-lianghekou",
    "year": 2026,
    "awardBody": "FIDIC Project Awards",
    "category": "Energy, Power & Industrial",
    "distinction": "Project of the Year (Megaproject)",
    "title": "Lianghekou Hydropower Station on the Yalong River",
    "contractor": "PowerChina Chengdu Engineering Corp. · Yalong River Hydropower · CIECC",
    "companyId": "powerchina",
    "location": "Sichuan, China",
    "summary": "3,000 MW high-altitude rockfill dam and underground powerhouse recognized by FIDIC in New Delhi for extreme-terrain civil engineering and clean-energy storage.",
    "sourceUrl": "https://fidic.org/node/44601"
  },
  {
    "id": "fidic-2026-klamath",
    "year": 2026,
    "awardBody": "FIDIC Project Awards",
    "category": "Project of the Year",
    "distinction": "Project of the Year (Large Project)",
    "title": "Klamath River Renewal Programme",
    "contractor": "Klamath River Renewal Corporation · Kiewit · AECOM",
    "location": "California & Oregon, USA",
    "summary": "Largest dam removal and river ecosystem restoration project in US history, restoring 400+ miles of free-flowing salmon habitat.",
    "sourceUrl": "https://fidic.org/node/44601"
  },
  {
    "id": "cidc-2026-tata-projects",
    "year": 2026,
    "awardBody": "CIDC Vishwakarma Awards",
    "category": "Energy, Power & Industrial",
    "distinction": "17th CIDC Achievement Award",
    "title": "Industrial Cleanroom & Semiconductor Fab EPC Execution",
    "contractor": "Tata Projects Limited",
    "companyId": "tata-projects",
    "location": "Dholera & Sanand, Gujarat, India",
    "summary": "Honored at the 17th CIDC Vishwakarma Awards for pioneering cleanroom structural execution, gigafactory steel erection, and zero-LTI site safety.",
    "sourceUrl": "https://www.cidc.in/"
  },
  {
    "id": "cidc-2026-kalpataru",
    "year": 2026,
    "awardBody": "CIDC Vishwakarma Awards",
    "category": "Rail & Highways",
    "distinction": "Best Construction Project & Partner in Progress",
    "title": "Urban Metro Viaduct & High-Voltage T&D Corridors",
    "contractor": "Kalpataru Projects International Limited (KPIL)",
    "companyId": "kalpataru-projects",
    "location": "Gujarat & Pan-India",
    "summary": "Recognized by CIDC for mechanized precast U-girder metro execution and cross-border power transmission delivery.",
    "sourceUrl": "https://www.cidc.in/"
  },
  {
    "id": "cw-india-2026-lnt",
    "year": 2026,
    "awardBody": "Construction Week India Awards",
    "category": "Bridges & Tunnels",
    "distinction": "Infrastructure Project of the Year",
    "title": "Mumbai Coastal & High-Speed Rail Viaduct Packages",
    "contractor": "Larsen & Toubro (L&T)",
    "companyId": "larsen-toubro",
    "location": "Maharashtra & Gujarat, India",
    "summary": "Selected from 630+ entries across 72 cities for full-span prestressed box-girder launching and marine tunnel engineering.",
    "sourceUrl": "https://www.constructionweekonline.in/"
  },
  {
    "id": "irf-2026-morava-corridor",
    "year": 2026,
    "awardBody": "IRF Global Road Achievement Awards",
    "category": "Rail & Highways",
    "distinction": "Environmental Mitigation & Quality Winner",
    "title": "Morava Corridor 112 km Digital Motorway",
    "contractor": "Bechtel–ENKA Joint Venture",
    "companyId": "bechtel",
    "location": "Central Serbia",
    "summary": "Presented in Santa Clara for integrating flood-resilient river training with 5G smart-highway corridor telemetry.",
    "sourceUrl": "https://www.irf.global/graa/"
  },
  {
    "id": "irf-2026-yusufeli",
    "year": 2026,
    "awardBody": "IRF Global Road Achievement Awards",
    "category": "Bridges & Tunnels",
    "distinction": "Construction Methodology & Finance Winner",
    "title": "Yusufeli Central Viaduct & Aydın–Denizli Motorway",
    "contractor": "Ministry of Transport and Infrastructure, Turkey",
    "location": "Turkey",
    "summary": "Recognized for balanced-cantilever mountain viaduct construction spanning deep reservoir gorges.",
    "sourceUrl": "https://www.irf.global/graa/"
  },
  {
    "id": "agc-2026-sundt",
    "year": 2026,
    "awardBody": "AGC Construction Safety Excellence Awards",
    "category": "Contractor & Safety Excellence",
    "distinction": "National Grand Award Winner",
    "title": "Enterprise Zero-Incident Field Leadership Program",
    "contractor": "Sundt Construction",
    "location": "Tempe, Arizona, USA",
    "summary": "Awarded AGC’s top national safety honor for predictive risk analytics and craft-led hazard prevention across heavy civil and industrial sites.",
    "sourceUrl": "https://www.agc.org/safety-awards"
  },
  {
    "id": "enr-2025-limberlost",
    "year": 2025,
    "awardBody": "ENR Global Best Projects",
    "category": "Project of the Year",
    "distinction": "Global Project of the Year",
    "title": "Limberlost Place — 10-Storey Mass Timber Academic Tower",
    "contractor": "PCL Constructors Canada · Moriyama Teshima · Acton Ostry",
    "location": "Toronto, Canada",
    "summary": "Named ENR’s 2025 Global Project of the Year for pioneering tall-timber structural engineering and net-zero carbon campus design.",
    "sourceUrl": "https://www.enr.com/global-best-projects"
  },
  {
    "id": "enr-2025-vung-ang",
    "year": 2025,
    "awardBody": "ENR Global Best Projects",
    "category": "Airports & Ports",
    "distinction": "Best Power/Industrial & Marine Package",
    "title": "Vung Ang II Thermal Power Marine Intake & Jetty Works",
    "contractor": "Samsung C&T · Doosan Enerbility",
    "location": "Ha Tinh Province, Vietnam",
    "summary": "Honored by ENR for deepwater offshore intake caissons and typhoon-resilient coastal marine construction.",
    "sourceUrl": "https://www.enr.com/global-best-projects"
  },
  {
    "id": "iabse-2025-shenzhen-zhongshan",
    "year": 2025,
    "awardBody": "IABSE Project & Technology Awards",
    "category": "Bridges & Tunnels",
    "distinction": "IABSE Award for Infrastructure",
    "title": "Shenzhen–Zhongshan 24 km Cross-Sea Link",
    "contractor": "CCCC Highway Consultants · China Communications Construction",
    "location": "Guangdong, China",
    "summary": "Won IABSE’s premier Infrastructure Award combining an 8-lane immersed tube tunnel, artificial islands, and 1,666 m suspension bridge.",
    "sourceUrl": "https://www.iabse.org/Awards"
  },
  {
    "id": "iabse-2025-gull-wing",
    "year": 2025,
    "awardBody": "IABSE Project & Technology Awards",
    "category": "Bridges & Tunnels",
    "distinction": "Small Road & Rail Bridges Winner",
    "title": "Gull Wing Rolling Bascule Bridge",
    "contractor": "Farrans Construction · Arup · Suffolk County Council",
    "location": "Lowestoft, United Kingdom",
    "summary": "Recognized for its iconic counterweighted rolling-bascule steel span across Lake Lothing.",
    "sourceUrl": "https://www.iabse.org/Awards"
  },
  {
    "id": "agc-2025-hensel-phelps",
    "year": 2025,
    "awardBody": "AGC Construction Safety Excellence Awards",
    "category": "Contractor & Safety Excellence",
    "distinction": "National Grand Award Winner",
    "title": "Aviation & Mission-Critical Safety Management System",
    "contractor": "Hensel Phelps",
    "location": "Greeley, Colorado, USA",
    "summary": "Awarded AGC’s 2025 Grand Award for field-first safety culture across active airport terminals and federal facilities.",
    "sourceUrl": "https://www.agc.org/safety-awards"
  },
  {
    "id": "cw-india-2025-spml",
    "year": 2025,
    "awardBody": "Construction Week India Awards",
    "category": "Contractor & Safety Excellence",
    "distinction": "Lifetime Achievement & Infrastructure Leadership",
    "title": "Water & Urban Utility Infrastructure Delivery",
    "contractor": "SPML Infra · Puravankara · Rustomjee",
    "location": "Mumbai & Bengaluru, India",
    "summary": "Recognized at Construction Week India 2025 for multi-decade urban water supply and high-rise commercial development.",
    "sourceUrl": "https://www.constructionweekonline.in/"
  },
  {
    "id": "enr-2024-grand-paris",
    "year": 2024,
    "awardBody": "ENR Global Best Projects",
    "category": "Bridges & Tunnels",
    "distinction": "Global Best Project — Rail & Transit",
    "title": "Grand Paris Express Line 14 South & Orly Airport Link",
    "contractor": "VINCI Construction · Société des Grands Projets",
    "companyId": "vinci",
    "location": "Paris, France",
    "summary": "Honored for automated TBM tunneling and seamless underground station integration serving Orly International Airport.",
    "sourceUrl": "https://www.enr.com/global-best-projects"
  },
  {
    "id": "enr-2024-jfk-terminal",
    "year": 2024,
    "awardBody": "ENR Global Best Projects",
    "category": "Airports & Ports",
    "distinction": "Award of Merit — Aviation",
    "title": "New Terminal & Airside Concourse Modernization",
    "contractor": "Ferrovial · Clark Construction · Turner",
    "companyId": "ferrovial",
    "location": "New York & Washington, USA",
    "summary": "Recognized for phased live-airport concourse construction and automated baggage-handling integration.",
    "sourceUrl": "https://www.enr.com/global-best-projects"
  },
  {
    "id": "fidic-2024-geneva",
    "year": 2024,
    "awardBody": "FIDIC Project Awards",
    "category": "Energy, Power & Industrial",
    "distinction": "Highly Commended Megaproject",
    "title": "High-Voltage Clean Energy Grid Reinforcement",
    "contractor": "ACCIONA · GenusPlus JV · Transgrid",
    "companyId": "acciona",
    "location": "New South Wales, Australia",
    "summary": "Highlighted at the FIDIC Geneva conference for 500 kV transmission corridor engineering unlocking renewable generation.",
    "sourceUrl": "https://fidic.org/"
  },
  {
    "id": "agc-2024-jordan-foster",
    "year": 2024,
    "awardBody": "AGC Construction Safety Excellence Awards",
    "category": "Contractor & Safety Excellence",
    "distinction": "National Grand Award Winner",
    "title": "Zero-Harm Craft Empowerment & Fall-Protection Standard",
    "contractor": "Jordan Foster Construction",
    "location": "El Paso, Texas, USA",
    "summary": "Named AGC 2024 Grand Award winner for sustained low TRIR safety metrics across commercial and border infrastructure.",
    "sourceUrl": "https://www.agc.org/safety-awards"
  },
  {
    "id": "enr-2023-chenab",
    "year": 2023,
    "awardBody": "ENR Global Best Projects",
    "category": "Bridges & Tunnels",
    "distinction": "Global Best Project — Bridges & Rail",
    "title": "Chenab Rail Bridge & Himalayan Mountain Alignment",
    "contractor": "Afcons Infrastructure · Konkan Railway · VSL",
    "companyId": "afcons",
    "location": "Reasi, Jammu & Kashmir, India",
    "summary": "World’s highest railway arch bridge (359 m above Chenab River), engineered by Afcons for extreme seismic and wind loads.",
    "sourceUrl": "https://www.enr.com/global-best-projects"
  },
  {
    "id": "cw-india-2023-lnt-urban",
    "year": 2023,
    "awardBody": "Construction Week India Awards",
    "category": "Buildings & Commercial",
    "distinction": "Contractor & Commercial Build Winner",
    "title": "GIFT City & Next-Gen Commercial Towers",
    "contractor": "Larsen & Toubro · PSP Projects · Shapoorji Pallonji",
    "companyId": "psp-projects",
    "location": "Gujarat & Maharashtra, India",
    "summary": "Celebrated for smart-district commercial construction, precast façade speed, and green building certification.",
    "sourceUrl": "https://www.constructionweekonline.in/"
  },
  {
    "id": "cidc-2023-hcc",
    "year": 2023,
    "awardBody": "CIDC Vishwakarma Awards",
    "category": "Bridges & Tunnels",
    "distinction": "14th CIDC Achievement Award — Tunnels",
    "title": "Himalayan Broad-Gauge Rail & Hydro Tunneling",
    "contractor": "Hindustan Construction Company (HCC)",
    "companyId": "hindustan-construction",
    "location": "Uttarakhand, India",
    "summary": "Recognized by CIDC for twin-tube NATM excavation across fragile Himalayan geological fault zones.",
    "sourceUrl": "https://www.cidc.in/"
  },
  {
    "id": "irf-2023-bharatmala",
    "year": 2023,
    "awardBody": "IRF Global Road Achievement Awards",
    "category": "Rail & Highways",
    "distinction": "Global Road Achievement — Highway Corridors",
    "title": "Access-Controlled Greenfield Expressway Pavements",
    "contractor": "IRB Infrastructure · Dilip Buildcon · NHAI",
    "companyId": "irb-infra",
    "location": "Uttar Pradesh & Rajasthan, India",
    "summary": "Honored by IRF Global for high-speed slip-form concrete paving and wildlife-crossing expressway design.",
    "sourceUrl": "https://www.irf.global/graa/"
  }
];
