export const studio = {
  name: 'Inkfolk',
  city: 'Sehore, Madhya Pradesh',
  street: '',
  phone: '+91 91741 77857',
instagram: 'https://www.instagram.com/__anonymous_0x',
  facebook: 'https://www.facebook.com/',
  get whatsapp() { return 'https://wa.me/' + this.phone.replace(/\D/g, ''); }
};

export const services = [
  {
    id: "banner",
    title: "Flex banners",
    group: "Outdoor",
    detail: "Front-lit flex, back-lit flex and outdoor hoardings for campaigns that need to read from a distance.",
    quoteDetails: "Send the finished width and height. Tell us whether the banner will hang outdoors or sit in a backlit frame.",
    pricing: "Printed by the square foot"
  },
  {
    id: "wedding",
    title: "Wedding invitations",
    group: "Cards",
    detail: "Wedding cards, save-the-dates, reception invitations and matching envelopes for your celebration.",
    quoteDetails: "Count one set per household. Include the main card, any ceremony inserts and the envelope you want priced together.",
    pricing: "Price per invitation set"
  },
  {
    id: "business",
    title: "Business & visiting cards",
    group: "Cards",
    detail: "Single- and double-sided visiting cards, appointment cards and thank-you inserts.",
    quoteDetails: "Choose one or two printed sides, then tell us your preferred paper thickness and finish.",
    pricing: "Ask for a 100-card pack price"
  },
  {
    id: "identity",
    title: "ID cards & lanyards",
    group: "Cards",
    detail: "Photo identity cards, badge holders, printed lanyards and name badges for schools, staff and events.",
    quoteDetails: "Share your badge count and say whether each person needs a holder, a lanyard or both.",
    pricing: "Per ID card, with accessories itemised"
  },
  {
    id: "cards",
    title: "Occasion & custom cards",
    group: "Cards",
    detail: "Birthday invitations, greeting cards, membership cards, loyalty cards and custom card formats.",
    quoteDetails: "Tell us the occasion, folded or flat format, and how many copies you need of each design.",
    pricing: "Priced per card design and quantity"
  },
  {
    id: "signage",
    title: "Shop signage",
    group: "Outdoor",
    detail: "Fascia boards, glow signs and directional signs designed around your storefront and viewing distance.",
    quoteDetails: "Send the storefront measurements and a photo of the mounting spot. Mention lighting and fitting if required.",
    pricing: "Quoted per finished sign"
  },
  {
    id: "vinyl",
    title: "Vinyl graphics",
    group: "Retail",
    detail: "Self-adhesive vinyl, glass frosting and window graphics for shopfronts, walls and counters.",
    quoteDetails: "Measure each glass panel or wall separately and tell us whether you want printed graphics or a frosted finish.",
    pricing: "Rate by covered area"
  },
  {
    id: "standee",
    title: "Roll-up standees",
    group: "Retail",
    detail: "Portable pull-up displays for product launches, reception areas and exhibition booths.",
    quoteDetails: "Mention the display width and whether you already own a roll-up base.",
    pricing: "Print refill or complete stand price"
  },
  {
    id: "backdrop",
    title: "Event backdrops",
    group: "Events",
    detail: "Stage graphics, welcome boards and photo walls sized to fit your venue.",
    quoteDetails: "Share the stage width, available height and a venue photo so we can plan the artwork around the space.",
    pricing: "Backdrop print and mounting quoted by size"
  },
  {
    id: "menus",
    title: "Restaurant menus",
    group: "Paper",
    detail: "Menu cards and takeaway menus with sections for dishes, prices and ordering details.",
    quoteDetails: "Count the pages, including the cover. Mention table use or takeaway and how many menus you need.",
    pricing: "Price per finished menu"
  },
  {
    id: "school",
    title: "School admission prints",
    group: "Education",
    detail: "Admission banners, prospectus sheets and student achievement posters with photo layouts.",
    quoteDetails: "For an admission drive, list handouts and banners separately. Include the class details and photographs to print.",
    pricing: "Handout batch or banner-area pricing"
  },
  {
    id: "certificates",
    title: "Certificates & citations",
    group: "Education",
    detail: "Personalised award certificates, participation sheets and school citations.",
    quoteDetails: "Tell us the sheet size, number of recipients and whether names come from a list or will be filled in by hand.",
    pricing: "Rate per personalised certificate"
  },
  {
    id: "posters",
    title: "Religious & event posters",
    group: "Events",
    detail: "Posters for kirtans, kathas, festivals and community programmes with space for dates and venue details.",
    quoteDetails: "Share the event date, venue and artwork size. Tell us where the posters will be displayed.",
    pricing: "Paper posters by quantity and flex by area"
  },
  {
    id: "cutouts",
    title: "Symbol & logo cutouts",
    group: "Display",
    detail: "Contour-cut symbols, campaign emblems and display logos shaped to your artwork.",
    quoteDetails: "Send the logo or symbol with its finished height. Mention whether it will hang, stand or mount on a wall.",
    pricing: "Per cutout, based on outline and backing"
  },
  {
    id: "flyers",
    title: "Pamphlets & handbills",
    group: "Paper",
    detail: "School notices, promotional flyers, newspaper-style handbills and local announcements.",
    quoteDetails: "Specify sheet size, one or two printed sides and the total copies needed for distribution.",
    pricing: "Batch price for your print run"
  },
  {
    id: "gifts",
    title: "Gift & presentation bags",
    group: "Gifts",
    detail: "Printed gift bags and keepsake bags for school ceremonies and community events.",
    quoteDetails: "Share the bag dimensions, artwork and how many sides need printing.",
    pricing: "Price per printed bag at your order quantity"
  },
  {
    id: "keyrings",
    title: "Photo keyrings",
    group: "Gifts",
    detail: "Personalised keyrings with a photograph, name or emblem for gifts and giveaways.",
    quoteDetails: "Tell us the shape, quantity and whether every keyring carries the same image or a different photograph.",
    pricing: "Per keyring, based on shape and personalisation"
  },
  {
    id: "stationery",
    title: "Paper & stationery",
    group: "Paper",
    detail: "Coordinated business cards, menus, flyers, brochures and letterheads for everyday use.",
    quoteDetails: "List the letterheads, brochures or inserts you need, with the size and run length for each item.",
    pricing: "Each stationery item priced separately"
  }
];
