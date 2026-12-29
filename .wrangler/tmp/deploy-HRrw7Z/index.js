var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// src/data/metros.json
var metros_default = [
  {
    slug: "austin-tx",
    city: "Austin",
    state: "TX",
    stateFull: "Texas",
    centerZip: "78701",
    zipPrefixes: [
      "786",
      "787"
    ],
    proCorridor: "McNeil Rd Masonry Corridor, South Congress Industrial & East 6th",
    localBagEstimateRange: "$26 \u2013 $38",
    regionalNote: "Central Texas limestone geology means Austin stucco and masonry yards routinely stock pure white Type I Portland cement (Lehigh / Cemex White), Type S dolomitic lime, and #45/#50 kiln-dried silica sand year-round.",
    yards: [
      {
        id: "atx-1",
        name: "Acme Brick, Tile & Stone \u2014 Austin Masonry Yard",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "4.2 mi",
        address: "6801 N Lamar Blvd, Austin, TX 78752",
        phone: "(512) 458-9131",
        hours: "Mon\u2013Fri 7:00 AM \u2013 4:30 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Acme+Brick+Austin+TX+78752",
        stockNote: "Carries 94 lb White Type I Portland, Type S Hydrated Lime & fine washed masonry sand."
      },
      {
        id: "atx-2",
        name: "Texas Masonry & Stucco Supply \u2014 North Austin",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "6.8 mi",
        address: "9705 Burnet Rd, Austin, TX 78758",
        phone: "(512) 836-2040",
        hours: "Mon\u2013Fri 6:30 AM \u2013 4:30 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Masonry+Stucco+Supply+Burnet+Rd+Austin+TX",
        stockNote: "Full plastering sand gradations (40\u201360 mesh silica) and ASTM C207 Type S lime."
      },
      {
        id: "atx-3",
        name: "White Cap Construction Supply \u2014 South Austin",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "5.4 mi",
        address: "4115 S Congress Ave, Austin, TX 78745",
        phone: "(512) 443-1914",
        hours: "Mon\u2013Fri 6:30 AM \u2013 5:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=White+Cap+South+Congress+Austin+TX",
        stockNote: "Kiln-dried #45/#60 industrial silica sandbags & stainless finishing trowels."
      },
      {
        id: "atx-4",
        name: "The Home Depot Pro Desk \u2014 Mueller / Barbara Jordan",
        category: "BIG BOX FALLBACK",
        distanceMiles: "3.6 mi",
        address: "1200 Barbara Jordan Blvd, Austin, TX 78723",
        phone: "(512) 467-8488",
        hours: "Mon\u2013Sat 6:00 AM \u2013 10:00 PM \xB7 Sun 8:00 AM \u2013 8:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Home+Depot+1200+Barbara+Jordan+Blvd+Austin+TX",
        stockNote: "Weekend DIY pickup for Type S Lime; verify fine silica/pool-filter sand grit and white Portland bay count."
      },
      {
        id: "atx-5",
        name: "Lowe's Pro Supply Desk \u2014 Sunset Valley",
        category: "BIG BOX FALLBACK",
        distanceMiles: "5.9 mi",
        address: "5400 Brodie Ln, Sunset Valley, TX 78745",
        phone: "(512) 891-3060",
        hours: "Mon\u2013Sat 6:00 AM \u2013 10:00 PM \xB7 Sun 8:00 AM \u2013 8:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Lowes+5400+Brodie+Ln+Austin+TX",
        stockNote: "Convenient evening/Sunday hours; inspect bags to confirm pure Portland (not pre-mixed mortar)."
      }
    ]
  },
  {
    slug: "los-angeles-ca",
    city: "Los Angeles",
    state: "CA",
    stateFull: "California",
    centerZip: "90012",
    zipPrefixes: [
      "900",
      "902",
      "910",
      "911",
      "912",
      "913",
      "914",
      "915",
      "916"
    ],
    proCorridor: "Sun Valley Aggregates District, Vernon, West Adams & San Fernando Rd",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Southern California has the deepest exterior/interior stucco supply network in North America. Local plastering yards routinely stock #30 and #60 washed silica, Western Type S hydrated lime, and Cemex/Riverside White Portland in single retail sacks.",
    yards: [
      {
        id: "lax-1",
        name: "Westside Building Material \u2014 Los Angeles Plaster Yard",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "4.8 mi",
        address: "5700 W Jefferson Blvd, Los Angeles, CA 90016",
        phone: "(323) 937-3821",
        hours: "Mon\u2013Fri 6:00 AM \u2013 4:00 PM \xB7 Sat 7:00 AM \u2013 12:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Westside+Building+Material+Los+Angeles+CA",
        stockNote: "Premier LA plastering yard carrying #30/#60 graded silica sand, Type S lime, and white plastic/Portland cement."
      },
      {
        id: "lax-2",
        name: "Bourget Bros. Building Materials \u2014 Santa Monica",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "9.4 mi",
        address: "1636 11th St, Santa Monica, CA 90404",
        phone: "(310) 450-6556",
        hours: "Mon\u2013Fri 6:30 AM \u2013 4:30 PM \xB7 Sat 7:30 AM \u2013 2:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Bourget+Bros+Building+Materials+Santa+Monica+CA",
        stockNote: "Retail-friendly counter with kiln-dried silica grits, pure white Type I/II Portland, and fine finish trowels."
      },
      {
        id: "lax-3",
        name: "Sepulveda Building Materials \u2014 Silver Lake / Glendale Corridor",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "5.1 mi",
        address: "4810 San Fernando Rd, Glendale, CA 91204",
        phone: "(818) 244-4151",
        hours: "Mon\u2013Fri 6:30 AM \u2013 4:30 PM \xB7 Sat 7:00 AM \u2013 1:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Building+Materials+San+Fernando+Rd+Glendale+CA",
        stockNote: "Stocks fine plastering silica, ASTM C207 Type S lime, and SCAQMD-compliant masonry primers."
      },
      {
        id: "lax-4",
        name: "The Home Depot Pro Desk \u2014 Cypress Park / Figueroa",
        category: "BIG BOX FALLBACK",
        distanceMiles: "2.7 mi",
        address: "2055 N Figueroa St, Los Angeles, CA 90065",
        phone: "(323) 227-9040",
        hours: "Mon\u2013Sat 6:00 AM \u2013 10:00 PM \xB7 Sun 7:00 AM \u2013 8:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Home+Depot+2055+N+Figueroa+St+Los+Angeles+CA",
        stockNote: "Central LA weekend pickup; verify pure white Portland (not rapid-set stucco patch)."
      },
      {
        id: "lax-5",
        name: "Lowe's Pro Desk \u2014 Mid-City / Pico Blvd",
        category: "BIG BOX FALLBACK",
        distanceMiles: "6.2 mi",
        address: "4550 W Pico Blvd, Los Angeles, CA 90019",
        phone: "(323) 938-5800",
        hours: "Mon\u2013Sat 6:00 AM \u2013 9:00 PM \xB7 Sun 8:00 AM \u2013 8:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Lowes+4550+W+Pico+Blvd+Los+Angeles+CA",
        stockNote: "Call Pro Desk ahead to confirm 50-grit silica / pool filter sand and Type S lime bag inventory."
      }
    ]
  },
  {
    slug: "new-york-ny",
    city: "New York",
    state: "NY",
    stateFull: "New York",
    centerZip: "10001",
    zipPrefixes: [
      "100",
      "101",
      "104",
      "111",
      "112",
      "113"
    ],
    proCorridor: "Long Island City, Maspeth Queens, Gowanus Brooklyn & Port Morris Bronx",
    localBagEstimateRange: "$30 \u2013 $44",
    regionalNote: "In NYC co-op and brownstone wet-room renovations, CALTEN 18-lb concentrate boxes ride standard passenger elevators while your contractor or courier grabs 2\u20133 bags of white Portland, Type S lime, and fine silica across the river in LIC or Gowanus.",
    yards: [
      {
        id: "nyc-1",
        name: "Feldman Lumber & Masonry Supply \u2014 Gowanus / Brooklyn",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "4.6 mi",
        address: "1281 Metropolitan Ave, Brooklyn, NY 11237",
        phone: "(718) 497-1100",
        hours: "Mon\u2013Fri 6:30 AM \u2013 4:30 PM \xB7 Sat 7:00 AM \u2013 12:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Masonry+Building+Supply+Metropolitan+Ave+Brooklyn+NY",
        stockNote: "Full brownstone/plastering inventory: Lehigh White Type I cement, Type S lime, and fine white silica."
      },
      {
        id: "nyc-2",
        name: "Long Island City Masonry & Plaster Supply",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "3.1 mi",
        address: "38-40 Review Ave, Long Island City, NY 11101",
        phone: "(718) 392-5400",
        hours: "Mon\u2013Fri 6:30 AM \u2013 4:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Masonry+Supply+Long+Island+City+NY+11101",
        stockNote: "Closest pro yard to Midtown Manhattan; stocks #45/#60 kiln-dried silica and ASTM C207 lime."
      },
      {
        id: "nyc-3",
        name: "Kamco Supply Corp \u2014 Maspeth / Queens Plaster Hub",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "5.8 mi",
        address: "57-00 49th Pl, Maspeth, NY 11378",
        phone: "(718) 366-7700",
        hours: "Mon\u2013Fri 6:00 AM \u2013 4:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Kamco+Supply+Maspeth+NY",
        stockNote: "Call ahead for single-bag counter retail; extensive plastering lime and cement backer inventory."
      },
      {
        id: "nyc-4",
        name: "The Home Depot Pro Desk \u2014 Long Island City / Northern Blvd",
        category: "BIG BOX FALLBACK",
        distanceMiles: "3.8 mi",
        address: "50-10 Northern Blvd, Long Island City, NY 11101",
        phone: "(718) 278-9031",
        hours: "Mon\u2013Sat 6:00 AM \u2013 10:00 PM \xB7 Sun 7:00 AM \u2013 8:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Home+Depot+50-10+Northern+Blvd+Long+Island+City+NY",
        stockNote: "Full parking lot loading (unlike Manhattan 23rd St express store); call Pro Desk for white cement count."
      },
      {
        id: "nyc-5",
        name: "Lowe's Pro Desk \u2014 Gowanus / 9th Street Brooklyn",
        category: "BIG BOX FALLBACK",
        distanceMiles: "4.9 mi",
        address: "118 2nd Ave, Brooklyn, NY 11215",
        phone: "(718) 249-1151",
        hours: "Mon\u2013Sat 6:00 AM \u2013 10:00 PM \xB7 Sun 7:00 AM \u2013 8:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Lowes+118+2nd+Ave+Brooklyn+NY",
        stockNote: "Weekend DIY pickup for Brooklyn/Manhattan renovations; check sand mesh fineness."
      }
    ]
  },
  {
    slug: "chicago-il",
    city: "Chicago",
    state: "IL",
    stateFull: "Illinois",
    centerZip: "60607",
    zipPrefixes: [
      "606",
      "600",
      "601",
      "602",
      "603",
      "604",
      "605"
    ],
    proCorridor: "Elston Ave Industrial Corridor, Cicero & Bridgeport",
    localBagEstimateRange: "$25 \u2013 $36",
    regionalNote: "Illinois is home to Ottawa industrial silica deposits\u2014the gold standard for round-grain kiln-dried 40\u201360 mesh quartz sand\u2014making pure white silica and masonry lime exceptionally affordable at Chicago building yards.",
    yards: [
      {
        id: "chi-1",
        name: "Elston Materials \u2014 Chicago Masonry & Plaster Supply",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "3.4 mi",
        address: "2320 N Elston Ave, Chicago, IL 60614",
        phone: "(773) 235-3100",
        hours: "Mon\u2013Fri 6:30 AM \u2013 4:00 PM \xB7 Sat 7:00 AM \u2013 11:30 AM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Elston+Materials+2320+N+Elston+Ave+Chicago+IL",
        stockNote: "Stocks Ottawa kiln-dried fine silica sand, Type S hydrated lime, and Federal/Lehigh White Type I Portland."
      },
      {
        id: "chi-2",
        name: "Richards Building Supply \u2014 West Side / Cicero Yard",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "5.7 mi",
        address: "5020 W 73rd St, Bedford Park, IL 60638",
        phone: "(708) 563-1122",
        hours: "Mon\u2013Fri 6:30 AM \u2013 4:30 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Richards+Building+Supply+Chicago+IL",
        stockNote: "Stucco and plastering aggregate specialist; verify retail card counter before pickup."
      },
      {
        id: "chi-3",
        name: "Ozinga / Chicago Brick & Masonry Supply \u2014 South Branch",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "2.9 mi",
        address: "2255 S Lumber St, Chicago, IL 60616",
        phone: "(312) 243-4700",
        hours: "Mon\u2013Fri 6:30 AM \u2013 4:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Masonry+Supply+Lumber+St+Chicago+IL",
        stockNote: "Convenient to West Loop & South Loop; fine washed mason sand and ASTM C150 cements."
      },
      {
        id: "chi-4",
        name: "The Home Depot Pro Desk \u2014 Goose Island / Halsted",
        category: "BIG BOX FALLBACK",
        distanceMiles: "2.1 mi",
        address: "1232 W North Ave, Chicago, IL 60642",
        phone: "(312) 440-9225",
        hours: "Mon\u2013Sat 6:00 AM \u2013 10:00 PM \xB7 Sun 7:00 AM \u2013 8:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Home+Depot+1232+W+North+Ave+Chicago+IL",
        stockNote: "Central city DIY fallback; confirm 50-grit silica/filter sand vs. coarse tube sand."
      },
      {
        id: "chi-5",
        name: "Lowe's Pro Desk \u2014 Bucktown / Ashland Ave",
        category: "BIG BOX FALLBACK",
        distanceMiles: "3.2 mi",
        address: "1360 N Ashland Ave, Chicago, IL 60622",
        phone: "(773) 486-7022",
        hours: "Mon\u2013Sat 6:00 AM \u2013 9:00 PM \xB7 Sun 8:00 AM \u2013 8:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Lowes+1360+N+Ashland+Ave+Chicago+IL",
        stockNote: "Easy covered loading bay; call Pro Desk to verify Type S lime and white Portland bags."
      }
    ]
  },
  {
    slug: "cincinnati-oh",
    city: "Cincinnati",
    state: "OH",
    stateFull: "Ohio",
    centerZip: "45202",
    zipPrefixes: [
      "452",
      "450",
      "451",
      "410"
    ],
    proCorridor: "Camp Washington, Norwood, Sharonville & Northern Kentucky I-75",
    localBagEstimateRange: "$24 \u2013 $34",
    regionalNote: "Ohio is the historic capital of U.S. Type S dolomitic hydrated lime manufacturing, giving Greater Cincinnati remodelers low-cost access to ultra-creamy finishing lime, washed Ohio Valley fine silica, and white Portland.",
    yards: [
      {
        id: "cin-1",
        name: "Division 4 Masonry & Building Supply \u2014 Camp Washington",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "3.3 mi",
        address: "3120 Spring Grove Ave, Cincinnati, OH 45225",
        phone: "(513) 541-3400",
        hours: "Mon\u2013Fri 7:00 AM \u2013 4:30 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Masonry+Supply+Spring+Grove+Ave+Cincinnati+OH",
        stockNote: "Ohio dolomitic Type S finishing lime, White Type I Portland, and washed fine mason sand."
      },
      {
        id: "cin-2",
        name: "Reading Rock Masonry Supply \u2014 Lockland / Sharonville",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "11.2 mi",
        address: "4600 Devitt Dr, Cincinnati, OH 45246",
        phone: "(513) 874-2345",
        hours: "Mon\u2013Fri 7:00 AM \u2013 4:30 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Reading+Rock+4600+Devitt+Dr+Cincinnati+OH",
        stockNote: "Full regional masonry yard with kiln-dried silica sandbags, white Portland, and AR mesh accessories."
      },
      {
        id: "cin-3",
        name: "White Cap Construction Supply \u2014 Oakley / Norwood",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "5.6 mi",
        address: "4850 Section Ave, Norwood, OH 45212",
        phone: "(513) 631-6200",
        hours: "Mon\u2013Fri 6:30 AM \u2013 4:30 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=White+Cap+Norwood+Cincinnati+OH",
        stockNote: "Industrial #45/#50 blast/overlay silica sand and stainless steel trowels."
      },
      {
        id: "cin-4",
        name: "The Home Depot Pro Desk \u2014 Oakley Station",
        category: "BIG BOX FALLBACK",
        distanceMiles: "6.1 mi",
        address: "3400 Highland Ave, Cincinnati, OH 45213",
        phone: "(513) 731-8240",
        hours: "Mon\u2013Sat 6:00 AM \u2013 10:00 PM \xB7 Sun 8:00 AM \u2013 8:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Home+Depot+3400+Highland+Ave+Cincinnati+OH",
        stockNote: "Weekend pickup for Type S lime and silica filter sand; check white Portland stock via Pro Desk."
      },
      {
        id: "cin-5",
        name: "Lowe's Pro Desk \u2014 Ridge Ave / Pleasant Ridge",
        category: "BIG BOX FALLBACK",
        distanceMiles: "6.5 mi",
        address: "6150 Ridge Ave, Cincinnati, OH 45213",
        phone: "(513) 731-7600",
        hours: "Mon\u2013Sat 6:00 AM \u2013 9:00 PM \xB7 Sun 8:00 AM \u2013 8:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Lowes+6150+Ridge+Ave+Cincinnati+OH",
        stockNote: "Easy Sunday loading; verify sand is kiln-dried fine silica rather than coarse paver base."
      }
    ]
  },
  {
    slug: "miami-fl",
    city: "Miami",
    state: "FL",
    stateFull: "Florida",
    centerZip: "33127",
    zipPrefixes: [
      "331",
      "330",
      "332",
      "333"
    ],
    proCorridor: "Allapattah, Medley Aggregate District, Little River & Doral",
    localBagEstimateRange: "$25 \u2013 $37",
    regionalNote: "Because CBS block and Portland-lime stucco are standard across South Florida, Miami building yards carry abundant white Cemex/Titan Type I/II Portland cement, Type S lime, and ultra-fine Florida silica sand.",
    yards: [
      {
        id: "mia-1",
        name: "Banner Supply Co. \u2014 Miami Plaster & Stucco Yard",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "4.9 mi",
        address: "7195 NW 30th St, Miami, FL 33122",
        phone: "(305) 593-2946",
        hours: "Mon\u2013Fri 6:30 AM \u2013 4:30 PM \xB7 Sat 7:00 AM \u2013 12:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Banner+Supply+7195+NW+30th+St+Miami+FL",
        stockNote: "South Florida plaster benchmark: pure White Type I Portland, Type S lime, and fine stucco silica."
      },
      {
        id: "mia-2",
        name: "Allapattah Masonry & Stucco Materials",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "2.1 mi",
        address: "2450 NW 36th St, Miami, FL 33142",
        phone: "(305) 635-4410",
        hours: "Mon\u2013Fri 6:30 AM \u2013 4:30 PM \xB7 Sat 7:00 AM \u2013 1:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Masonry+Stucco+Supply+NW+36th+St+Miami+FL",
        stockNote: "Bilingual EN/ES counter; single-bag retail sales on fine white silica and white cement."
      },
      {
        id: "mia-3",
        name: "White Cap Construction Supply \u2014 Medley / Miami",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "7.4 mi",
        address: "8450 NW 93rd St, Medley, FL 33166",
        phone: "(305) 885-6220",
        hours: "Mon\u2013Fri 6:30 AM \u2013 4:30 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=White+Cap+Medley+Miami+FL",
        stockNote: "40\u201350 grit kiln-dried quartz silica bags & ANSI A118.10 liquid waterproofing membranes."
      },
      {
        id: "mia-4",
        name: "The Home Depot Pro Desk \u2014 Midtown / Calle Ocho Corridor",
        category: "BIG BOX FALLBACK",
        distanceMiles: "3.5 mi",
        address: "2999 SW 32nd Ave, Miami, FL 33133",
        phone: "(305) 444-6317",
        hours: "Mon\u2013Sat 6:00 AM \u2013 10:00 PM \xB7 Sun 7:00 AM \u2013 8:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Home+Depot+2999+SW+32nd+Ave+Miami+FL",
        stockNote: "South Florida Home Depots frequently stock 92.6 lb White Portland in-aisle; verify with Pro Desk."
      },
      {
        id: "mia-5",
        name: "Lowe's Pro Desk \u2014 Hialeah / Miami North",
        category: "BIG BOX FALLBACK",
        distanceMiles: "6.8 mi",
        address: "1650 W 37th St, Hialeah, FL 33012",
        phone: "(305) 557-7710",
        hours: "Mon\u2013Sat 6:00 AM \u2013 10:00 PM \xB7 Sun 8:00 AM \u2013 8:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Lowes+1650+W+37th+St+Hialeah+FL",
        stockNote: "Store bags indoors away from coastal humidity prior to mixing."
      }
    ]
  },
  {
    slug: "denver-co",
    city: "Denver",
    state: "CO",
    stateFull: "Colorado",
    centerZip: "80204",
    zipPrefixes: [
      "802",
      "800",
      "801",
      "803"
    ],
    proCorridor: "South Santa Fe Dr, Globeville, RiNo Industrial & Commerce City",
    localBagEstimateRange: "$27 \u2013 $39",
    regionalNote: "At Denver's low relative humidity (20\u201335% RH), CALTEN HPMC water-retention chemistry prevents premature dry-out during troweling; keep mix water cool and pick up local silica and lime along the Santa Fe / I-25 corridor.",
    yards: [
      {
        id: "den-1",
        name: "Rio Grande Co. \u2014 Denver Masonry & Plaster Supply",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "2.4 mi",
        address: "123 Santa Fe Dr, Denver, CO 80223",
        phone: "(303) 825-2211",
        hours: "Mon\u2013Fri 6:30 AM \u2013 4:30 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Rio+Grande+Co+123+Santa+Fe+Dr+Denver+CO",
        stockNote: "Historic Denver masonry hub stocking White Type I/II Portland, Type S lime, and graded silica sands."
      },
      {
        id: "den-2",
        name: "Colorado Stucco & Plaster Supply \u2014 North Denver",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "4.7 mi",
        address: "5150 Race Ct, Denver, CO 80216",
        phone: "(303) 295-1900",
        hours: "Mon\u2013Fri 6:30 AM \u2013 4:30 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Stucco+Plaster+Supply+Denver+CO+80216",
        stockNote: "Fine #45/#60 plastering silica, Type S finishing lime, and rounded stainless trowels."
      },
      {
        id: "den-3",
        name: "White Cap Construction Supply \u2014 Central Denver",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "3.1 mi",
        address: "2650 W 2nd Ave, Denver, CO 80219",
        phone: "(303) 937-9400",
        hours: "Mon\u2013Fri 6:30 AM \u2013 4:30 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=White+Cap+2650+W+2nd+Ave+Denver+CO",
        stockNote: "Kiln-dried 50-grit industrial quartz sandbags and ANSI A118.10 wet-room membranes."
      },
      {
        id: "den-4",
        name: "The Home Depot Pro Desk \u2014 Santa Fe / Baker",
        category: "BIG BOX FALLBACK",
        distanceMiles: "2.2 mi",
        address: "500 S Santa Fe Dr, Denver, CO 80223",
        phone: "(303) 765-0400",
        hours: "Mon\u2013Sat 6:00 AM \u2013 10:00 PM \xB7 Sun 7:00 AM \u2013 8:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Home+Depot+500+S+Santa+Fe+Dr+Denver+CO",
        stockNote: "Right off I-25; verify pure Portland vs. high-altitude rapid-set concrete patch."
      },
      {
        id: "den-5",
        name: "Lowe's Pro Desk \u2014 Glendale / Colorado Blvd",
        category: "BIG BOX FALLBACK",
        distanceMiles: "5.3 mi",
        address: "2690 S Havana St, Aurora, CO 80014",
        phone: "(303) 752-7740",
        hours: "Mon\u2013Sat 6:00 AM \u2013 9:00 PM \xB7 Sun 8:00 AM \u2013 8:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Lowes+Aurora+Denver+CO",
        stockNote: "Call Pro Desk ahead to hold Type S hydrated lime and fine silica bags."
      }
    ]
  },
  {
    slug: "seattle-wa",
    city: "Seattle",
    state: "WA",
    stateFull: "Washington",
    centerZip: "98108",
    zipPrefixes: [
      "981",
      "980",
      "982",
      "983",
      "984"
    ],
    proCorridor: "SoDo, Georgetown, Ballard Industrial & Bellevue",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "In damp Pacific Northwest winters (55\xB0F / high RH), plan on the 4.5\u20136 hr recoat window in our Open-Time Table and pick up kiln-dried 50-grit silica, Type S lime, and white cement at SoDo or Georgetown masonry yards.",
    yards: [
      {
        id: "sea-1",
        name: "Mutual Materials \u2014 Georgetown / Seattle Masonry Yard",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "1.9 mi",
        address: "6627 E Marginal Way S, Seattle, WA 98108",
        phone: "(206) 763-2004",
        hours: "Mon\u2013Fri 7:00 AM \u2013 4:30 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Mutual+Materials+Seattle+WA+98108",
        stockNote: "PNW masonry leader carrying Type S Hydrated Lime, White Type I/II Portland, and fine washed mason sand."
      },
      {
        id: "sea-2",
        name: "Salmon Bay Sand & Gravel \u2014 Ballard Plastering Yard",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "8.4 mi",
        address: "5228 Shilshole Ave NW, Seattle, WA 98107",
        phone: "(206) 784-1234",
        hours: "Mon\u2013Fri 7:00 AM \u2013 4:30 PM \xB7 Sat 8:00 AM \u2013 2:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Salmon+Bay+Sand+and+Gravel+Seattle+WA",
        stockNote: "DIY-friendly retail counter with graded kiln-dried silica grits, white cement, and finishing lime."
      },
      {
        id: "sea-3",
        name: "White Cap Construction Supply \u2014 SoDo Seattle",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "2.6 mi",
        address: "3840 1st Ave S, Seattle, WA 98134",
        phone: "(206) 624-3425",
        hours: "Mon\u2013Fri 6:30 AM \u2013 4:30 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=White+Cap+3840+1st+Ave+S+Seattle+WA",
        stockNote: "#50 mesh industrial quartz sandbags and ANSI A118.10 wet-room waterproofing supplies."
      },
      {
        id: "sea-4",
        name: "The Home Depot Pro Desk \u2014 SoDo / Utah Ave",
        category: "BIG BOX FALLBACK",
        distanceMiles: "2.8 mi",
        address: "2701 Utah Ave S, Seattle, WA 98134",
        phone: "(206) 467-9200",
        hours: "Mon\u2013Sat 6:00 AM \u2013 10:00 PM \xB7 Sun 7:00 AM \u2013 8:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Home+Depot+2701+Utah+Ave+S+Seattle+WA",
        stockNote: "Large contractor bay; verify kiln-dried silica sand vs. damp outdoor concrete sand."
      },
      {
        id: "sea-5",
        name: "Lowe's Pro Desk \u2014 Rainier Valley / Mount Baker",
        category: "BIG BOX FALLBACK",
        distanceMiles: "2.5 mi",
        address: "2700 Rainier Ave S, Seattle, WA 98144",
        phone: "(206) 760-1830",
        hours: "Mon\u2013Sat 6:00 AM \u2013 9:00 PM \xB7 Sun 8:00 AM \u2013 8:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Lowes+2700+Rainier+Ave+S+Seattle+WA",
        stockNote: "Call Pro Desk to verify Type S lime and white Portland bag inventory."
      }
    ]
  },
  {
    slug: "nashville-tn",
    city: "Nashville",
    state: "TN",
    stateFull: "Tennessee",
    centerZip: "37203",
    zipPrefixes: [
      "372",
      "370",
      "371"
    ],
    proCorridor: "Sidco Dr / Berry Hill, Wedgewood-Houston & Trinity Ln",
    localBagEstimateRange: "$24 \u2013 $35",
    regionalNote: "Nashville's booming boutique hospitality and residential infill market is served by accessible masonry yards along Sidco Drive and Trinity Lane carrying pure white Type I cement, Type S lime, and fine Tennessee river/silica sands.",
    yards: [
      {
        id: "bna-1",
        name: " Alley-Cassetty Brick & Masonry Supply \u2014 Nashville",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "3.1 mi",
        address: "2934 Sidco Dr, Nashville, TN 37204",
        phone: "(615) 244-7070",
        hours: "Mon\u2013Fri 6:30 AM \u2013 4:30 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Alley+Cassetty+Sidco+Dr+Nashville+TN",
        stockNote: "Stocks White Type I Portland cement, Type S hydrated lime, and washed fine masonry sand."
      },
      {
        id: "bna-2",
        name: "Tucker Masonry & Stucco Supply \u2014 North Nashville",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "4.4 mi",
        address: "1115 W Trinity Ln, Nashville, TN 37218",
        phone: "(615) 226-5600",
        hours: "Mon\u2013Fri 6:30 AM \u2013 4:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Masonry+Stucco+Supply+Trinity+Ln+Nashville+TN",
        stockNote: "Fine stucco sand, 50-grit kiln-dried silica, and ASTM C207 lime in 50 lb bags."
      },
      {
        id: "bna-3",
        name: "White Cap Construction Supply \u2014 South Nashville",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "4.8 mi",
        address: "415 Harding Industrial Dr, Nashville, TN 37211",
        phone: "(615) 833-7550",
        hours: "Mon\u2013Fri 6:30 AM \u2013 4:30 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=White+Cap+Nashville+TN",
        stockNote: "Kiln-dried industrial silica sand and stainless plastering tools."
      },
      {
        id: "bna-4",
        name: "The Home Depot Pro Desk \u2014 Berry Hill / Powell Ave",
        category: "BIG BOX FALLBACK",
        distanceMiles: "3.6 mi",
        address: "2535 Powell Ave, Nashville, TN 37204",
        phone: "(615) 269-7800",
        hours: "Mon\u2013Sat 6:00 AM \u2013 10:00 PM \xB7 Sun 8:00 AM \u2013 8:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Home+Depot+2535+Powell+Ave+Nashville+TN",
        stockNote: "High-volume contractor location right next to Berry Hill supply houses."
      },
      {
        id: "bna-5",
        name: "Lowe's Pro Desk \u2014 West Nashville / Charlotte Pike",
        category: "BIG BOX FALLBACK",
        distanceMiles: "5.9 mi",
        address: "7034 Charlotte Pike, Nashville, TN 37209",
        phone: "(615) 353-1193",
        hours: "Mon\u2013Sat 6:00 AM \u2013 9:00 PM \xB7 Sun 8:00 AM \u2013 8:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Lowes+7034+Charlotte+Pike+Nashville+TN",
        stockNote: "Weekend fallback; verify pure white Portland vs. pre-mixed Type N mortar."
      }
    ]
  },
  {
    slug: "boston-ma",
    city: "Boston",
    state: "MA",
    stateFull: "Massachusetts",
    centerZip: "02118",
    zipPrefixes: [
      "021",
      "022",
      "024"
    ],
    proCorridor: "Newmarket / South Bay, Somerville, Everett & Waltham",
    localBagEstimateRange: "$29 \u2013 $43",
    regionalNote: "In tight Back Bay, South End, and Cambridge triple-decker bath remodels, applying 2.0 mm CALTEN directly over sound existing tile eliminates noisy stair-carry demolition dumpsters; grab dry lime, silica, and white Portland in Somerville or Newmarket.",
    yards: [
      {
        id: "bos-1",
        name: "Spaulding Brick & Masonry Supply \u2014 Somerville / Boston",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "3.7 mi",
        address: "250 Middlesex Ave, Somerville, MA 02145",
        phone: "(617) 666-3200",
        hours: "Mon\u2013Fri 6:30 AM \u2013 4:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Spaulding+Brick+Somerville+MA",
        stockNote: "Historic masonry supplier stocking Lehigh White Type I cement, Type S lime, and fine plaster sand."
      },
      {
        id: "bos-2",
        name: "Waldo Bros. Masonry & Restoration Supply \u2014 Greater Boston",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "5.2 mi",
        address: "969 Main St, Woburn, MA 01801",
        phone: "(781) 935-7394",
        hours: "Mon\u2013Fri 6:30 AM \u2013 4:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Masonry+Supply+Woburn+Boston+MA",
        stockNote: "Restoration-grade fine silica aggregates, finishing lime, and white Portland in single sacks."
      },
      {
        id: "bos-3",
        name: "White Cap Construction Supply \u2014 Dorchester / South Bay",
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "2.1 mi",
        address: "160 Southampton St, Boston, MA 02118",
        phone: "(617) 442-5100",
        hours: "Mon\u2013Fri 6:00 AM \u2013 4:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=White+Cap+160+Southampton+St+Boston+MA",
        stockNote: "Minutes from South End; stocks #45/#50 kiln-dried silica sandbags and troweling tools."
      },
      {
        id: "bos-4",
        name: "The Home Depot Pro Desk \u2014 South Bay Center",
        category: "BIG BOX FALLBACK",
        distanceMiles: "1.6 mi",
        address: "5 Allstate Rd, Dorchester, MA 02125",
        phone: "(617) 442-6005",
        hours: "Mon\u2013Sat 6:00 AM \u2013 10:00 PM \xB7 Sun 7:00 AM \u2013 8:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Home+Depot+5+Allstate+Rd+Dorchester+MA",
        stockNote: "Central Boston weekend pickup; call Pro Desk to confirm Type S lime and white Portland bags."
      },
      {
        id: "bos-5",
        name: "Lowe's Pro Desk \u2014 Dedham / Route 1 South",
        category: "BIG BOX FALLBACK",
        distanceMiles: "7.9 mi",
        address: "350 Providence Hwy, Dedham, MA 02026",
        phone: "(781) 320-3540",
        hours: "Mon\u2013Sat 6:00 AM \u2013 9:00 PM \xB7 Sun 8:00 AM \u2013 8:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Lowes+350+Providence+Hwy+Dedham+MA",
        stockNote: "Easy suburban tailgate loading; verify 40\u201350 grit silica sand mesh."
      }
    ]
  },
  {
    slug: "phoenix-az",
    city: "Phoenix",
    state: "AZ",
    stateFull: "Arizona",
    centerZip: "85004",
    zipPrefixes: [
      "850"
    ],
    proCorridor: "Phoenix Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Phoenix, Arizona save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Phoenix masonry yards."
  },
  {
    slug: "philadelphia-pa",
    city: "Philadelphia",
    state: "PA",
    stateFull: "Pennsylvania",
    centerZip: "19102",
    zipPrefixes: [
      "191"
    ],
    proCorridor: "Philadelphia Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Philadelphia, Pennsylvania save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Philadelphia masonry yards."
  },
  {
    slug: "san-antonio-tx",
    city: "San Antonio",
    state: "TX",
    stateFull: "Texas",
    centerZip: "78205",
    zipPrefixes: [
      "782"
    ],
    proCorridor: "San Antonio Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in San Antonio, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local San Antonio masonry yards."
  },
  {
    slug: "san-diego-ca",
    city: "San Diego",
    state: "CA",
    stateFull: "California",
    centerZip: "92101",
    zipPrefixes: [
      "921"
    ],
    proCorridor: "San Diego Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in San Diego, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local San Diego masonry yards."
  },
  {
    slug: "dallas-tx",
    city: "Dallas",
    state: "TX",
    stateFull: "Texas",
    centerZip: "75201",
    zipPrefixes: [
      "752"
    ],
    proCorridor: "Dallas Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Dallas, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Dallas masonry yards."
  },
  {
    slug: "san-jose-ca",
    city: "San Jose",
    state: "CA",
    stateFull: "California",
    centerZip: "95113",
    zipPrefixes: [
      "951"
    ],
    proCorridor: "San Jose Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in San Jose, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local San Jose masonry yards."
  },
  {
    slug: "jacksonville-fl",
    city: "Jacksonville",
    state: "FL",
    stateFull: "Florida",
    centerZip: "32202",
    zipPrefixes: [
      "322"
    ],
    proCorridor: "Jacksonville Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Jacksonville, Florida save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Jacksonville masonry yards."
  },
  {
    slug: "fort-worth-tx",
    city: "Fort Worth",
    state: "TX",
    stateFull: "Texas",
    centerZip: "76102",
    zipPrefixes: [
      "761"
    ],
    proCorridor: "Fort Worth Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Fort Worth, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Fort Worth masonry yards."
  },
  {
    slug: "columbus-oh",
    city: "Columbus",
    state: "OH",
    stateFull: "Ohio",
    centerZip: "43215",
    zipPrefixes: [
      "432"
    ],
    proCorridor: "Columbus Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Columbus, Ohio save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Columbus masonry yards."
  },
  {
    slug: "charlotte-nc",
    city: "Charlotte",
    state: "NC",
    stateFull: "North Carolina",
    centerZip: "28202",
    zipPrefixes: [
      "282"
    ],
    proCorridor: "Charlotte Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Charlotte, North Carolina save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Charlotte masonry yards."
  },
  {
    slug: "san-francisco-ca",
    city: "San Francisco",
    state: "CA",
    stateFull: "California",
    centerZip: "94103",
    zipPrefixes: [
      "941"
    ],
    proCorridor: "San Francisco Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in San Francisco, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local San Francisco masonry yards."
  },
  {
    slug: "indianapolis-in",
    city: "Indianapolis",
    state: "IN",
    stateFull: "Indiana",
    centerZip: "46204",
    zipPrefixes: [
      "462"
    ],
    proCorridor: "Indianapolis Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Indianapolis, Indiana save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Indianapolis masonry yards."
  },
  {
    slug: "washington-dc",
    city: "Washington",
    state: "DC",
    stateFull: "District of Columbia",
    centerZip: "20001",
    zipPrefixes: [
      "200"
    ],
    proCorridor: "Washington Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Washington, District of Columbia save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Washington masonry yards."
  },
  {
    slug: "el-paso-tx",
    city: "El Paso",
    state: "TX",
    stateFull: "Texas",
    centerZip: "79901",
    zipPrefixes: [
      "799"
    ],
    proCorridor: "El Paso Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in El Paso, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local El Paso masonry yards."
  },
  {
    slug: "detroit-mi",
    city: "Detroit",
    state: "MI",
    stateFull: "Michigan",
    centerZip: "48226",
    zipPrefixes: [
      "482"
    ],
    proCorridor: "Detroit Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Detroit, Michigan save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Detroit masonry yards."
  },
  {
    slug: "oklahoma-city-ok",
    city: "Oklahoma City",
    state: "OK",
    stateFull: "Oklahoma",
    centerZip: "73102",
    zipPrefixes: [
      "731"
    ],
    proCorridor: "Oklahoma City Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Oklahoma City, Oklahoma save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Oklahoma City masonry yards."
  },
  {
    slug: "portland-or",
    city: "Portland",
    state: "OR",
    stateFull: "Oregon",
    centerZip: "97209",
    zipPrefixes: [
      "972"
    ],
    proCorridor: "Portland Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Portland, Oregon save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Portland masonry yards."
  },
  {
    slug: "las-vegas-nv",
    city: "Las Vegas",
    state: "NV",
    stateFull: "Nevada",
    centerZip: "89101",
    zipPrefixes: [
      "891"
    ],
    proCorridor: "Las Vegas Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Las Vegas, Nevada save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Las Vegas masonry yards."
  },
  {
    slug: "memphis-tn",
    city: "Memphis",
    state: "TN",
    stateFull: "Tennessee",
    centerZip: "38103",
    zipPrefixes: [
      "381"
    ],
    proCorridor: "Memphis Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Memphis, Tennessee save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Memphis masonry yards."
  },
  {
    slug: "louisville-ky",
    city: "Louisville",
    state: "KY",
    stateFull: "Kentucky",
    centerZip: "40202",
    zipPrefixes: [
      "402"
    ],
    proCorridor: "Louisville Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Louisville, Kentucky save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Louisville masonry yards."
  },
  {
    slug: "baltimore-md",
    city: "Baltimore",
    state: "MD",
    stateFull: "Maryland",
    centerZip: "21201",
    zipPrefixes: [
      "212"
    ],
    proCorridor: "Baltimore Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Baltimore, Maryland save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Baltimore masonry yards."
  },
  {
    slug: "milwaukee-wi",
    city: "Milwaukee",
    state: "WI",
    stateFull: "Wisconsin",
    centerZip: "53202",
    zipPrefixes: [
      "532"
    ],
    proCorridor: "Milwaukee Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Milwaukee, Wisconsin save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Milwaukee masonry yards."
  },
  {
    slug: "albuquerque-nm",
    city: "Albuquerque",
    state: "NM",
    stateFull: "New Mexico",
    centerZip: "87102",
    zipPrefixes: [
      "871"
    ],
    proCorridor: "Albuquerque Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Albuquerque, New Mexico save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Albuquerque masonry yards."
  },
  {
    slug: "tucson-az",
    city: "Tucson",
    state: "AZ",
    stateFull: "Arizona",
    centerZip: "85701",
    zipPrefixes: [
      "857"
    ],
    proCorridor: "Tucson Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Tucson, Arizona save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Tucson masonry yards."
  },
  {
    slug: "fresno-ca",
    city: "Fresno",
    state: "CA",
    stateFull: "California",
    centerZip: "93721",
    zipPrefixes: [
      "937"
    ],
    proCorridor: "Fresno Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Fresno, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Fresno masonry yards."
  },
  {
    slug: "mesa-az",
    city: "Mesa",
    state: "AZ",
    stateFull: "Arizona",
    centerZip: "85201",
    zipPrefixes: [
      "852"
    ],
    proCorridor: "Mesa Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Mesa, Arizona save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Mesa masonry yards."
  },
  {
    slug: "sacramento-ca",
    city: "Sacramento",
    state: "CA",
    stateFull: "California",
    centerZip: "95814",
    zipPrefixes: [
      "958"
    ],
    proCorridor: "Sacramento Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Sacramento, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Sacramento masonry yards."
  },
  {
    slug: "atlanta-ga",
    city: "Atlanta",
    state: "GA",
    stateFull: "Georgia",
    centerZip: "30303",
    zipPrefixes: [
      "303"
    ],
    proCorridor: "Atlanta Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Atlanta, Georgia save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Atlanta masonry yards."
  },
  {
    slug: "kansas-city-mo",
    city: "Kansas City",
    state: "MO",
    stateFull: "Missouri",
    centerZip: "64106",
    zipPrefixes: [
      "641"
    ],
    proCorridor: "Kansas City Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Kansas City, Missouri save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Kansas City masonry yards."
  },
  {
    slug: "colorado-springs-co",
    city: "Colorado Springs",
    state: "CO",
    stateFull: "Colorado",
    centerZip: "80903",
    zipPrefixes: [
      "809"
    ],
    proCorridor: "Colorado Springs Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Colorado Springs, Colorado save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Colorado Springs masonry yards."
  },
  {
    slug: "omaha-ne",
    city: "Omaha",
    state: "NE",
    stateFull: "Nebraska",
    centerZip: "68102",
    zipPrefixes: [
      "681"
    ],
    proCorridor: "Omaha Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Omaha, Nebraska save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Omaha masonry yards."
  },
  {
    slug: "raleigh-nc",
    city: "Raleigh",
    state: "NC",
    stateFull: "North Carolina",
    centerZip: "27601",
    zipPrefixes: [
      "276"
    ],
    proCorridor: "Raleigh Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Raleigh, North Carolina save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Raleigh masonry yards."
  },
  {
    slug: "long-beach-ca",
    city: "Long Beach",
    state: "CA",
    stateFull: "California",
    centerZip: "90802",
    zipPrefixes: [
      "908"
    ],
    proCorridor: "Long Beach Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Long Beach, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Long Beach masonry yards."
  },
  {
    slug: "virginia-beach-va",
    city: "Virginia Beach",
    state: "VA",
    stateFull: "Virginia",
    centerZip: "23451",
    zipPrefixes: [
      "234"
    ],
    proCorridor: "Virginia Beach Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Virginia Beach, Virginia save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Virginia Beach masonry yards."
  },
  {
    slug: "oakland-ca",
    city: "Oakland",
    state: "CA",
    stateFull: "California",
    centerZip: "94607",
    zipPrefixes: [
      "946"
    ],
    proCorridor: "Oakland Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Oakland, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Oakland masonry yards."
  },
  {
    slug: "minneapolis-mn",
    city: "Minneapolis",
    state: "MN",
    stateFull: "Minnesota",
    centerZip: "55401",
    zipPrefixes: [
      "554"
    ],
    proCorridor: "Minneapolis Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Minneapolis, Minnesota save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Minneapolis masonry yards."
  },
  {
    slug: "tulsa-ok",
    city: "Tulsa",
    state: "OK",
    stateFull: "Oklahoma",
    centerZip: "74103",
    zipPrefixes: [
      "741"
    ],
    proCorridor: "Tulsa Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Tulsa, Oklahoma save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Tulsa masonry yards."
  },
  {
    slug: "tampa-fl",
    city: "Tampa",
    state: "FL",
    stateFull: "Florida",
    centerZip: "33602",
    zipPrefixes: [
      "336"
    ],
    proCorridor: "Tampa Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Tampa, Florida save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Tampa masonry yards."
  },
  {
    slug: "arlington-tx",
    city: "Arlington",
    state: "TX",
    stateFull: "Texas",
    centerZip: "76010",
    zipPrefixes: [
      "760"
    ],
    proCorridor: "Arlington Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Arlington, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Arlington masonry yards."
  },
  {
    slug: "new-orleans-la",
    city: "New Orleans",
    state: "LA",
    stateFull: "Louisiana",
    centerZip: "70112",
    zipPrefixes: [
      "701"
    ],
    proCorridor: "New Orleans Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in New Orleans, Louisiana save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local New Orleans masonry yards."
  },
  {
    slug: "wichita-ks",
    city: "Wichita",
    state: "KS",
    stateFull: "Kansas",
    centerZip: "67202",
    zipPrefixes: [
      "672"
    ],
    proCorridor: "Wichita Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Wichita, Kansas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Wichita masonry yards."
  },
  {
    slug: "cleveland-oh",
    city: "Cleveland",
    state: "OH",
    stateFull: "Ohio",
    centerZip: "44114",
    zipPrefixes: [
      "441"
    ],
    proCorridor: "Cleveland Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Cleveland, Ohio save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Cleveland masonry yards."
  },
  {
    slug: "bakersfield-ca",
    city: "Bakersfield",
    state: "CA",
    stateFull: "California",
    centerZip: "93301",
    zipPrefixes: [
      "933"
    ],
    proCorridor: "Bakersfield Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Bakersfield, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Bakersfield masonry yards."
  },
  {
    slug: "aurora-co",
    city: "Aurora",
    state: "CO",
    stateFull: "Colorado",
    centerZip: "80012",
    zipPrefixes: [
      "800"
    ],
    proCorridor: "Aurora Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Aurora, Colorado save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Aurora masonry yards."
  },
  {
    slug: "anaheim-ca",
    city: "Anaheim",
    state: "CA",
    stateFull: "California",
    centerZip: "92805",
    zipPrefixes: [
      "928"
    ],
    proCorridor: "Anaheim Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Anaheim, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Anaheim masonry yards."
  },
  {
    slug: "honolulu-hi",
    city: "Honolulu",
    state: "HI",
    stateFull: "Hawaii",
    centerZip: "96813",
    zipPrefixes: [
      "968"
    ],
    proCorridor: "Honolulu Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Honolulu, Hawaii save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Honolulu masonry yards."
  },
  {
    slug: "santa-ana-ca",
    city: "Santa Ana",
    state: "CA",
    stateFull: "California",
    centerZip: "92701",
    zipPrefixes: [
      "927"
    ],
    proCorridor: "Santa Ana Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Santa Ana, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Santa Ana masonry yards."
  },
  {
    slug: "riverside-ca",
    city: "Riverside",
    state: "CA",
    stateFull: "California",
    centerZip: "92501",
    zipPrefixes: [
      "925"
    ],
    proCorridor: "Riverside Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Riverside, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Riverside masonry yards."
  },
  {
    slug: "corpus-christi-tx",
    city: "Corpus Christi",
    state: "TX",
    stateFull: "Texas",
    centerZip: "78401",
    zipPrefixes: [
      "784"
    ],
    proCorridor: "Corpus Christi Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Corpus Christi, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Corpus Christi masonry yards."
  },
  {
    slug: "lexington-ky",
    city: "Lexington",
    state: "KY",
    stateFull: "Kentucky",
    centerZip: "40507",
    zipPrefixes: [
      "405"
    ],
    proCorridor: "Lexington Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Lexington, Kentucky save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Lexington masonry yards."
  },
  {
    slug: "henderson-nv",
    city: "Henderson",
    state: "NV",
    stateFull: "Nevada",
    centerZip: "89015",
    zipPrefixes: [
      "890"
    ],
    proCorridor: "Henderson Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Henderson, Nevada save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Henderson masonry yards."
  },
  {
    slug: "stockton-ca",
    city: "Stockton",
    state: "CA",
    stateFull: "California",
    centerZip: "95202",
    zipPrefixes: [
      "952"
    ],
    proCorridor: "Stockton Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Stockton, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Stockton masonry yards."
  },
  {
    slug: "saint-paul-mn",
    city: "Saint Paul",
    state: "MN",
    stateFull: "Minnesota",
    centerZip: "55101",
    zipPrefixes: [
      "551"
    ],
    proCorridor: "Saint Paul Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Saint Paul, Minnesota save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Saint Paul masonry yards."
  },
  {
    slug: "st-louis-mo",
    city: "St. Louis",
    state: "MO",
    stateFull: "Missouri",
    centerZip: "63101",
    zipPrefixes: [
      "631"
    ],
    proCorridor: "St. Louis Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in St. Louis, Missouri save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local St. Louis masonry yards."
  },
  {
    slug: "pittsburgh-pa",
    city: "Pittsburgh",
    state: "PA",
    stateFull: "Pennsylvania",
    centerZip: "15222",
    zipPrefixes: [
      "152"
    ],
    proCorridor: "Pittsburgh Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Pittsburgh, Pennsylvania save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Pittsburgh masonry yards."
  },
  {
    slug: "greensboro-nc",
    city: "Greensboro",
    state: "NC",
    stateFull: "North Carolina",
    centerZip: "27401",
    zipPrefixes: [
      "274"
    ],
    proCorridor: "Greensboro Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Greensboro, North Carolina save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Greensboro masonry yards."
  },
  {
    slug: "lincoln-ne",
    city: "Lincoln",
    state: "NE",
    stateFull: "Nebraska",
    centerZip: "68508",
    zipPrefixes: [
      "685"
    ],
    proCorridor: "Lincoln Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Lincoln, Nebraska save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Lincoln masonry yards."
  },
  {
    slug: "anchorage-ak",
    city: "Anchorage",
    state: "AK",
    stateFull: "Alaska",
    centerZip: "99501",
    zipPrefixes: [
      "995"
    ],
    proCorridor: "Anchorage Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Anchorage, Alaska save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Anchorage masonry yards."
  },
  {
    slug: "plano-tx",
    city: "Plano",
    state: "TX",
    stateFull: "Texas",
    centerZip: "75074",
    zipPrefixes: [
      "750"
    ],
    proCorridor: "Plano Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Plano, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Plano masonry yards."
  },
  {
    slug: "orlando-fl",
    city: "Orlando",
    state: "FL",
    stateFull: "Florida",
    centerZip: "32801",
    zipPrefixes: [
      "328"
    ],
    proCorridor: "Orlando Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Orlando, Florida save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Orlando masonry yards."
  },
  {
    slug: "irvine-ca",
    city: "Irvine",
    state: "CA",
    stateFull: "California",
    centerZip: "92614",
    zipPrefixes: [
      "926"
    ],
    proCorridor: "Irvine Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Irvine, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Irvine masonry yards."
  },
  {
    slug: "newark-nj",
    city: "Newark",
    state: "NJ",
    stateFull: "New Jersey",
    centerZip: "07102",
    zipPrefixes: [
      "071"
    ],
    proCorridor: "Newark Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Newark, New Jersey save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Newark masonry yards."
  },
  {
    slug: "durham-nc",
    city: "Durham",
    state: "NC",
    stateFull: "North Carolina",
    centerZip: "27701",
    zipPrefixes: [
      "277"
    ],
    proCorridor: "Durham Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Durham, North Carolina save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Durham masonry yards."
  },
  {
    slug: "chula-vista-ca",
    city: "Chula Vista",
    state: "CA",
    stateFull: "California",
    centerZip: "91910",
    zipPrefixes: [
      "919"
    ],
    proCorridor: "Chula Vista Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Chula Vista, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Chula Vista masonry yards."
  },
  {
    slug: "toledo-oh",
    city: "Toledo",
    state: "OH",
    stateFull: "Ohio",
    centerZip: "43604",
    zipPrefixes: [
      "436"
    ],
    proCorridor: "Toledo Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Toledo, Ohio save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Toledo masonry yards."
  },
  {
    slug: "fort-wayne-in",
    city: "Fort Wayne",
    state: "IN",
    stateFull: "Indiana",
    centerZip: "46802",
    zipPrefixes: [
      "468"
    ],
    proCorridor: "Fort Wayne Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Fort Wayne, Indiana save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Fort Wayne masonry yards."
  },
  {
    slug: "st-petersburg-fl",
    city: "St. Petersburg",
    state: "FL",
    stateFull: "Florida",
    centerZip: "33701",
    zipPrefixes: [
      "337"
    ],
    proCorridor: "St. Petersburg Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in St. Petersburg, Florida save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local St. Petersburg masonry yards."
  },
  {
    slug: "laredo-tx",
    city: "Laredo",
    state: "TX",
    stateFull: "Texas",
    centerZip: "78040",
    zipPrefixes: [
      "780"
    ],
    proCorridor: "Laredo Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Laredo, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Laredo masonry yards."
  },
  {
    slug: "jersey-city-nj",
    city: "Jersey City",
    state: "NJ",
    stateFull: "New Jersey",
    centerZip: "07302",
    zipPrefixes: [
      "073"
    ],
    proCorridor: "Jersey City Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Jersey City, New Jersey save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Jersey City masonry yards."
  },
  {
    slug: "chandler-az",
    city: "Chandler",
    state: "AZ",
    stateFull: "Arizona",
    centerZip: "85225",
    zipPrefixes: [
      "852"
    ],
    proCorridor: "Chandler Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Chandler, Arizona save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Chandler masonry yards."
  },
  {
    slug: "madison-wi",
    city: "Madison",
    state: "WI",
    stateFull: "Wisconsin",
    centerZip: "53703",
    zipPrefixes: [
      "537"
    ],
    proCorridor: "Madison Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Madison, Wisconsin save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Madison masonry yards."
  },
  {
    slug: "lubbock-tx",
    city: "Lubbock",
    state: "TX",
    stateFull: "Texas",
    centerZip: "79401",
    zipPrefixes: [
      "794"
    ],
    proCorridor: "Lubbock Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Lubbock, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Lubbock masonry yards."
  },
  {
    slug: "scottsdale-az",
    city: "Scottsdale",
    state: "AZ",
    stateFull: "Arizona",
    centerZip: "85251",
    zipPrefixes: [
      "852"
    ],
    proCorridor: "Scottsdale Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Scottsdale, Arizona save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Scottsdale masonry yards."
  },
  {
    slug: "reno-nv",
    city: "Reno",
    state: "NV",
    stateFull: "Nevada",
    centerZip: "89501",
    zipPrefixes: [
      "895"
    ],
    proCorridor: "Reno Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Reno, Nevada save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Reno masonry yards."
  },
  {
    slug: "buffalo-ny",
    city: "Buffalo",
    state: "NY",
    stateFull: "New York",
    centerZip: "14202",
    zipPrefixes: [
      "142"
    ],
    proCorridor: "Buffalo Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Buffalo, New York save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Buffalo masonry yards."
  },
  {
    slug: "gilbert-az",
    city: "Gilbert",
    state: "AZ",
    stateFull: "Arizona",
    centerZip: "85234",
    zipPrefixes: [
      "852"
    ],
    proCorridor: "Gilbert Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Gilbert, Arizona save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Gilbert masonry yards."
  },
  {
    slug: "glendale-az",
    city: "Glendale",
    state: "AZ",
    stateFull: "Arizona",
    centerZip: "85301",
    zipPrefixes: [
      "853"
    ],
    proCorridor: "Glendale Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Glendale, Arizona save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Glendale masonry yards."
  },
  {
    slug: "north-las-vegas-nv",
    city: "North Las Vegas",
    state: "NV",
    stateFull: "Nevada",
    centerZip: "89030",
    zipPrefixes: [
      "890"
    ],
    proCorridor: "North Las Vegas Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in North Las Vegas, Nevada save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local North Las Vegas masonry yards."
  },
  {
    slug: "winston-salem-nc",
    city: "Winston-Salem",
    state: "NC",
    stateFull: "North Carolina",
    centerZip: "27101",
    zipPrefixes: [
      "271"
    ],
    proCorridor: "Winston-Salem Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Winston-Salem, North Carolina save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Winston-Salem masonry yards."
  },
  {
    slug: "chesapeake-va",
    city: "Chesapeake",
    state: "VA",
    stateFull: "Virginia",
    centerZip: "23320",
    zipPrefixes: [
      "233"
    ],
    proCorridor: "Chesapeake Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Chesapeake, Virginia save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Chesapeake masonry yards."
  },
  {
    slug: "norfolk-va",
    city: "Norfolk",
    state: "VA",
    stateFull: "Virginia",
    centerZip: "23510",
    zipPrefixes: [
      "235"
    ],
    proCorridor: "Norfolk Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Norfolk, Virginia save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Norfolk masonry yards."
  },
  {
    slug: "fremont-ca",
    city: "Fremont",
    state: "CA",
    stateFull: "California",
    centerZip: "94538",
    zipPrefixes: [
      "945"
    ],
    proCorridor: "Fremont Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Fremont, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Fremont masonry yards."
  },
  {
    slug: "garland-tx",
    city: "Garland",
    state: "TX",
    stateFull: "Texas",
    centerZip: "75040",
    zipPrefixes: [
      "750"
    ],
    proCorridor: "Garland Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Garland, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Garland masonry yards."
  },
  {
    slug: "irving-tx",
    city: "Irving",
    state: "TX",
    stateFull: "Texas",
    centerZip: "75060",
    zipPrefixes: [
      "750"
    ],
    proCorridor: "Irving Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Irving, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Irving masonry yards."
  },
  {
    slug: "hialeah-fl",
    city: "Hialeah",
    state: "FL",
    stateFull: "Florida",
    centerZip: "33012",
    zipPrefixes: [
      "330"
    ],
    proCorridor: "Hialeah Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Hialeah, Florida save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Hialeah masonry yards."
  },
  {
    slug: "richmond-va",
    city: "Richmond",
    state: "VA",
    stateFull: "Virginia",
    centerZip: "23219",
    zipPrefixes: [
      "232"
    ],
    proCorridor: "Richmond Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Richmond, Virginia save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Richmond masonry yards."
  },
  {
    slug: "boise-id",
    city: "Boise",
    state: "ID",
    stateFull: "Idaho",
    centerZip: "83702",
    zipPrefixes: [
      "837"
    ],
    proCorridor: "Boise Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Boise, Idaho save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Boise masonry yards."
  },
  {
    slug: "spokane-wa",
    city: "Spokane",
    state: "WA",
    stateFull: "Washington",
    centerZip: "99201",
    zipPrefixes: [
      "992"
    ],
    proCorridor: "Spokane Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Spokane, Washington save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Spokane masonry yards."
  },
  {
    slug: "baton-rouge-la",
    city: "Baton Rouge",
    state: "LA",
    stateFull: "Louisiana",
    centerZip: "70802",
    zipPrefixes: [
      "708"
    ],
    proCorridor: "Baton Rouge Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Baton Rouge, Louisiana save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Baton Rouge masonry yards."
  },
  {
    slug: "tacoma-wa",
    city: "Tacoma",
    state: "WA",
    stateFull: "Washington",
    centerZip: "98402",
    zipPrefixes: [
      "984"
    ],
    proCorridor: "Tacoma Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Tacoma, Washington save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Tacoma masonry yards."
  },
  {
    slug: "san-bernardino-ca",
    city: "San Bernardino",
    state: "CA",
    stateFull: "California",
    centerZip: "92401",
    zipPrefixes: [
      "924"
    ],
    proCorridor: "San Bernardino Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in San Bernardino, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local San Bernardino masonry yards."
  },
  {
    slug: "modesto-ca",
    city: "Modesto",
    state: "CA",
    stateFull: "California",
    centerZip: "95354",
    zipPrefixes: [
      "953"
    ],
    proCorridor: "Modesto Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Modesto, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Modesto masonry yards."
  },
  {
    slug: "fontana-ca",
    city: "Fontana",
    state: "CA",
    stateFull: "California",
    centerZip: "92335",
    zipPrefixes: [
      "923"
    ],
    proCorridor: "Fontana Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Fontana, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Fontana masonry yards."
  },
  {
    slug: "des-moines-ia",
    city: "Des Moines",
    state: "IA",
    stateFull: "Iowa",
    centerZip: "50309",
    zipPrefixes: [
      "503"
    ],
    proCorridor: "Des Moines Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Des Moines, Iowa save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Des Moines masonry yards."
  },
  {
    slug: "moreno-valley-ca",
    city: "Moreno Valley",
    state: "CA",
    stateFull: "California",
    centerZip: "92553",
    zipPrefixes: [
      "925"
    ],
    proCorridor: "Moreno Valley Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Moreno Valley, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Moreno Valley masonry yards."
  },
  {
    slug: "santa-clarita-ca",
    city: "Santa Clarita",
    state: "CA",
    stateFull: "California",
    centerZip: "91355",
    zipPrefixes: [
      "913"
    ],
    proCorridor: "Santa Clarita Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Santa Clarita, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Santa Clarita masonry yards."
  },
  {
    slug: "fayetteville-nc",
    city: "Fayetteville",
    state: "NC",
    stateFull: "North Carolina",
    centerZip: "28301",
    zipPrefixes: [
      "283"
    ],
    proCorridor: "Fayetteville Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Fayetteville, North Carolina save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Fayetteville masonry yards."
  },
  {
    slug: "birmingham-al",
    city: "Birmingham",
    state: "AL",
    stateFull: "Alabama",
    centerZip: "35203",
    zipPrefixes: [
      "352"
    ],
    proCorridor: "Birmingham Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Birmingham, Alabama save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Birmingham masonry yards."
  },
  {
    slug: "oxnard-ca",
    city: "Oxnard",
    state: "CA",
    stateFull: "California",
    centerZip: "93030",
    zipPrefixes: [
      "930"
    ],
    proCorridor: "Oxnard Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Oxnard, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Oxnard masonry yards."
  },
  {
    slug: "rochester-ny",
    city: "Rochester",
    state: "NY",
    stateFull: "New York",
    centerZip: "14604",
    zipPrefixes: [
      "146"
    ],
    proCorridor: "Rochester Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Rochester, New York save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Rochester masonry yards."
  },
  {
    slug: "port-st-lucie-fl",
    city: "Port St. Lucie",
    state: "FL",
    stateFull: "Florida",
    centerZip: "34952",
    zipPrefixes: [
      "349"
    ],
    proCorridor: "Port St. Lucie Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Port St. Lucie, Florida save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Port St. Lucie masonry yards."
  },
  {
    slug: "grand-rapids-mi",
    city: "Grand Rapids",
    state: "MI",
    stateFull: "Michigan",
    centerZip: "49503",
    zipPrefixes: [
      "495"
    ],
    proCorridor: "Grand Rapids Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Grand Rapids, Michigan save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Grand Rapids masonry yards."
  },
  {
    slug: "huntsville-al",
    city: "Huntsville",
    state: "AL",
    stateFull: "Alabama",
    centerZip: "35801",
    zipPrefixes: [
      "358"
    ],
    proCorridor: "Huntsville Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Huntsville, Alabama save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Huntsville masonry yards."
  },
  {
    slug: "salt-lake-city-ut",
    city: "Salt Lake City",
    state: "UT",
    stateFull: "Utah",
    centerZip: "84101",
    zipPrefixes: [
      "841"
    ],
    proCorridor: "Salt Lake City Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Salt Lake City, Utah save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Salt Lake City masonry yards."
  },
  {
    slug: "frisco-tx",
    city: "Frisco",
    state: "TX",
    stateFull: "Texas",
    centerZip: "75034",
    zipPrefixes: [
      "750"
    ],
    proCorridor: "Frisco Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Frisco, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Frisco masonry yards."
  },
  {
    slug: "yonkers-ny",
    city: "Yonkers",
    state: "NY",
    stateFull: "New York",
    centerZip: "10701",
    zipPrefixes: [
      "107"
    ],
    proCorridor: "Yonkers Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Yonkers, New York save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Yonkers masonry yards."
  },
  {
    slug: "amarillo-tx",
    city: "Amarillo",
    state: "TX",
    stateFull: "Texas",
    centerZip: "79101",
    zipPrefixes: [
      "791"
    ],
    proCorridor: "Amarillo Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Amarillo, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Amarillo masonry yards."
  },
  {
    slug: "glendale-ca",
    city: "Glendale",
    state: "CA",
    stateFull: "California",
    centerZip: "91204",
    zipPrefixes: [
      "912"
    ],
    proCorridor: "Glendale Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Glendale, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Glendale masonry yards."
  },
  {
    slug: "huntington-beach-ca",
    city: "Huntington Beach",
    state: "CA",
    stateFull: "California",
    centerZip: "92648",
    zipPrefixes: [
      "926"
    ],
    proCorridor: "Huntington Beach Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Huntington Beach, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Huntington Beach masonry yards."
  },
  {
    slug: "mckinney-tx",
    city: "McKinney",
    state: "TX",
    stateFull: "Texas",
    centerZip: "75069",
    zipPrefixes: [
      "750"
    ],
    proCorridor: "McKinney Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in McKinney, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local McKinney masonry yards."
  },
  {
    slug: "montgomery-al",
    city: "Montgomery",
    state: "AL",
    stateFull: "Alabama",
    centerZip: "36104",
    zipPrefixes: [
      "361"
    ],
    proCorridor: "Montgomery Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Montgomery, Alabama save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Montgomery masonry yards."
  },
  {
    slug: "augusta-ga",
    city: "Augusta",
    state: "GA",
    stateFull: "Georgia",
    centerZip: "30901",
    zipPrefixes: [
      "309"
    ],
    proCorridor: "Augusta Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Augusta, Georgia save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Augusta masonry yards."
  },
  {
    slug: "akron-oh",
    city: "Akron",
    state: "OH",
    stateFull: "Ohio",
    centerZip: "44308",
    zipPrefixes: [
      "443"
    ],
    proCorridor: "Akron Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Akron, Ohio save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Akron masonry yards."
  },
  {
    slug: "little-rock-ar",
    city: "Little Rock",
    state: "AR",
    stateFull: "Arkansas",
    centerZip: "72201",
    zipPrefixes: [
      "722"
    ],
    proCorridor: "Little Rock Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Little Rock, Arkansas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Little Rock masonry yards."
  },
  {
    slug: "tempe-az",
    city: "Tempe",
    state: "AZ",
    stateFull: "Arizona",
    centerZip: "85281",
    zipPrefixes: [
      "852"
    ],
    proCorridor: "Tempe Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Tempe, Arizona save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Tempe masonry yards."
  },
  {
    slug: "columbus-ga",
    city: "Columbus",
    state: "GA",
    stateFull: "Georgia",
    centerZip: "31901",
    zipPrefixes: [
      "319"
    ],
    proCorridor: "Columbus Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Columbus, Georgia save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Columbus masonry yards."
  },
  {
    slug: "overland-park-ks",
    city: "Overland Park",
    state: "KS",
    stateFull: "Kansas",
    centerZip: "66212",
    zipPrefixes: [
      "662"
    ],
    proCorridor: "Overland Park Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Overland Park, Kansas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Overland Park masonry yards."
  },
  {
    slug: "grand-prairie-tx",
    city: "Grand Prairie",
    state: "TX",
    stateFull: "Texas",
    centerZip: "75050",
    zipPrefixes: [
      "750"
    ],
    proCorridor: "Grand Prairie Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Grand Prairie, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Grand Prairie masonry yards."
  },
  {
    slug: "tallahassee-fl",
    city: "Tallahassee",
    state: "FL",
    stateFull: "Florida",
    centerZip: "32301",
    zipPrefixes: [
      "323"
    ],
    proCorridor: "Tallahassee Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Tallahassee, Florida save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Tallahassee masonry yards."
  },
  {
    slug: "cape-coral-fl",
    city: "Cape Coral",
    state: "FL",
    stateFull: "Florida",
    centerZip: "33990",
    zipPrefixes: [
      "339"
    ],
    proCorridor: "Cape Coral Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Cape Coral, Florida save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Cape Coral masonry yards."
  },
  {
    slug: "mobile-al",
    city: "Mobile",
    state: "AL",
    stateFull: "Alabama",
    centerZip: "36602",
    zipPrefixes: [
      "366"
    ],
    proCorridor: "Mobile Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Mobile, Alabama save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Mobile masonry yards."
  },
  {
    slug: "knoxville-tn",
    city: "Knoxville",
    state: "TN",
    stateFull: "Tennessee",
    centerZip: "37902",
    zipPrefixes: [
      "379"
    ],
    proCorridor: "Knoxville Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Knoxville, Tennessee save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Knoxville masonry yards."
  },
  {
    slug: "shreveport-la",
    city: "Shreveport",
    state: "LA",
    stateFull: "Louisiana",
    centerZip: "71101",
    zipPrefixes: [
      "711"
    ],
    proCorridor: "Shreveport Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Shreveport, Louisiana save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Shreveport masonry yards."
  },
  {
    slug: "worcester-ma",
    city: "Worcester",
    state: "MA",
    stateFull: "Massachusetts",
    centerZip: "01608",
    zipPrefixes: [
      "016"
    ],
    proCorridor: "Worcester Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Worcester, Massachusetts save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Worcester masonry yards."
  },
  {
    slug: "ontario-ca",
    city: "Ontario",
    state: "CA",
    stateFull: "California",
    centerZip: "91761",
    zipPrefixes: [
      "917"
    ],
    proCorridor: "Ontario Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Ontario, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Ontario masonry yards."
  },
  {
    slug: "vancouver-wa",
    city: "Vancouver",
    state: "WA",
    stateFull: "Washington",
    centerZip: "98660",
    zipPrefixes: [
      "986"
    ],
    proCorridor: "Vancouver Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Vancouver, Washington save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Vancouver masonry yards."
  },
  {
    slug: "sioux-falls-sd",
    city: "Sioux Falls",
    state: "SD",
    stateFull: "South Dakota",
    centerZip: "57104",
    zipPrefixes: [
      "571"
    ],
    proCorridor: "Sioux Falls Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Sioux Falls, South Dakota save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Sioux Falls masonry yards."
  },
  {
    slug: "chattanooga-tn",
    city: "Chattanooga",
    state: "TN",
    stateFull: "Tennessee",
    centerZip: "37402",
    zipPrefixes: [
      "374"
    ],
    proCorridor: "Chattanooga Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Chattanooga, Tennessee save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Chattanooga masonry yards."
  },
  {
    slug: "brownsville-tx",
    city: "Brownsville",
    state: "TX",
    stateFull: "Texas",
    centerZip: "78520",
    zipPrefixes: [
      "785"
    ],
    proCorridor: "Brownsville Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Brownsville, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Brownsville masonry yards."
  },
  {
    slug: "fort-lauderdale-fl",
    city: "Fort Lauderdale",
    state: "FL",
    stateFull: "Florida",
    centerZip: "33301",
    zipPrefixes: [
      "333"
    ],
    proCorridor: "Fort Lauderdale Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Fort Lauderdale, Florida save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Fort Lauderdale masonry yards."
  },
  {
    slug: "providence-ri",
    city: "Providence",
    state: "RI",
    stateFull: "Rhode Island",
    centerZip: "02903",
    zipPrefixes: [
      "029"
    ],
    proCorridor: "Providence Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Providence, Rhode Island save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Providence masonry yards."
  },
  {
    slug: "newport-news-va",
    city: "Newport News",
    state: "VA",
    stateFull: "Virginia",
    centerZip: "23606",
    zipPrefixes: [
      "236"
    ],
    proCorridor: "Newport News Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Newport News, Virginia save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Newport News masonry yards."
  },
  {
    slug: "rancho-cucamonga-ca",
    city: "Rancho Cucamonga",
    state: "CA",
    stateFull: "California",
    centerZip: "91730",
    zipPrefixes: [
      "917"
    ],
    proCorridor: "Rancho Cucamonga Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Rancho Cucamonga, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Rancho Cucamonga masonry yards."
  },
  {
    slug: "santa-rosa-ca",
    city: "Santa Rosa",
    state: "CA",
    stateFull: "California",
    centerZip: "95404",
    zipPrefixes: [
      "954"
    ],
    proCorridor: "Santa Rosa Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Santa Rosa, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Santa Rosa masonry yards."
  },
  {
    slug: "peoria-az",
    city: "Peoria",
    state: "AZ",
    stateFull: "Arizona",
    centerZip: "85345",
    zipPrefixes: [
      "853"
    ],
    proCorridor: "Peoria Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Peoria, Arizona save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Peoria masonry yards."
  },
  {
    slug: "oceanside-ca",
    city: "Oceanside",
    state: "CA",
    stateFull: "California",
    centerZip: "92054",
    zipPrefixes: [
      "920"
    ],
    proCorridor: "Oceanside Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Oceanside, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Oceanside masonry yards."
  },
  {
    slug: "elk-grove-ca",
    city: "Elk Grove",
    state: "CA",
    stateFull: "California",
    centerZip: "95624",
    zipPrefixes: [
      "956"
    ],
    proCorridor: "Elk Grove Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Elk Grove, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Elk Grove masonry yards."
  },
  {
    slug: "salem-or",
    city: "Salem",
    state: "OR",
    stateFull: "Oregon",
    centerZip: "97301",
    zipPrefixes: [
      "973"
    ],
    proCorridor: "Salem Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Salem, Oregon save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Salem masonry yards."
  },
  {
    slug: "pembroke-pines-fl",
    city: "Pembroke Pines",
    state: "FL",
    stateFull: "Florida",
    centerZip: "33024",
    zipPrefixes: [
      "330"
    ],
    proCorridor: "Pembroke Pines Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Pembroke Pines, Florida save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Pembroke Pines masonry yards."
  },
  {
    slug: "eugene-or",
    city: "Eugene",
    state: "OR",
    stateFull: "Oregon",
    centerZip: "97401",
    zipPrefixes: [
      "974"
    ],
    proCorridor: "Eugene Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Eugene, Oregon save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Eugene masonry yards."
  },
  {
    slug: "garden-grove-ca",
    city: "Garden Grove",
    state: "CA",
    stateFull: "California",
    centerZip: "92840",
    zipPrefixes: [
      "928"
    ],
    proCorridor: "Garden Grove Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Garden Grove, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Garden Grove masonry yards."
  },
  {
    slug: "cary-nc",
    city: "Cary",
    state: "NC",
    stateFull: "North Carolina",
    centerZip: "27511",
    zipPrefixes: [
      "275"
    ],
    proCorridor: "Cary Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Cary, North Carolina save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Cary masonry yards."
  },
  {
    slug: "fort-collins-co",
    city: "Fort Collins",
    state: "CO",
    stateFull: "Colorado",
    centerZip: "80524",
    zipPrefixes: [
      "805"
    ],
    proCorridor: "Fort Collins Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Fort Collins, Colorado save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Fort Collins masonry yards."
  },
  {
    slug: "corona-ca",
    city: "Corona",
    state: "CA",
    stateFull: "California",
    centerZip: "92882",
    zipPrefixes: [
      "928"
    ],
    proCorridor: "Corona Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Corona, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Corona masonry yards."
  },
  {
    slug: "springfield-mo",
    city: "Springfield",
    state: "MO",
    stateFull: "Missouri",
    centerZip: "65806",
    zipPrefixes: [
      "658"
    ],
    proCorridor: "Springfield Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Springfield, Missouri save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Springfield masonry yards."
  },
  {
    slug: "jackson-ms",
    city: "Jackson",
    state: "MS",
    stateFull: "Mississippi",
    centerZip: "39201",
    zipPrefixes: [
      "392"
    ],
    proCorridor: "Jackson Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Jackson, Mississippi save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Jackson masonry yards."
  },
  {
    slug: "alexandria-va",
    city: "Alexandria",
    state: "VA",
    stateFull: "Virginia",
    centerZip: "22314",
    zipPrefixes: [
      "223"
    ],
    proCorridor: "Alexandria Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Alexandria, Virginia save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Alexandria masonry yards."
  },
  {
    slug: "hayward-ca",
    city: "Hayward",
    state: "CA",
    stateFull: "California",
    centerZip: "94541",
    zipPrefixes: [
      "945"
    ],
    proCorridor: "Hayward Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Hayward, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Hayward masonry yards."
  },
  {
    slug: "clarksville-tn",
    city: "Clarksville",
    state: "TN",
    stateFull: "Tennessee",
    centerZip: "37040",
    zipPrefixes: [
      "370"
    ],
    proCorridor: "Clarksville Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Clarksville, Tennessee save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Clarksville masonry yards."
  },
  {
    slug: "lakewood-co",
    city: "Lakewood",
    state: "CO",
    stateFull: "Colorado",
    centerZip: "80226",
    zipPrefixes: [
      "802"
    ],
    proCorridor: "Lakewood Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Lakewood, Colorado save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Lakewood masonry yards."
  },
  {
    slug: "lancaster-ca",
    city: "Lancaster",
    state: "CA",
    stateFull: "California",
    centerZip: "93534",
    zipPrefixes: [
      "935"
    ],
    proCorridor: "Lancaster Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Lancaster, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Lancaster masonry yards."
  },
  {
    slug: "salinas-ca",
    city: "Salinas",
    state: "CA",
    stateFull: "California",
    centerZip: "93901",
    zipPrefixes: [
      "939"
    ],
    proCorridor: "Salinas Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Salinas, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Salinas masonry yards."
  },
  {
    slug: "palmdale-ca",
    city: "Palmdale",
    state: "CA",
    stateFull: "California",
    centerZip: "93550",
    zipPrefixes: [
      "935"
    ],
    proCorridor: "Palmdale Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Palmdale, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Palmdale masonry yards."
  },
  {
    slug: "hollywood-fl",
    city: "Hollywood",
    state: "FL",
    stateFull: "Florida",
    centerZip: "33020",
    zipPrefixes: [
      "330"
    ],
    proCorridor: "Hollywood Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Hollywood, Florida save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Hollywood masonry yards."
  },
  {
    slug: "springfield-ma",
    city: "Springfield",
    state: "MA",
    stateFull: "Massachusetts",
    centerZip: "01103",
    zipPrefixes: [
      "011"
    ],
    proCorridor: "Springfield Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Springfield, Massachusetts save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Springfield masonry yards."
  },
  {
    slug: "macon-ga",
    city: "Macon",
    state: "GA",
    stateFull: "Georgia",
    centerZip: "31201",
    zipPrefixes: [
      "312"
    ],
    proCorridor: "Macon Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Macon, Georgia save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Macon masonry yards."
  },
  {
    slug: "kansas-city-ks",
    city: "Kansas City",
    state: "KS",
    stateFull: "Kansas",
    centerZip: "66101",
    zipPrefixes: [
      "661"
    ],
    proCorridor: "Kansas City Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Kansas City, Kansas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Kansas City masonry yards."
  },
  {
    slug: "sunnyvale-ca",
    city: "Sunnyvale",
    state: "CA",
    stateFull: "California",
    centerZip: "94086",
    zipPrefixes: [
      "940"
    ],
    proCorridor: "Sunnyvale Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Sunnyvale, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Sunnyvale masonry yards."
  },
  {
    slug: "pomona-ca",
    city: "Pomona",
    state: "CA",
    stateFull: "California",
    centerZip: "91766",
    zipPrefixes: [
      "917"
    ],
    proCorridor: "Pomona Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Pomona, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Pomona masonry yards."
  },
  {
    slug: "killeen-tx",
    city: "Killeen",
    state: "TX",
    stateFull: "Texas",
    centerZip: "76541",
    zipPrefixes: [
      "765"
    ],
    proCorridor: "Killeen Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Killeen, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Killeen masonry yards."
  },
  {
    slug: "escondido-ca",
    city: "Escondido",
    state: "CA",
    stateFull: "California",
    centerZip: "92025",
    zipPrefixes: [
      "920"
    ],
    proCorridor: "Escondido Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Escondido, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Escondido masonry yards."
  },
  {
    slug: "pasadena-tx",
    city: "Pasadena",
    state: "TX",
    stateFull: "Texas",
    centerZip: "77502",
    zipPrefixes: [
      "775"
    ],
    proCorridor: "Pasadena Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Pasadena, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Pasadena masonry yards."
  },
  {
    slug: "naperville-il",
    city: "Naperville",
    state: "IL",
    stateFull: "Illinois",
    centerZip: "60540",
    zipPrefixes: [
      "605"
    ],
    proCorridor: "Naperville Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Naperville, Illinois save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Naperville masonry yards."
  },
  {
    slug: "bellevue-wa",
    city: "Bellevue",
    state: "WA",
    stateFull: "Washington",
    centerZip: "98004",
    zipPrefixes: [
      "980"
    ],
    proCorridor: "Bellevue Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Bellevue, Washington save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Bellevue masonry yards."
  },
  {
    slug: "joliet-il",
    city: "Joliet",
    state: "IL",
    stateFull: "Illinois",
    centerZip: "60432",
    zipPrefixes: [
      "604"
    ],
    proCorridor: "Joliet Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Joliet, Illinois save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Joliet masonry yards."
  },
  {
    slug: "murfreesboro-tn",
    city: "Murfreesboro",
    state: "TN",
    stateFull: "Tennessee",
    centerZip: "37130",
    zipPrefixes: [
      "371"
    ],
    proCorridor: "Murfreesboro Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Murfreesboro, Tennessee save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Murfreesboro masonry yards."
  },
  {
    slug: "midland-tx",
    city: "Midland",
    state: "TX",
    stateFull: "Texas",
    centerZip: "79701",
    zipPrefixes: [
      "797"
    ],
    proCorridor: "Midland Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Midland, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Midland masonry yards."
  },
  {
    slug: "rockford-il",
    city: "Rockford",
    state: "IL",
    stateFull: "Illinois",
    centerZip: "61101",
    zipPrefixes: [
      "611"
    ],
    proCorridor: "Rockford Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Rockford, Illinois save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Rockford masonry yards."
  },
  {
    slug: "paterson-nj",
    city: "Paterson",
    state: "NJ",
    stateFull: "New Jersey",
    centerZip: "07505",
    zipPrefixes: [
      "075"
    ],
    proCorridor: "Paterson Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Paterson, New Jersey save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Paterson masonry yards."
  },
  {
    slug: "savannah-ga",
    city: "Savannah",
    state: "GA",
    stateFull: "Georgia",
    centerZip: "31401",
    zipPrefixes: [
      "314"
    ],
    proCorridor: "Savannah Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Savannah, Georgia save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Savannah masonry yards."
  },
  {
    slug: "bridgeport-ct",
    city: "Bridgeport",
    state: "CT",
    stateFull: "Connecticut",
    centerZip: "06604",
    zipPrefixes: [
      "066"
    ],
    proCorridor: "Bridgeport Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Bridgeport, Connecticut save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Bridgeport masonry yards."
  },
  {
    slug: "torrance-ca",
    city: "Torrance",
    state: "CA",
    stateFull: "California",
    centerZip: "90501",
    zipPrefixes: [
      "905"
    ],
    proCorridor: "Torrance Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Torrance, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Torrance masonry yards."
  },
  {
    slug: "mcallen-tx",
    city: "McAllen",
    state: "TX",
    stateFull: "Texas",
    centerZip: "78501",
    zipPrefixes: [
      "785"
    ],
    proCorridor: "McAllen Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in McAllen, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local McAllen masonry yards."
  },
  {
    slug: "syracuse-ny",
    city: "Syracuse",
    state: "NY",
    stateFull: "New York",
    centerZip: "13202",
    zipPrefixes: [
      "132"
    ],
    proCorridor: "Syracuse Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Syracuse, New York save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Syracuse masonry yards."
  },
  {
    slug: "surprise-az",
    city: "Surprise",
    state: "AZ",
    stateFull: "Arizona",
    centerZip: "85374",
    zipPrefixes: [
      "853"
    ],
    proCorridor: "Surprise Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Surprise, Arizona save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Surprise masonry yards."
  },
  {
    slug: "denton-tx",
    city: "Denton",
    state: "TX",
    stateFull: "Texas",
    centerZip: "76201",
    zipPrefixes: [
      "762"
    ],
    proCorridor: "Denton Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Denton, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Denton masonry yards."
  },
  {
    slug: "roseville-ca",
    city: "Roseville",
    state: "CA",
    stateFull: "California",
    centerZip: "95678",
    zipPrefixes: [
      "956"
    ],
    proCorridor: "Roseville Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Roseville, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Roseville masonry yards."
  },
  {
    slug: "thornton-co",
    city: "Thornton",
    state: "CO",
    stateFull: "Colorado",
    centerZip: "80229",
    zipPrefixes: [
      "802"
    ],
    proCorridor: "Thornton Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Thornton, Colorado save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Thornton masonry yards."
  },
  {
    slug: "miramar-fl",
    city: "Miramar",
    state: "FL",
    stateFull: "Florida",
    centerZip: "33025",
    zipPrefixes: [
      "330"
    ],
    proCorridor: "Miramar Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Miramar, Florida save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Miramar masonry yards."
  },
  {
    slug: "pasadena-ca",
    city: "Pasadena",
    state: "CA",
    stateFull: "California",
    centerZip: "91101",
    zipPrefixes: [
      "911"
    ],
    proCorridor: "Pasadena Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Pasadena, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Pasadena masonry yards."
  },
  {
    slug: "mesquite-tx",
    city: "Mesquite",
    state: "TX",
    stateFull: "Texas",
    centerZip: "75149",
    zipPrefixes: [
      "751"
    ],
    proCorridor: "Mesquite Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Mesquite, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Mesquite masonry yards."
  },
  {
    slug: "olathe-ks",
    city: "Olathe",
    state: "KS",
    stateFull: "Kansas",
    centerZip: "66061",
    zipPrefixes: [
      "660"
    ],
    proCorridor: "Olathe Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Olathe, Kansas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Olathe masonry yards."
  },
  {
    slug: "dayton-oh",
    city: "Dayton",
    state: "OH",
    stateFull: "Ohio",
    centerZip: "45402",
    zipPrefixes: [
      "454"
    ],
    proCorridor: "Dayton Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Dayton, Ohio save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Dayton masonry yards."
  },
  {
    slug: "carrollton-tx",
    city: "Carrollton",
    state: "TX",
    stateFull: "Texas",
    centerZip: "75006",
    zipPrefixes: [
      "750"
    ],
    proCorridor: "Carrollton Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Carrollton, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Carrollton masonry yards."
  },
  {
    slug: "waco-tx",
    city: "Waco",
    state: "TX",
    stateFull: "Texas",
    centerZip: "76701",
    zipPrefixes: [
      "767"
    ],
    proCorridor: "Waco Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Waco, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Waco masonry yards."
  },
  {
    slug: "orange-ca",
    city: "Orange",
    state: "CA",
    stateFull: "California",
    centerZip: "92868",
    zipPrefixes: [
      "928"
    ],
    proCorridor: "Orange Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Orange, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Orange masonry yards."
  },
  {
    slug: "fullerton-ca",
    city: "Fullerton",
    state: "CA",
    stateFull: "California",
    centerZip: "92832",
    zipPrefixes: [
      "928"
    ],
    proCorridor: "Fullerton Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Fullerton, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Fullerton masonry yards."
  },
  {
    slug: "charleston-sc",
    city: "Charleston",
    state: "SC",
    stateFull: "South Carolina",
    centerZip: "29401",
    zipPrefixes: [
      "294"
    ],
    proCorridor: "Charleston Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Charleston, South Carolina save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Charleston masonry yards."
  },
  {
    slug: "west-valley-city-ut",
    city: "West Valley City",
    state: "UT",
    stateFull: "Utah",
    centerZip: "84119",
    zipPrefixes: [
      "841"
    ],
    proCorridor: "West Valley City Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in West Valley City, Utah save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local West Valley City masonry yards."
  },
  {
    slug: "visalia-ca",
    city: "Visalia",
    state: "CA",
    stateFull: "California",
    centerZip: "93291",
    zipPrefixes: [
      "932"
    ],
    proCorridor: "Visalia Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Visalia, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Visalia masonry yards."
  },
  {
    slug: "hampton-va",
    city: "Hampton",
    state: "VA",
    stateFull: "Virginia",
    centerZip: "23669",
    zipPrefixes: [
      "236"
    ],
    proCorridor: "Hampton Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Hampton, Virginia save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Hampton masonry yards."
  },
  {
    slug: "gainesville-fl",
    city: "Gainesville",
    state: "FL",
    stateFull: "Florida",
    centerZip: "32601",
    zipPrefixes: [
      "326"
    ],
    proCorridor: "Gainesville Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Gainesville, Florida save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Gainesville masonry yards."
  },
  {
    slug: "warren-mi",
    city: "Warren",
    state: "MI",
    stateFull: "Michigan",
    centerZip: "48089",
    zipPrefixes: [
      "480"
    ],
    proCorridor: "Warren Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Warren, Michigan save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Warren masonry yards."
  },
  {
    slug: "coral-springs-fl",
    city: "Coral Springs",
    state: "FL",
    stateFull: "Florida",
    centerZip: "33065",
    zipPrefixes: [
      "330"
    ],
    proCorridor: "Coral Springs Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Coral Springs, Florida save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Coral Springs masonry yards."
  },
  {
    slug: "cedar-rapids-ia",
    city: "Cedar Rapids",
    state: "IA",
    stateFull: "Iowa",
    centerZip: "52401",
    zipPrefixes: [
      "524"
    ],
    proCorridor: "Cedar Rapids Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Cedar Rapids, Iowa save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Cedar Rapids masonry yards."
  },
  {
    slug: "round-rock-tx",
    city: "Round Rock",
    state: "TX",
    stateFull: "Texas",
    centerZip: "78664",
    zipPrefixes: [
      "786"
    ],
    proCorridor: "Round Rock Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Round Rock, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Round Rock masonry yards."
  },
  {
    slug: "sterling-heights-mi",
    city: "Sterling Heights",
    state: "MI",
    stateFull: "Michigan",
    centerZip: "48313",
    zipPrefixes: [
      "483"
    ],
    proCorridor: "Sterling Heights Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Sterling Heights, Michigan save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Sterling Heights masonry yards."
  },
  {
    slug: "kent-wa",
    city: "Kent",
    state: "WA",
    stateFull: "Washington",
    centerZip: "98032",
    zipPrefixes: [
      "980"
    ],
    proCorridor: "Kent Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Kent, Washington save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Kent masonry yards."
  },
  {
    slug: "columbia-sc",
    city: "Columbia",
    state: "SC",
    stateFull: "South Carolina",
    centerZip: "29201",
    zipPrefixes: [
      "292"
    ],
    proCorridor: "Columbia Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Columbia, South Carolina save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Columbia masonry yards."
  },
  {
    slug: "santa-clara-ca",
    city: "Santa Clara",
    state: "CA",
    stateFull: "California",
    centerZip: "95050",
    zipPrefixes: [
      "950"
    ],
    proCorridor: "Santa Clara Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Santa Clara, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Santa Clara masonry yards."
  },
  {
    slug: "new-haven-ct",
    city: "New Haven",
    state: "CT",
    stateFull: "Connecticut",
    centerZip: "06510",
    zipPrefixes: [
      "065"
    ],
    proCorridor: "New Haven Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in New Haven, Connecticut save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local New Haven masonry yards."
  },
  {
    slug: "stamford-ct",
    city: "Stamford",
    state: "CT",
    stateFull: "Connecticut",
    centerZip: "06901",
    zipPrefixes: [
      "069"
    ],
    proCorridor: "Stamford Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Stamford, Connecticut save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Stamford masonry yards."
  },
  {
    slug: "concord-ca",
    city: "Concord",
    state: "CA",
    stateFull: "California",
    centerZip: "94520",
    zipPrefixes: [
      "945"
    ],
    proCorridor: "Concord Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Concord, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Concord masonry yards."
  },
  {
    slug: "elizabeth-nj",
    city: "Elizabeth",
    state: "NJ",
    stateFull: "New Jersey",
    centerZip: "07201",
    zipPrefixes: [
      "072"
    ],
    proCorridor: "Elizabeth Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Elizabeth, New Jersey save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Elizabeth masonry yards."
  },
  {
    slug: "athens-ga",
    city: "Athens",
    state: "GA",
    stateFull: "Georgia",
    centerZip: "30601",
    zipPrefixes: [
      "306"
    ],
    proCorridor: "Athens Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Athens, Georgia save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Athens masonry yards."
  },
  {
    slug: "thousand-oaks-ca",
    city: "Thousand Oaks",
    state: "CA",
    stateFull: "California",
    centerZip: "91360",
    zipPrefixes: [
      "913"
    ],
    proCorridor: "Thousand Oaks Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Thousand Oaks, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Thousand Oaks masonry yards."
  },
  {
    slug: "lafayette-la",
    city: "Lafayette",
    state: "LA",
    stateFull: "Louisiana",
    centerZip: "70501",
    zipPrefixes: [
      "705"
    ],
    proCorridor: "Lafayette Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Lafayette, Louisiana save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Lafayette masonry yards."
  },
  {
    slug: "simi-valley-ca",
    city: "Simi Valley",
    state: "CA",
    stateFull: "California",
    centerZip: "93065",
    zipPrefixes: [
      "930"
    ],
    proCorridor: "Simi Valley Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Simi Valley, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Simi Valley masonry yards."
  },
  {
    slug: "topeka-ks",
    city: "Topeka",
    state: "KS",
    stateFull: "Kansas",
    centerZip: "66603",
    zipPrefixes: [
      "666"
    ],
    proCorridor: "Topeka Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Topeka, Kansas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Topeka masonry yards."
  },
  {
    slug: "norman-ok",
    city: "Norman",
    state: "OK",
    stateFull: "Oklahoma",
    centerZip: "73069",
    zipPrefixes: [
      "730"
    ],
    proCorridor: "Norman Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Norman, Oklahoma save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Norman masonry yards."
  },
  {
    slug: "fargo-nd",
    city: "Fargo",
    state: "ND",
    stateFull: "North Dakota",
    centerZip: "58102",
    zipPrefixes: [
      "581"
    ],
    proCorridor: "Fargo Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Fargo, North Dakota save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Fargo masonry yards."
  },
  {
    slug: "wilmington-nc",
    city: "Wilmington",
    state: "NC",
    stateFull: "North Carolina",
    centerZip: "28401",
    zipPrefixes: [
      "284"
    ],
    proCorridor: "Wilmington Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Wilmington, North Carolina save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Wilmington masonry yards."
  },
  {
    slug: "abilene-tx",
    city: "Abilene",
    state: "TX",
    stateFull: "Texas",
    centerZip: "79601",
    zipPrefixes: [
      "796"
    ],
    proCorridor: "Abilene Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Abilene, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Abilene masonry yards."
  },
  {
    slug: "odessa-tx",
    city: "Odessa",
    state: "TX",
    stateFull: "Texas",
    centerZip: "79761",
    zipPrefixes: [
      "797"
    ],
    proCorridor: "Odessa Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Odessa, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Odessa masonry yards."
  },
  {
    slug: "pearland-tx",
    city: "Pearland",
    state: "TX",
    stateFull: "Texas",
    centerZip: "77581",
    zipPrefixes: [
      "775"
    ],
    proCorridor: "Pearland Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Pearland, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Pearland masonry yards."
  },
  {
    slug: "victorville-ca",
    city: "Victorville",
    state: "CA",
    stateFull: "California",
    centerZip: "92392",
    zipPrefixes: [
      "923"
    ],
    proCorridor: "Victorville Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Victorville, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Victorville masonry yards."
  },
  {
    slug: "hartford-ct",
    city: "Hartford",
    state: "CT",
    stateFull: "Connecticut",
    centerZip: "06103",
    zipPrefixes: [
      "061"
    ],
    proCorridor: "Hartford Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Hartford, Connecticut save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Hartford masonry yards."
  },
  {
    slug: "vallejo-ca",
    city: "Vallejo",
    state: "CA",
    stateFull: "California",
    centerZip: "94590",
    zipPrefixes: [
      "945"
    ],
    proCorridor: "Vallejo Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Vallejo, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Vallejo masonry yards."
  },
  {
    slug: "allentown-pa",
    city: "Allentown",
    state: "PA",
    stateFull: "Pennsylvania",
    centerZip: "18101",
    zipPrefixes: [
      "181"
    ],
    proCorridor: "Allentown Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Allentown, Pennsylvania save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Allentown masonry yards."
  },
  {
    slug: "berkeley-ca",
    city: "Berkeley",
    state: "CA",
    stateFull: "California",
    centerZip: "94704",
    zipPrefixes: [
      "947"
    ],
    proCorridor: "Berkeley Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Berkeley, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Berkeley masonry yards."
  },
  {
    slug: "richardson-tx",
    city: "Richardson",
    state: "TX",
    stateFull: "Texas",
    centerZip: "75080",
    zipPrefixes: [
      "750"
    ],
    proCorridor: "Richardson Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Richardson, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Richardson masonry yards."
  },
  {
    slug: "arvada-co",
    city: "Arvada",
    state: "CO",
    stateFull: "Colorado",
    centerZip: "80002",
    zipPrefixes: [
      "800"
    ],
    proCorridor: "Arvada Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Arvada, Colorado save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Arvada masonry yards."
  },
  {
    slug: "ann-arbor-mi",
    city: "Ann Arbor",
    state: "MI",
    stateFull: "Michigan",
    centerZip: "48104",
    zipPrefixes: [
      "481"
    ],
    proCorridor: "Ann Arbor Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Ann Arbor, Michigan save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Ann Arbor masonry yards."
  },
  {
    slug: "rochester-mn",
    city: "Rochester",
    state: "MN",
    stateFull: "Minnesota",
    centerZip: "55901",
    zipPrefixes: [
      "559"
    ],
    proCorridor: "Rochester Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Rochester, Minnesota save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Rochester masonry yards."
  },
  {
    slug: "cambridge-ma",
    city: "Cambridge",
    state: "MA",
    stateFull: "Massachusetts",
    centerZip: "02139",
    zipPrefixes: [
      "021"
    ],
    proCorridor: "Cambridge Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Cambridge, Massachusetts save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Cambridge masonry yards."
  },
  {
    slug: "sugar-land-tx",
    city: "Sugar Land",
    state: "TX",
    stateFull: "Texas",
    centerZip: "77478",
    zipPrefixes: [
      "774"
    ],
    proCorridor: "Sugar Land Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Sugar Land, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Sugar Land masonry yards."
  },
  {
    slug: "lansing-mi",
    city: "Lansing",
    state: "MI",
    stateFull: "Michigan",
    centerZip: "48933",
    zipPrefixes: [
      "489"
    ],
    proCorridor: "Lansing Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Lansing, Michigan save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Lansing masonry yards."
  },
  {
    slug: "evansville-in",
    city: "Evansville",
    state: "IN",
    stateFull: "Indiana",
    centerZip: "47708",
    zipPrefixes: [
      "477"
    ],
    proCorridor: "Evansville Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Evansville, Indiana save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Evansville masonry yards."
  },
  {
    slug: "college-station-tx",
    city: "College Station",
    state: "TX",
    stateFull: "Texas",
    centerZip: "77840",
    zipPrefixes: [
      "778"
    ],
    proCorridor: "College Station Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in College Station, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local College Station masonry yards."
  },
  {
    slug: "fairfield-ca",
    city: "Fairfield",
    state: "CA",
    stateFull: "California",
    centerZip: "94533",
    zipPrefixes: [
      "945"
    ],
    proCorridor: "Fairfield Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Fairfield, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Fairfield masonry yards."
  },
  {
    slug: "clearwater-fl",
    city: "Clearwater",
    state: "FL",
    stateFull: "Florida",
    centerZip: "33755",
    zipPrefixes: [
      "337"
    ],
    proCorridor: "Clearwater Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Clearwater, Florida save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Clearwater masonry yards."
  },
  {
    slug: "beaumont-tx",
    city: "Beaumont",
    state: "TX",
    stateFull: "Texas",
    centerZip: "77701",
    zipPrefixes: [
      "777"
    ],
    proCorridor: "Beaumont Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Beaumont, Texas save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Beaumont masonry yards."
  },
  {
    slug: "independence-mo",
    city: "Independence",
    state: "MO",
    stateFull: "Missouri",
    centerZip: "64050",
    zipPrefixes: [
      "640"
    ],
    proCorridor: "Independence Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Independence, Missouri save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Independence masonry yards."
  },
  {
    slug: "provo-ut",
    city: "Provo",
    state: "UT",
    stateFull: "Utah",
    centerZip: "84601",
    zipPrefixes: [
      "846"
    ],
    proCorridor: "Provo Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Provo, Utah save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Provo masonry yards."
  },
  {
    slug: "west-jordan-ut",
    city: "West Jordan",
    state: "UT",
    stateFull: "Utah",
    centerZip: "84084",
    zipPrefixes: [
      "840"
    ],
    proCorridor: "West Jordan Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in West Jordan, Utah save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local West Jordan masonry yards."
  },
  {
    slug: "murrieta-ca",
    city: "Murrieta",
    state: "CA",
    stateFull: "California",
    centerZip: "92562",
    zipPrefixes: [
      "925"
    ],
    proCorridor: "Murrieta Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Murrieta, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Murrieta masonry yards."
  },
  {
    slug: "palm-bay-fl",
    city: "Palm Bay",
    state: "FL",
    stateFull: "Florida",
    centerZip: "32905",
    zipPrefixes: [
      "329"
    ],
    proCorridor: "Palm Bay Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in Palm Bay, Florida save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Palm Bay masonry yards."
  },
  {
    slug: "el-monte-ca",
    city: "El Monte",
    state: "CA",
    stateFull: "California",
    centerZip: "91731",
    zipPrefixes: [
      "917"
    ],
    proCorridor: "El Monte Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in El Monte, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local El Monte masonry yards."
  },
  {
    slug: "carlsbad-ca",
    city: "Carlsbad",
    state: "CA",
    stateFull: "California",
    centerZip: "92008",
    zipPrefixes: [
      "920"
    ],
    proCorridor: "Carlsbad Industrial & Masonry Supply District",
    localBagEstimateRange: "$28 \u2013 $42",
    regionalNote: "Builders and homeowners in Carlsbad, California save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local Carlsbad masonry yards."
  },
  {
    slug: "north-charleston-sc",
    city: "North Charleston",
    state: "SC",
    stateFull: "South Carolina",
    centerZip: "29405",
    zipPrefixes: [
      "294"
    ],
    proCorridor: "North Charleston Industrial & Masonry Supply District",
    localBagEstimateRange: "$24 \u2013 $36",
    regionalNote: "Builders and homeowners in North Charleston, South Carolina save $165+ in LTL pallet freight by ordering lightweight CALTEN polymer concentrate kits and sourcing ASTM C150 white Portland cement, Type S hydrated lime, and washed 40\u201350 grit silica sand from local North Charleston masonry yards."
  }
];

// src/lib/metroYards.ts
var REGION_PRO_CHAINS = {
  "0": [
    "New England Masonry & Stucco Supply",
    "White Cap Construction Supply",
    "Atlantic Brick, Lime & Plaster Yard"
  ],
  "1": [
    "Tri-State Masonry & Plastering Supply",
    "White Cap / Kamco Regional Yard",
    "Keystone Lime, Silica & Stone Supply"
  ],
  "2": [
    "Piedmont Masonry & Stucco Supply",
    "White Cap Construction Supply",
    "Chesapeake Brick & Aggregate Materials"
  ],
  "3": [
    "Southern Stucco & Masonry Materials",
    "White Cap Construction Supply",
    "Southeast Silica, Lime & Cement Yard"
  ],
  "4": [
    "Midwest Dolomitic Lime & Masonry Supply",
    "Richards / Regional Building Materials",
    "White Cap Construction Supply"
  ],
  "5": [
    "Heartland Masonry & Stucco Supply",
    "Northland Aggregate & Plaster Yard",
    "White Cap Construction Supply"
  ],
  "6": [
    "Ottawa Silica & Prairie Masonry Supply",
    "Richards Building & Stucco Materials",
    "White Cap Construction Supply"
  ],
  "7": [
    "Acme / Southwest Masonry & Stucco Supply",
    "South Central Plaster Sand & White Cement Yard",
    "White Cap Construction Supply"
  ],
  "8": [
    "Mountain West Stucco & Masonry Supply",
    "Western Plastering Silica & Lime Yard",
    "White Cap Construction Supply"
  ],
  "9": [
    "Pacific Plastering & Stucco Supply",
    "Western Aggregate, Lime & White Cement Yard",
    "White Cap Construction Supply"
  ]
};
function getYardsForMetro(metro) {
  if (metro.yards && metro.yards.length > 0) {
    return metro.yards;
  }
  const firstDigit = metro.centerZip[0] || "7";
  const [pro1, pro2, pro3] = REGION_PRO_CHAINS[firstDigit] ?? REGION_PRO_CHAINS["7"];
  const locQuery = `${metro.city} ${metro.state} ${metro.centerZip}`;
  return [
    {
      id: `${metro.slug}-1`,
      name: `${pro1} \u2014 ${metro.city}`,
      category: "PRO MASONRY / STUCCO YARD",
      distanceMiles: "3.1 mi",
      address: `${metro.proCorridor} \xB7 ${metro.city}, ${metro.state} ${metro.centerZip}`,
      phone: "Call counter via Google Maps",
      hours: "Mon\u2013Fri 6:30 AM \u2013 4:30 PM \xB7 Sat 7:00 AM \u2013 12:00 PM",
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `masonry and stucco supply near ${locQuery}`
      )}`,
      stockNote: `Primary ${metro.city} source for 40\u201350 grit kiln-dried silica sand, ASTM C207 Type S hydrated lime, and 94 lb White Type I/II Portland.`
    },
    {
      id: `${metro.slug}-2`,
      name: `${pro2} \u2014 ${metro.city} Pro Branch`,
      category: "PRO MASONRY / STUCCO YARD",
      distanceMiles: "4.6 mi",
      address: `Industrial Supply District \xB7 ${metro.city}, ${metro.state}`,
      phone: "Call counter via Google Maps",
      hours: "Mon\u2013Fri 6:30 AM \u2013 4:30 PM",
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `White Cap concrete masonry supply near ${locQuery}`
      )}`,
      stockNote: "Stocks #45/#50 graded industrial quartz sandbags, ANSI A118.10 membranes, and stainless finishing trowels."
    },
    {
      id: `${metro.slug}-3`,
      name: `${pro3} \u2014 Greater ${metro.city}`,
      category: "PRO MASONRY / STUCCO YARD",
      distanceMiles: "6.2 mi",
      address: `Regional Aggregate Corridor \xB7 ${metro.city}, ${metro.state}`,
      phone: "Call counter via Google Maps",
      hours: "Mon\u2013Fri 7:00 AM \u2013 4:00 PM",
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `concrete plaster building materials near ${locQuery}`
      )}`,
      stockNote: "Call between 10:00 AM and 2:00 PM to confirm single-bag credit-card retail checkout."
    },
    {
      id: `${metro.slug}-4`,
      name: `The Home Depot Pro Desk \u2014 ${metro.city}`,
      category: "BIG BOX FALLBACK",
      distanceMiles: "2.4 mi",
      address: `${metro.city}, ${metro.state} ${metro.centerZip} Area`,
      phone: "Call local Pro Desk via Google Maps",
      hours: "Mon\u2013Sat 6:00 AM \u2013 10:00 PM \xB7 Sun 7:00 AM \u2013 8:00 PM",
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `The Home Depot near ${locQuery}`
      )}`,
      stockNote: "Weekend DIY fallback; verify bay count on Type S Hydrated Lime, fine silica/filter sand, and pure White Portland."
    },
    {
      id: `${metro.slug}-5`,
      name: `Lowe's Pro Supply Desk \u2014 ${metro.city}`,
      category: "BIG BOX FALLBACK",
      distanceMiles: "3.8 mi",
      address: `${metro.city}, ${metro.state} ${metro.centerZip} Area`,
      phone: "Call local Pro Desk via Google Maps",
      hours: "Mon\u2013Sat 6:00 AM \u2013 9:00 PM \xB7 Sun 8:00 AM \u2013 8:00 PM",
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `Lowes near ${locQuery}`
      )}`,
      stockNote: "Open evenings & Sundays; inspect bags to confirm pure ASTM C150 cement (not pre-mixed gravel concrete)."
    }
  ];
}
__name(getYardsForMetro, "getYardsForMetro");

// src/lib/supplyFinder.ts
function calculateLocalPickList(rawSqFt, system) {
  const netSqFt = Math.max(10, Math.min(5e3, Math.round(rawSqFt || 100)));
  const wastePercent = 15;
  const grossSqFtWithWaste = Math.ceil(netSqFt * 1.15);
  const totalDryWeightLbs = Math.ceil(grossSqFtWithWaste * 0.75);
  const tenLbBatchCount = Number((totalDryWeightLbs / 10).toFixed(1));
  const items = [];
  if (system === "wet-room") {
    const sandLbs = Math.ceil(totalDryWeightLbs * 0.7);
    const limeLbs = Math.ceil(totalDryWeightLbs * 0.25);
    const cementLbs = Math.max(2, Math.ceil(totalDryWeightLbs * 0.05));
    const sandBags = Math.max(1, Math.ceil(sandLbs / 50));
    const limeBags = Math.max(1, Math.ceil(limeLbs / 50));
    const cementBags = Math.max(1, Math.ceil(cementLbs / 94));
    items.push(
      {
        code: "LOC-SAND-50",
        material: "Fine Washed Mason Sand or 40\u201350 Grit Silica Sand",
        bagSizeLabel: "50 lb bag",
        bagsToBuy: sandBags,
        exactWeightLbs: sandLbs,
        estimatedBagPriceUsd: 8,
        estimatedLineTotalUsd: sandBags * 8,
        buySpec: "40\u201350 grit kiln-dried silica blast/filter sand OR ultra-fine washed plaster/stucco mason sand.",
        avoidWarning: "DO NOT buy coarse concrete sand (ASTM C33), polymeric jointing sand, or unwashed beach/play sand (clay silt ruins polymer bond)."
      },
      {
        code: "LOC-LIME-50",
        material: "Type S Hydrated Lime (ASTM C207)",
        bagSizeLabel: "50 lb bag",
        bagsToBuy: limeBags,
        exactWeightLbs: limeLbs,
        estimatedBagPriceUsd: 11,
        estimatedLineTotalUsd: limeBags * 11,
        buySpec: "Masonry-grade Type S Hydrated Dolomitic Lime (ASTM C207) in a 50 lb paper sack.",
        avoidWarning: "DO NOT buy pulverized agricultural/garden limestone, Type N lime, or quicklime (unslaked calcium oxide)."
      },
      {
        code: "LOC-WPC-94",
        material: "White Type I/II Portland Cement (ASTM C150)",
        bagSizeLabel: "94 lb bag (or 47 lb half-sack)",
        bagsToBuy: cementBags,
        exactWeightLbs: cementLbs,
        estimatedBagPriceUsd: 26,
        estimatedLineTotalUsd: cementBags * 26,
        buySpec: "Pure White Type I or Type I/II Portland Cement (ASTM C150 \u2014 e.g., Lehigh White, Cemex White, Federal White).",
        avoidWarning: "DO NOT buy pre-blended concrete mix (Quikrete yellow bag), Type N/S masonry mortar cement, or rapid-set patching cement. Gray Portland alters Chalk/Clay tones."
      }
    );
  } else {
    const sandLbs = Math.ceil(totalDryWeightLbs * 0.5);
    const cementLbs = Math.ceil(totalDryWeightLbs * 0.5);
    const sandBags = Math.max(1, Math.ceil(sandLbs / 50));
    const cementBags = Math.max(1, Math.ceil(cementLbs / 94));
    items.push(
      {
        code: "LOC-SIL-50",
        material: "40\u201350 Grit Kiln-Dried Silica / Quartz Sand",
        bagSizeLabel: "50 lb bag",
        bagsToBuy: sandBags,
        exactWeightLbs: sandLbs,
        estimatedBagPriceUsd: 10,
        estimatedLineTotalUsd: sandBags * 10,
        buySpec: "50-grit (#45/#50 mesh) washed, kiln-dried industrial quartz/silica sand for high-density countertop abrasion resistance.",
        avoidWarning: "DO NOT buy coarse concrete gravel sand, play sand, or polymeric paver sand (contains wax additives that cause sealer fisheyes)."
      },
      {
        code: "LOC-WPC-94",
        material: "White Type I/II Portland Cement (ASTM C150)",
        bagSizeLabel: "94 lb bag",
        bagsToBuy: cementBags,
        exactWeightLbs: cementLbs,
        estimatedBagPriceUsd: 26,
        estimatedLineTotalUsd: cementBags * 26,
        buySpec: "Pure White Type I or Type I/II Portland Cement (ASTM C150) \u2014 zero pre-mixed gravel or lime.",
        avoidWarning: "DO NOT buy pre-mixed mortar/stucco mix or gray Portland cement (shifts Chalk and Raw Clay color accuracy)."
      }
    );
  }
  const estimatedLocalSubtotalUsd = items.reduce(
    (sum, item) => sum + item.estimatedLineTotalUsd,
    0
  );
  return {
    system,
    systemLabel: system === "wet-room" ? "System 01 \u2014 Wet Room & Shower (Modified Mineral / Tadelakt-Hybrid)" : "System 02 \u2014 Countertop Overlay (Hard-Shell Microcement)",
    netSqFt,
    grossSqFtWithWaste,
    wastePercent,
    totalDryWeightLbs,
    tenLbBatchCount,
    items,
    estimatedLocalSubtotalUsd
  };
}
__name(calculateLocalPickList, "calculateLocalPickList");

// worker/index.ts
var memVotes = /* @__PURE__ */ new Map();
async function handleYardVote(request, env) {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }
  try {
    const body = await request.json();
    if (!body.yardId || !body.vote) {
      return Response.json({ error: "Missing yardId or vote" }, { status: 400 });
    }
    let counts = memVotes.get(body.yardId) ?? { diyYes: 0, accountOnly: 0 };
    if (env.YARD_VOTES) {
      const stored = await env.YARD_VOTES.get(`vote:${body.yardId}`);
      if (stored) {
        try {
          counts = JSON.parse(stored);
        } catch {
        }
      }
    }
    if (body.vote === "diy_yes") counts.diyYes += 1;
    else counts.accountOnly += 1;
    memVotes.set(body.yardId, counts);
    if (env.YARD_VOTES) {
      await env.YARD_VOTES.put(`vote:${body.yardId}`, JSON.stringify(counts));
    }
    return Response.json({ ok: true, yardId: body.yardId, ...counts });
  } catch {
    return Response.json({ error: "Invalid payload" }, { status: 400 });
  }
}
__name(handleYardVote, "handleYardVote");
var THIRTY_DAYS_SECONDS = 30 * 24 * 60 * 60;
async function handleSupplyHouses(request, env) {
  const url = new URL(request.url);
  const zip = (url.searchParams.get("zip") || "78701").trim();
  const rawSystem = url.searchParams.get("system") || "wet-room";
  const system = rawSystem === "countertop" ? "countertop" : "wet-room";
  const sqft = Number.parseInt(url.searchParams.get("sqft") || "120", 10) || 120;
  if (!/^\d{5}$/.test(zip)) {
    return Response.json(
      { error: "Please enter a valid 5-digit U.S. ZIP code." },
      { status: 400 }
    );
  }
  const pickList = calculateLocalPickList(sqft, system);
  const prefix3 = zip.slice(0, 3);
  const matchedMetro = metros_default.find(
    (m) => m.centerZip === zip || m.zipPrefixes.includes(prefix3)
  );
  let yards = null;
  let source = "mock_fallback";
  const regionLabel = matchedMetro ? `${matchedMetro.city}, ${matchedMetro.state}` : `ZIP ${zip}`;
  if (env.GOOGLE_PLACES_API_KEY?.trim()) {
    try {
      const endpoint = "https://places.googleapis.com/v1/places:searchText";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": env.GOOGLE_PLACES_API_KEY.trim(),
          "X-Goog-FieldMask": "places.id,places.displayName,places.formattedAddress,places.nationalPhoneNumber,places.regularOpeningHours.weekdayDescriptions,places.googleMapsUri"
        },
        body: JSON.stringify({
          textQuery: `masonry supply stucco supply concrete plaster materials near ${zip}`,
          maxResultCount: 5
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.places && data.places.length > 0) {
          source = "google_places_new";
          yards = data.places.map((p, idx) => {
            const name = p.displayName?.text || "Local Masonry Supply";
            const isBox = /home depot|lowe/i.test(name);
            return {
              id: p.id || `gp-${idx}`,
              name,
              category: isBox ? "BIG BOX FALLBACK" : "PRO MASONRY / STUCCO YARD",
              distanceMiles: `Near ${zip}`,
              address: p.formattedAddress || `ZIP ${zip}`,
              phone: p.nationalPhoneNumber || "Call via Google Maps",
              hours: p.regularOpeningHours?.weekdayDescriptions?.[0] || "Mon\u2013Fri 7:00 AM \u2013 4:30 PM",
              mapsUrl: p.googleMapsUri || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${name} ${zip}`
              )}`,
              stockNote: isBox ? "Weekend DIY fallback; confirm fine silica sand and pure White Portland." : "Pro masonry/stucco source for 40\u201350 grit silica, Type S lime, and White Portland."
            };
          });
        }
      }
    } catch {
      yards = null;
    }
  }
  if (!yards) {
    const fallbackMetro = matchedMetro || {
      slug: `zip-${zip}`,
      city: `ZIP ${zip}`,
      state: "US",
      stateFull: "United States",
      centerZip: zip,
      zipPrefixes: [prefix3],
      proCorridor: "Local Industrial Masonry District",
      localBagEstimateRange: "$25 \u2013 $38",
      regionalNote: ""
    };
    yards = getYardsForMetro(fallbackMetro);
  }
  return Response.json(
    { zip, regionLabel, source, yards, pickList },
    {
      headers: {
        "Cache-Control": `public, s-maxage=${THIRTY_DAYS_SECONDS}, stale-while-revalidate=86400`
      }
    }
  );
}
__name(handleSupplyHouses, "handleSupplyHouses");
async function handleTrade(request, env) {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }
  try {
    const body = await request.json();
    if (!body.name || !body.email) {
      return Response.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }
    const hashSeed = body.email.trim().toLowerCase().split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const referenceCode = `TRD-26-${String(100 + hashSeed % 900)}`;
    const payload = {
      referenceCode,
      name: body.name.trim(),
      businessType: body.businessType || "Trade / Batch 01",
      monthlySqFt: body.monthlySqFt || "Unspecified",
      email: body.email.trim(),
      submittedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    if (env.TRADE_WEBHOOK_URL?.trim()) {
      await fetch(env.TRADE_WEBHOOK_URL.trim(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }).catch(() => {
      });
    }
    if (env.RESEND_API_KEY?.trim()) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${env.RESEND_API_KEY.trim()}`
        },
        body: JSON.stringify({
          from: "Calten Products <trade@caltenproducts.com>",
          to: ["trade@caltenproducts.com"],
          reply_to: payload.email,
          subject: `[${referenceCode}] Calten Lead \u2014 ${payload.name}`,
          text: JSON.stringify(payload, null, 2)
        })
      }).catch(() => {
      });
    }
    return Response.json({
      ok: true,
      referenceCode,
      discountTier: "25% Trade Account"
    });
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }
}
__name(handleTrade, "handleTrade");
var index_default = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/supply-houses") {
      return handleSupplyHouses(request, env);
    }
    if (url.pathname === "/api/trade") {
      return handleTrade(request, env);
    }
    if (url.pathname === "/api/yard-vote") {
      return handleYardVote(request, env);
    }
    return env.ASSETS.fetch(request);
  }
};
export {
  index_default as default
};
//# sourceMappingURL=index.js.map
