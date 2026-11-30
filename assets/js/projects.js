/**
 * Greens Designs — project data
 * ------------------------------------------------------------------
 * One object per project, in the order they appear on the Work page.
 *
 *   key          URL id (/project#key) and image file prefix
 *   name         Project title
 *   category     Filter group: Architecture | Commercial & Hospitality | Interior | Landscape
 *   type         Short label shown on cards (e.g. "Hotel", "Villa & landscape")
 *   location, year, size   Optional facts shown on the project page
 *   description  Paragraphs for the project page
 *   highlights   2–4 short tags
 *   scope        What Greens Designs delivered
 *   images       Number of gallery images: assets/images/projects/<key>-1.jpg … <key>-N.jpg
 *   captions     Optional caption per gallery image
 *   cover        Optional cover image in assets/images/ (default: <key>-1.jpg)
 *
 * To add a project: upload its images as <key>-1.jpg, <key>-2.jpg … to
 * assets/images/projects/ and add an entry below.
 */
window.PROJECTS = [
  {
    "key": "heritage",
    "name": "A Heritage Residence",
    "category": "Interior",
    "type": "Beachfront residence",
    "location": "Dubai, UAE",
    "year": "2026",
    "size": "400 m² · single floor",
    "featured": true,
    "cover": "heritage-cover.jpg",
    "description": [
      "A beachfront home for a family of three, reimagined from the ground up in a new Indian contemporary language.",
      "The brief was to honour Indian heritage without repeating it: rich traditions, textures and craftsmanship translated into a home that feels calm, modern and entirely its own. Hand-painted ceilings, jewel-toned art and patterned rugs sit against soft walls and wide views of the sea."
    ],
    "highlights": [
      "Indian contemporary style",
      "Hand-painted ceilings",
      "Sea-view living"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 8,
    "captions": [
      "Entrance gallery",
      "Living room",
      "Living & lounge",
      "Dining",
      "Master bedroom",
      "Bedroom with sea view",
      "Powder room",
      "Powder room · axonometric"
    ]
  },
  {
    "key": "beachbar",
    "name": "Beach Bar",
    "category": "Architecture",
    "type": "Waterfront leisure",
    "description": [
      "A beach bar that sits right on the water's edge, designed to feel like part of the shoreline rather than a building placed on it.",
      "A long, low roof floats over an open deck so guests are surrounded by water and trees, with the bar glowing softly as the sun goes down."
    ],
    "highlights": [
      "Over-water deck",
      "Low-profile roof",
      "Sunset-oriented seating"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "beachhouse",
    "name": "Beach House",
    "category": "Architecture",
    "type": "Private residence",
    "description": [
      "A contemporary house set against a dramatic mountain backdrop, built from clean, stacked volumes in warm wood, dark glass and white render.",
      "Living spaces open straight onto a sun terrace and pool, so indoor and outdoor life flow together."
    ],
    "highlights": [
      "Cantilevered volumes",
      "Pool terrace",
      "Mountain views"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 3
  },
  {
    "key": "palace",
    "name": "The Palace",
    "category": "Architecture",
    "type": "Private residence",
    "description": [
      "A grand family residence in warm sandstone, inspired by classic Mediterranean villas, with arched windows, balconies and a tiled roof.",
      "A lit driveway lined with landscaping leads to a formal entrance, giving the house a sense of arrival worthy of its name."
    ],
    "highlights": [
      "Sandstone facade",
      "Arched windows",
      "Formal entrance court"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "fashionhouse",
    "name": "The Fashion House",
    "category": "Architecture",
    "type": "Mixed-use building",
    "description": [
      "A creative building for the fashion world, organised around a sunny public courtyard.",
      "Rhythmic white fins, warm timber panels and living green walls give the facade texture and shade, while the courtyard becomes a place to gather, show and meet."
    ],
    "highlights": [
      "Living green walls",
      "Public courtyard",
      "Shading fins"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "thehill",
    "name": "The Hill",
    "category": "Architecture",
    "type": "Hillside residence",
    "description": [
      "A house that steps down a steep green hillside, anchored on stone and opening its timber-and-glass rooms to the valley below.",
      "The design works with the slope instead of against it, giving every level its own terrace and view."
    ],
    "highlights": [
      "Built into the slope",
      "Timber and glass",
      "Panoramic terraces"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 3
  },
  {
    "key": "thetower",
    "name": "The Tower",
    "category": "Architecture",
    "type": "Residential tower",
    "description": [
      "A residential tower with a sharp, contemporary profile: deep balconies, dark glazing and fine lines of light that trace the building at night.",
      "The facade is designed to look striking from the street while giving every apartment private outdoor space."
    ],
    "highlights": [
      "Deep private balconies",
      "Night lighting concept",
      "Slim vertical profile"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "theunique",
    "name": "The Unique",
    "category": "Architecture",
    "type": "Private residence",
    "description": [
      "A modern take on the classic gable house: a pure black form with a full-height glass end that glows like a lantern at dusk.",
      "A low white wing holds the garage and service spaces, keeping the main volume calm and sculptural."
    ],
    "highlights": [
      "Iconic gable form",
      "Double-height glazing",
      "Black timber cladding"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "thewoodcenter",
    "name": "The Wood Center",
    "category": "Architecture",
    "type": "Community & cultural",
    "description": [
      "A timber community building wrapped in screens of wood and greenery, raised above a garden path that invites people in.",
      "Layered facades filter the light and give the building a warm, welcoming presence in its park setting."
    ],
    "highlights": [
      "Timber screen facade",
      "Green walls",
      "Landscaped approach"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "twin",
    "name": "Twin Villas",
    "category": "Architecture",
    "type": "Residential",
    "description": [
      "A pair of semi-detached homes with a crisp, modern character: white and grey volumes with warm wood accents.",
      "Each home has its own identity while the pair reads as one calm composition from the street."
    ],
    "highlights": [
      "Paired homes",
      "Wood accent panels",
      "Front gardens"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 3
  },
  {
    "key": "urban",
    "name": "Urban Housing",
    "category": "Architecture",
    "type": "Residential community",
    "description": [
      "A row of townhouses that brings colour and rhythm to the street, with each home framed in its own bold tone of red, timber or white.",
      "Repeated forms keep the community coherent, while the colour frames give every family a home that feels like its own."
    ],
    "highlights": [
      "Colour-framed facades",
      "Townhouse rhythm",
      "Green street edge"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "vacationhouse",
    "name": "Vacation House",
    "category": "Architecture",
    "type": "Holiday residence",
    "description": [
      "A modern holiday home designed for relaxed outdoor living, with layered volumes in white, stone and a bold red accent.",
      "Deep overhangs shade the terraces, and the garden opens to outdoor dining and lounge spaces."
    ],
    "highlights": [
      "Shaded terraces",
      "Outdoor dining",
      "Bold colour accent"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "tulumhotel",
    "name": "Tulum Hotel · 222 Condominiums",
    "category": "Commercial & Hospitality",
    "type": "Hotel & condominiums",
    "description": [
      "The interiors for a hotel and condominium project, designed around natural textures and a relaxed coastal mood.",
      "Rattan pendants, warm timber, terrazzo and handmade details create spaces that feel calm, local and quietly luxurious, from the open kitchen and living areas to the bedrooms."
    ],
    "highlights": [
      "Natural materials",
      "Rattan and timber details",
      "Coastal luxury mood"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "citracc",
    "name": "Citra's Community Center",
    "category": "Commercial & Hospitality",
    "type": "Community center",
    "description": [
      "A community centre planned as a circular campus, with buildings, gardens and play areas arranged around a central hub.",
      "The round plan keeps every part of the site connected and easy to reach, with domes, paths and green space at a human scale."
    ],
    "highlights": [
      "Circular masterplan",
      "Central gathering hub",
      "Gardens and play areas"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "inomjonschool",
    "name": "Inomjon School",
    "category": "Commercial & Hospitality",
    "type": "Education",
    "description": [
      "A school campus with a calm, modern entrance building and wide landscaped grounds.",
      "A strong framed facade with a timber screen marks the entrance, while green courtyards and palm-lined paths give students space to learn and play outdoors."
    ],
    "highlights": [
      "Framed entrance facade",
      "Landscaped campus",
      "Outdoor learning spaces"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "fashionschool",
    "name": "Fashion School UK",
    "category": "Commercial & Hospitality",
    "type": "Education",
    "description": [
      "A school for fashion and design, with a light-filled interior built around a central atrium and catwalk.",
      "Timber roof structures, gallery levels and stepped seating turn the heart of the building into a space for teaching, showing and celebrating work."
    ],
    "highlights": [
      "Central atrium",
      "Built-in catwalk",
      "Stepped seating"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "nursinghome",
    "name": "Nursing Home",
    "category": "Commercial & Hospitality",
    "type": "Healthcare & care",
    "description": [
      "A care residence wrapped in vertical gardens, with greenery climbing every floor of the facade.",
      "The ground floor is lifted and open, with sheltered drop-off and walkways, while residents enjoy balconies, light and a constant connection to nature."
    ],
    "highlights": [
      "Vertical gardens",
      "Sheltered ground floor",
      "Private balconies"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "theinvestor",
    "name": "The Investor",
    "category": "Commercial & Hospitality",
    "type": "Hospitality",
    "description": [
      "A hotel with a symmetrical, welcoming entrance: white fins, warm lighting and a tower rising behind.",
      "Inside, a sculptural spiral staircase and planted lounge set an elegant, open mood for guests and business visitors."
    ],
    "highlights": [
      "Symmetrical facade",
      "Spiral staircase",
      "Planted lounge"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "theresort",
    "name": "The Resort",
    "category": "Commercial & Hospitality",
    "type": "Resort",
    "description": [
      "A resort designed around outdoor life, with palm-lined promenades, timber boardwalks and shaded pavilions.",
      "A sculptural arch frames the entrance plaza, marking the start of a journey through gardens, pools and lounges."
    ],
    "highlights": [
      "Arched entrance plaza",
      "Timber boardwalks",
      "Shaded pavilions"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "yogapalace",
    "name": "Yoga Palace",
    "category": "Commercial & Hospitality",
    "type": "Wellness",
    "description": [
      "A wellness retreat set in a park, made of light glass pavilions that let practice happen among the trees.",
      "Timber frames, open decks and soft evening lighting keep the architecture quiet so that nature stays the focus."
    ],
    "highlights": [
      "Glass pavilions",
      "Open timber decks",
      "Park setting"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "ZYDhotel",
    "name": "ZYD Hotel",
    "category": "Commercial & Hospitality",
    "type": "Hotel",
    "description": [
      "A hotel with a long, welcoming frontage and a generous covered drop-off.",
      "Patterned screens, palm-lined boulevards and clean white canopies give it a fresh, tropical character from the very first arrival."
    ],
    "highlights": [
      "Covered drop-off",
      "Patterned screen facade",
      "Palm-lined approach"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "bohemianapartment",
    "name": "The Bohemian Apartment",
    "category": "Interior",
    "type": "Apartment interior",
    "description": [
      "A bright apartment in a soft bohemian style: curved white furniture, arched openings and earthy accents.",
      "Warm neutrals, natural textures and bold framed art make the home feel relaxed, personal and full of light."
    ],
    "highlights": [
      "Curved furniture",
      "Arched details",
      "Earthy palette"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "abdelkarim",
    "name": "Abdelkarim's Home",
    "category": "Interior",
    "type": "Residential interior",
    "description": [
      "A refined home interior in deep greys, marble and timber, with a dining room built for long family dinners.",
      "Full-height shelving, statement columns and soft lighting give the spaces a calm, luxurious mood."
    ],
    "highlights": [
      "Marble feature wall",
      "Statement columns",
      "Custom shelving"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "liors",
    "name": "Lior's Home",
    "category": "Interior",
    "type": "Residential interior",
    "description": [
      "A modern home with a bold graphic edge: patterned rugs, black accents and striking art.",
      "An open kitchen in white marble and warm wood connects to the dining area, making the heart of the home elegant and practical."
    ],
    "highlights": [
      "Marble kitchen island",
      "Graphic patterns",
      "Open-plan living"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "ozosapartment",
    "name": "Ozo's Apartment",
    "category": "Interior",
    "type": "Apartment interior",
    "description": [
      "A light, contemporary apartment with a sculptural ring chandelier as the centrepiece of the living room.",
      "Soft greys, white marble and warm wood shelving create a calm, airy space that feels effortless to live in."
    ],
    "highlights": [
      "Ring chandelier",
      "Marble and wood",
      "Bright open living"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "theboss",
    "name": "The Boss",
    "category": "Interior",
    "type": "Executive office",
    "description": [
      "A private executive office designed to impress: a book-matched marble wall, gold-lined panels and a sculptural desk.",
      "Rich materials, careful lighting and custom shelving give the room presence while keeping it focused and calm."
    ],
    "highlights": [
      "Book-matched marble",
      "Custom gold detailing",
      "Statement desk"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "thecanadians",
    "name": "The Canadians",
    "category": "Interior",
    "type": "Residential interior",
    "description": [
      "An open-plan home for modern family life, with living, dining and kitchen flowing into one warm, light space.",
      "Track lighting, wood floors and soft neutrals keep it simple, comfortable and easy to live in."
    ],
    "highlights": [
      "Open-plan layout",
      "Warm wood floors",
      "Integrated kitchen"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "theclassic",
    "name": "The Classic",
    "category": "Interior",
    "type": "Residential interior",
    "description": [
      "A classic interior with a modern twist: carved gold screens, soft cream seating and sculptural ring lights.",
      "Traditional elegance meets contemporary comfort in a home designed for hosting."
    ],
    "highlights": [
      "Gold lattice screens",
      "Classic furniture",
      "Modern lighting"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "theehabs",
    "name": "The Ehab's Home",
    "category": "Interior",
    "type": "Residential interior",
    "description": [
      "An elegant reception room in white, cream and dark wood, with classic panelling and a crown chandelier.",
      "Soft seating, sculpture and layered lighting create a welcoming space for family and guests."
    ],
    "highlights": [
      "Classic wall panelling",
      "Crown chandelier",
      "Layered lighting"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "witletstudio",
    "name": "Witlet Studio",
    "category": "Interior",
    "type": "Studio apartment",
    "description": [
      "A compact studio that makes every centimetre count, with a built-in bed niche, hidden storage and a full workstation.",
      "Clean greys, warm lighting and smart joinery keep a small space organised, calm and comfortable."
    ],
    "highlights": [
      "Built-in bed niche",
      "Hidden storage",
      "Home workstation"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "arshad",
    "name": "Arshad's",
    "category": "Landscape",
    "type": "Garden design",
    "description": [
      "A garden that feels like a walk through the woods: stepping stones, large mature trees and planted rock beds.",
      "Natural paths lead from the house through lawns and flowers, creating quiet corners to sit and enjoy the shade."
    ],
    "highlights": [
      "Stepping-stone paths",
      "Mature tree canopy",
      "Rock gardens"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "augustyard",
    "name": "August's Yard",
    "category": "Landscape",
    "type": "Garden design",
    "description": [
      "A backyard designed for entertaining, with a timber pergola, fire pit and curving stone paths.",
      "Lawn, planting and lighting are arranged so the garden works as well at night as it does by day."
    ],
    "highlights": [
      "Timber pergola",
      "Fire pit lounge",
      "Curving stone paths"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "chris",
    "name": "Chris's",
    "category": "Landscape",
    "type": "Garden & pool",
    "description": [
      "A family backyard built around a free-form pool, with a sunken lounge, outdoor kitchen and colourful planting.",
      "The layout gives space for swimming, cooking and relaxing, all within view of each other."
    ],
    "highlights": [
      "Free-form pool",
      "Sunken lounge",
      "Outdoor kitchen"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "karim",
    "name": "Karim's",
    "category": "Landscape",
    "type": "Garden & pool",
    "description": [
      "A private garden with a lap pool, lawn and a covered outdoor lounge and grill.",
      "Clean stone paving and dense hedges create a calm, private retreat right outside the house."
    ],
    "highlights": [
      "Lap pool",
      "Covered lounge and grill",
      "Private hedging"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "sheikhahmad",
    "name": "Sheikh Ahmad",
    "category": "Landscape",
    "type": "Villa & landscape",
    "description": [
      "A modern villa with a resort-style pool and garden, where white volumes and timber louvres meet the water.",
      "Wide stepping-stone paths, lawn and shaded terraces make the outdoor spaces feel like an extension of the home."
    ],
    "highlights": [
      "Resort-style pool",
      "Timber louvres",
      "Shaded terraces"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "sydney",
    "name": "Sydney's",
    "category": "Landscape",
    "type": "Garden & pool",
    "description": [
      "A compact courtyard turned into a full outdoor living room: plunge pool, timber pergola, lounge and green walls.",
      "Every square metre is used, with lighting and planting that keep the space intimate and lush."
    ],
    "highlights": [
      "Plunge pool",
      "Pergola lounge",
      "Green walls"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "thesamuels",
    "name": "The Samuels",
    "category": "Landscape",
    "type": "Villa & landscape",
    "description": [
      "A contemporary villa set in a lush valley, with water features and gardens stepping down toward the pool.",
      "Reflecting pools, lawns and shaded pavilions turn the grounds into a peaceful retreat."
    ],
    "highlights": [
      "Reflecting pools",
      "Garden terraces",
      "Shaded pavilions"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "thesauna",
    "name": "The Sauna",
    "category": "Landscape",
    "type": "Outdoor wellness",
    "description": [
      "An outdoor wellness area with a sauna, timber pergola and stepped seating set into the garden.",
      "Warm wood and soft planting create a space to relax, gather and enjoy the outdoors in every season."
    ],
    "highlights": [
      "Sauna pavilion",
      "Timber pergola",
      "Stepped garden seating"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  },
  {
    "key": "thetank",
    "name": "The Tank",
    "category": "Landscape",
    "type": "Landscape & public space",
    "description": [
      "A landscaped public space by the water, with a planted centrepiece, timber shelters and gathering areas.",
      "Pathways, seating and green islands make it a welcoming stop for walkers along the shore."
    ],
    "highlights": [
      "Waterfront setting",
      "Timber shelters",
      "Planted island"
    ],
    "scope": "Concept design · 2D drawings · 3D visualization · Schematic design",
    "images": 4
  }
];
