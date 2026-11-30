/**
 * Greens Designs — site settings and shared content
 * ------------------------------------------------------------------
 * Edit contact details, links and repeated text blocks here.
 * Every page loads this file first.
 */
window.SITE = {
  name: 'Greens Designs',
  owner: 'Islam Hesham',
  tagline: 'Architecture, interiors and landscape. Studio in Cairo, projects across five continents.',

  contact: {
    whatsapp: '201021400679',            // international format, digits only
    whatsappLabel: '+20 102 140 0679',
    email: 'greensdesign0@gmail.com',
    city: 'Cairo, Egypt',
  },

  social: [
    { label: 'Instagram', url: 'https://www.instagram.com/greens.designs/' },
    { label: 'Facebook', url: 'https://www.facebook.com/greensdesign0/' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/company/greensdesigns/' },
  ],

  nav: [
    { href: '/', label: 'Home', page: 'home' },
    { href: '/work', label: 'Work', page: 'work' },
    { href: '/designer', label: 'The Designer', page: 'designer' },
    { href: '/studio', label: 'Services & Process', page: 'studio' },
    { href: '/contact', label: 'Contact', page: 'contact' },
  ],

  /* Lead form → Google Form "Greens Designs — Project Enquiry" (account greensdesign0@gmail.com).
     Responses land in the Google Sheet "Greens Designs — Leads" and trigger an email alert.
     entries[] follows the order of the fields in the website form. */
  leadForm: {
    action: 'https://docs.google.com/forms/d/e/1FAIpQLScc1bz7F_eaj9wxXpheZu-CvtuwTKKzK_K7CzmVz-bOWczOZA/formResponse',
    entries: [
      'entry.1199684849', // Full name
      'entry.897171303',  // WhatsApp number
      'entry.1254446077', // Email
      'entry.242022781',  // Project location
      'entry.1703489917', // Project type
      'entry.1831303865', // Area (m²)
      'entry.979794564',  // Budget range
      'entry.970092293',  // Start time
      'entry.1204259183', // Message
    ],
    source: 'entry.1489443508', // UTM / referrer / page, filled automatically
  },

  cities: ['Cairo', 'Dubai', 'Riyadh', 'Jeddah', 'Kuwait', 'USA', 'Canada', 'Australia', 'Europe'],
  countries: ['Egypt', 'UAE', 'Saudi Arabia', 'Kuwait', 'USA', 'Canada', 'Australia', 'Europe'],
  introWords: ['CAIRO', 'DUBAI', 'RIYADH', 'KUWAIT', 'NEW YORK', 'TORONTO', 'FROM SKETCH TO SPACE'],

  services: [
    ['Architecture', 'Villas, compounds, hospitality and mixed-use, from massing to facades.'],
    ['Interior design', 'Homes and workplaces with a clear story, down to every material and light.'],
    ['Landscape', 'Gardens, pools and outdoor living that extend the architecture.'],
    ['3D visualization', 'Photo-real renders so you see the space before it is built.'],
    ['Drawings & permits', '2D, schematic and construction drawings ready for approval and site.'],
    ['Site supervision', 'Design follow-up on site so the result matches the vision.'],
  ],

  process: [
    ['Pre-concept', 'Listening, site visit and brief', 'We start by understanding how you live or work, the site, the budget and the story you want the space to tell.'],
    ['Concept', 'Mood, story and direction', 'A clear design idea with mood boards, materials and first sketches, so we agree on the direction early.'],
    ['2D drawings', 'Layouts that work', 'Detailed plans and space planning that make every square metre count.'],
    ['3D design', 'See it before it is built', 'Photo-real renders of every key space, refined with you until it feels right.'],
    ['Schematics', 'Details and documents', 'Schematic and construction drawings ready for approvals, contractors and site.'],
    ['Supervision', 'From drawings to reality', 'Design follow-up on site so the finished space matches the vision, detail by detail.'],
  ],

  faq: [
    ['Do you work with clients outside Egypt?', 'Yes. We design for clients in Egypt, Saudi Arabia, the UAE, Kuwait and further abroad. Remote projects run through video meetings, shared drawings and 3D reviews, so distance never slows the design down.'],
    ['What do I need to get started?', 'Just the basics: where the space is, its size, and what you want from it. Plans or photos help, but if you have none we can start with a site visit or measurements.'],
    ['Can you handle only part of the project?', 'Of course. Some clients want the full journey from concept to supervision, others only 3D design, drawings for permits, or a concept to give their contractor.'],
    ['Will I see the design before work starts?', 'Yes. You review photo-real 3D renders of every key space and we refine them with you until it feels right, before anything is built.'],
    ['How is the design fee calculated?', 'It depends on the size of the space and the stages you need. After a short call we send a clear proposal with the scope and fee, with no surprises later.'],
    ['Do you supervise the work on site?', 'Yes, where needed. Site supervision makes sure the finished space matches the design, detail by detail.'],
  ],
};
