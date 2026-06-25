// =============================================================
//  Waseem Multi Graphics — central site content / configuration
//  Edit the values here to update the whole website.
// =============================================================

export const site = {
  brand: "Waseem Multi Graphics",
  registeredName: "Waseemmultigraphics",
  brandLine: "Printing • Signage • CNC • Fabrication • Creative Works",
  tagline: "Creative Printing. Precision Fabrication. Professional Results.",

  // Contact details
  phones: ["+92-3337246432", "+92-3157246432"],
  whatsapp: "923337246432", // digits only, for wa.me links
  email: "waseemmultigraphics@gmail.com",
  address: "Dubai Market, Engro T-Chowk, Daharki",
  hours: "Monday to Sunday: 9:00 AM – 9:00 PM",
  website: "www.waseemmultigraphics.com",

  social: {
    facebook: "#",
    instagram: "#",
    tiktok: "#",
    youtube: "#",
  },
};

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.whatsapp}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industrial Solutions", href: "/industrial" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Request a Quote", href: "/quote" },
  { label: "Contact Us", href: "/contact" },
];

// --- Home: main specialities (icon is an emoji for now; swap for SVGs later) ---
export const specialities = [
  {
    icon: "🖨️",
    title: "Panaflex Printing",
    text: "Professional Panaflex banners, commercial advertisements, event backdrops, shop branding, promotional displays and outdoor marketing materials.",
  },
  {
    icon: "👕",
    title: "Screen Printing",
    text: "Customized screen printing for T-shirts, uniforms, safety jackets, bags, promotional items and commercial products.",
  },
  {
    icon: "🎨",
    title: "Sculpture and Artwork",
    text: "Customized sculptures, calligraphy, paintings, wall artwork, decorative pieces, commercial artwork and creative installations.",
  },
  {
    icon: "🏆",
    title: "Shields and Awards",
    text: "Customized shields, trophies, plaques, corporate awards, commemorative gifts, employee-recognition awards and event souvenirs.",
  },
  {
    icon: "🔠",
    title: "Corrugated Lettering",
    text: "Professional corrugated letters, raised wording, shop names, company branding, wall lettering and customized decorative signage.",
  },
  {
    icon: "⚙️",
    title: "Etching and Engraving",
    text: "Customized etching and engraving on stainless steel, brass, aluminium, metal, acrylic, wood and other suitable materials.",
  },
  {
    icon: "⚠️",
    title: "Reflective Signage",
    text: "Reflective safety boards, warning signs, road signs, directional signs, industrial identification boards and emergency-information signage.",
  },
  {
    icon: "🪵",
    title: "CNC Woodwork",
    text: "Precision CNC cutting, engraving, decorative wall panels, wooden nameplates, MDF designs, calligraphy panels and customized interior elements.",
  },
  {
    icon: "🔩",
    title: "Metal Fabrication",
    text: "Customized metal signs, frames, structures, stainless-steel letters, display stands, supports, brackets and other fabrication work.",
  },
];

// --- Home: complete services list ---
export const allServices = [
  "Graphic designing",
  "Panaflex printing",
  "Screen printing",
  "Vinyl printing and cutting",
  "Shop signboards",
  "Acrylic signage",
  "3D lettering",
  "Corrugated lettering",
  "Reflective signage",
  "CNC woodwork",
  "Metal fabrication",
  "Etching and engraving",
  "T-shirt printing",
  "Mug printing",
  "Business cards",
  "Letterheads",
  "Customized shields",
  "Corporate awards",
  "Paintings and artwork",
  "Installation services",
];

// --- Why choose us ---
export const whyChooseUs = [
  { title: "Complete Solutions", text: "We manage designing, printing, fabrication, finishing and installation." },
  { title: "Customized Products", text: "Every order can be customized according to the customer’s size, colour, material, design and budget." },
  { title: "Professional Quality", text: "We focus on clean printing, accurate cutting, durable fabrication and professional finishing." },
  { title: "Industrial Experience", text: "We understand the requirements of contractors, construction companies and industrial clients." },
  { title: "Modern Technology", text: "We use professional printing, screen-printing, CNC-cutting, engraving and fabrication techniques." },
  { title: "Competitive Pricing", text: "We provide practical and cost-effective solutions without compromising quality." },
  { title: "Timely Delivery", text: "We plan every project carefully to complete and deliver orders within the agreed time." },
  { title: "Installation Support", text: "Installation services can be provided for signboards, lettering, safety signs and fabricated products." },
];

// --- Working process ---
export const process = [
  { step: "1", title: "Share Your Requirement", text: "Send us your design, dimensions, reference image, required quantity and project location." },
  { step: "2", title: "Consultation and Quotation", text: "Our team reviews the requirement and recommends suitable materials, production methods and pricing." },
  { step: "3", title: "Design and Approval", text: "We prepare or review the design and receive customer approval before production." },
  { step: "4", title: "Production", text: "The approved design is printed, cut, engraved, fabricated or painted according to the project requirements." },
  { step: "5", title: "Quality Inspection", text: "The completed work is checked for dimensions, finishing, printing quality and overall appearance." },
  { step: "6", title: "Delivery and Installation", text: "The finished product is delivered or installed at the customer’s location where applicable." },
];

// --- Industries served ---
export const industries = [
  "Oil and gas contractors",
  "Energy-sector projects",
  "Construction companies",
  "Factories and industrial facilities",
  "Corporate offices",
  "Retail shops",
  "Restaurants and hotels",
  "Schools and universities",
  "Hospitals and clinics",
  "Government departments",
  "Event organizers",
  "Sports organizations",
  "Residential customers",
  "Artists and designers",
];

// --- Detailed services (Services page) ---
export const serviceDetails = [
  {
    id: "panaflex",
    title: "Panaflex and Large-Format Printing",
    intro: "High-quality Panaflex and large-format printing for indoor and outdoor advertising.",
    items: ["Commercial banners", "Shop advertisements", "Event backdrops", "Exhibition displays", "Promotional banners", "Product advertisements", "Birthday and wedding backdrops", "Construction-site banners", "Project boards", "Outdoor advertising materials"],
    note: "Designing and installation can also be provided.",
  },
  {
    id: "screen-printing",
    title: "Screen Printing",
    intro: "Customized screen-printing for individual, commercial, institutional and industrial requirements.",
    items: ["T-shirts", "Uniforms", "Safety jackets", "Workwear", "Fabric bags", "Promotional products", "Sportswear", "Event clothing", "Corporate apparel"],
    note: "Bulk orders can be produced according to approved designs and sizes.",
  },
  {
    id: "sculpture",
    title: "Sculpture, Calligraphy and Artwork",
    intro: "Customized artistic and decorative products for homes, offices, commercial spaces and events.",
    items: ["Customized sculptures", "Calligraphy artwork", "Religious and decorative wording", "Paintings", "Portraits", "Wall artwork", "Office artwork", "Commercial murals", "Decorative panels", "Interior art installations", "Customized artistic gifts"],
  },
  {
    id: "shields",
    title: "Customized Shields, Trophies and Awards",
    intro: "Customized awards for businesses, institutions, schools, sports events and official ceremonies.",
    items: ["Corporate shields", "Appreciation shields", "Employee-recognition awards", "Sports trophies", "Commemorative plaques", "Academic awards", "Event souvenirs", "Retirement shields", "Guest-of-honour awards", "Customized nameplates"],
    note: "Customer names, logos, dates and messages can be engraved or printed.",
  },
  {
    id: "corrugated",
    title: "Corrugated Lettering and Signage",
    intro: "Customized corrugated letters and raised wording for commercial and decorative applications.",
    items: ["Shop names", "Company names", "Office branding", "Reception walls", "Event stages", "Exhibition displays", "Building signage", "Decorative wall lettering", "Directional signage"],
    note: "Lettering can be customized in different sizes, colours, materials and finishes.",
  },
  {
    id: "etching",
    title: "Etching and Engraving",
    intro: "Professional etching and engraving for identification, branding and decorative purposes.",
    items: ["Stainless-steel plates", "Brass plates", "Aluminium plates", "Metal nameplates", "Acrylic signs", "Wooden plaques", "Equipment labels", "Office nameplates", "Door plates", "Awards and shields", "Company logos", "Decorative patterns"],
  },
  {
    id: "reflective",
    title: "Reflective Signage and Safety Boards",
    intro: "Reflective and high-visibility signs for roads, worksites, factories, warehouses and industrial facilities.",
    items: ["Warning signs", "Mandatory signs", "Prohibition signs", "Emergency signs", "Fire-safety signs", "Directional signs", "Road signs", "Parking signs", "Equipment-identification signs", "Hazard signs", "Site-safety boards", "Reflective vehicle markings"],
    note: "Signs can be produced according to required dimensions, materials and mounting systems.",
  },
  {
    id: "cnc",
    title: "CNC Woodwork",
    intro: "CNC cutting and engraving services for wood, MDF and other suitable materials.",
    items: ["MDF cutting", "Wooden engraving", "Decorative wall panels", "Calligraphy panels", "Wooden nameplates", "Furniture components", "Customized partitions", "Door designs", "Interior decoration", "Wooden shields", "Display panels", "Customized patterns"],
  },
  {
    id: "metalwork",
    title: "Metalwork and Fabrication",
    intro: "Customized metal fabrication for signage, commercial displays and contractor requirements.",
    items: ["Metal sign frames", "Stainless-steel lettering", "Aluminium lettering", "Metal nameplates", "Display stands", "Customized brackets", "Supports and frames", "Gates and grills", "Welding work", "Repair work", "Decorative metalwork", "Industrial signage structures"],
    note: "Every project is manufactured according to its dimensions, material and intended application.",
  },
  {
    id: "signboards",
    title: "Signboards and Commercial Signage",
    intro: "Design, manufacture and install professional signage for shops, offices and commercial properties.",
    items: ["Shop signboards", "Acrylic signs", "3D letters", "Stainless-steel letters", "Aluminium letters", "LED signs", "Illuminated signs", "Office signs", "Reception signs", "Building signs", "Directional signs", "Nameplates"],
  },
  {
    id: "tshirt-mug",
    title: "T-Shirt and Mug Printing",
    intro: "Customized products for businesses, events, gifts and personal use.",
    items: ["Customized T-shirts", "Corporate T-shirts", "Event T-shirts", "Sports shirts", "Printed mugs", "Photo mugs", "Logo mugs", "Gift mugs", "Promotional merchandise", "Customized souvenirs"],
  },
  {
    id: "stationery",
    title: "Business Printing and Stationery",
    intro: "Professional printing for businesses, offices, contractors and organizations.",
    items: ["Business cards", "Letterheads", "Envelopes", "Invoice books", "Receipt books", "Flyers", "Brochures", "Certificates", "Invitation cards", "ID cards", "Stickers", "Labels", "Product tags", "Office stationery"],
  },
  {
    id: "paintings",
    title: "Paintings and Decorative Work",
    intro: "Customized paintings and artistic work for residential, commercial and institutional spaces.",
    items: ["Canvas paintings", "Wall paintings", "Calligraphy", "Decorative artwork", "Customized portraits", "Office paintings", "Commercial murals", "Event artwork", "Art panels", "Customized gifts"],
  },
];

// --- Industrial solutions groups ---
export const industrialGroups = [
  {
    title: "Industrial Safety Signage",
    items: ["Danger signs", "Warning signs", "Mandatory signs", "Prohibition signs", "Emergency signs", "Fire-safety signs", "Electrical-hazard signs", "Personal protective equipment signs", "Restricted-area signs", "Assembly-point signs", "First-aid signs", "Directional signs"],
  },
  {
    title: "Contractor and Construction-Site Products",
    items: ["Contractor name boards", "Project information boards", "Construction-site signage", "Safety instruction boards", "Reflective warning signs", "Equipment labels", "Office cabin signs", "Worker ID cards", "Safety-jacket printing", "Helmet stickers", "Vehicle branding", "Site banners", "Directional signs", "Metal sign supports"],
  },
  {
    title: "Equipment and Facility Identification",
    items: ["Equipment nameplates", "Machine labels", "Pipeline identification labels", "Room-name plates", "Door signs", "Department signs", "Warehouse signs", "Parking signs", "Asset-identification plates", "Emergency-route signs"],
  },
  {
    title: "Corporate Branding",
    items: ["Company signboards", "Reception logos", "Office nameplates", "Employee ID cards", "Corporate uniforms", "Branded mugs", "Promotional products", "Event backdrops", "Corporate shields", "Recognition awards"],
  },
];

export const industrialEnquiry = [
  "Company name", "Project location", "Required product", "Quantity", "Dimensions",
  "Material specifications", "Installation requirements", "Required completion date",
  "Approved design or reference", "Site contact person",
];

// --- Portfolio categories ---
export const portfolio = [
  { title: "Panaflex Printing", text: "Commercial banners, promotional displays, event backdrops and outdoor advertisements." },
  { title: "Screen Printing", text: "Customized T-shirts, uniforms, safety jackets and promotional items." },
  { title: "Signboards", text: "Shop signs, office signs, acrylic boards, metal letters and illuminated signs." },
  { title: "Reflective Signs", text: "Safety boards, road signs, industrial warnings and directional signage." },
  { title: "Corrugated Lettering", text: "Raised letters, wall branding, company names and event displays." },
  { title: "Etching and Engraving", text: "Metal plates, equipment labels, office nameplates, plaques and customized products." },
  { title: "Shields and Awards", text: "Corporate shields, trophies, academic awards and commemorative plaques." },
  { title: "CNC Woodwork", text: "Decorative panels, nameplates, calligraphy, customized patterns and interior components." },
  { title: "Metal Fabrication", text: "Sign structures, frames, supports, display stands and customized metal products." },
  { title: "Customized Products", text: "T-shirts, mugs, gifts, stationery and promotional merchandise." },
  { title: "Paintings and Artwork", text: "Paintings, calligraphy, sculptures, wall art and decorative installations." },
  { title: "Industrial Projects", text: "Safety signs, contractor boards, equipment labels and site-branding solutions." },
];

// --- FAQ ---
export const faqs = [
  { q: "Do you provide customized designs?", a: "Yes. We can prepare a new design or work with a design supplied by the customer." },
  { q: "Can I send my design through WhatsApp?", a: "Yes. You can send your logo, dimensions, reference photograph or design through WhatsApp." },
  { q: "Do you accept bulk orders?", a: "Yes. We accept individual, commercial, institutional and bulk orders." },
  { q: "Do you provide installation services?", a: "Installation can be provided for signboards, lettering, reflective signs and other suitable products." },
  { q: "Can you manufacture industrial safety signs?", a: "Yes. We provide customized warning signs, directional signs, mandatory signs, reflective boards and equipment-identification signs." },
  { q: "Do you provide CNC cutting?", a: "Yes. We offer CNC cutting and engraving for wood, MDF and other suitable materials." },
  { q: "Do you provide metal fabrication?", a: "Yes. We manufacture customized metal frames, sign structures, letters, supports, display stands and other fabricated products." },
  { q: "Can you print company uniforms and safety jackets?", a: "Yes. We provide screen printing and customized branding for uniforms, T-shirts, workwear and safety jackets." },
  { q: "Can you make customized shields and trophies?", a: "Yes. We manufacture customized shields, trophies, plaques and awards for corporate, academic, sports and personal events." },
  { q: "How can I receive a quotation?", a: "Send us the required quantity, dimensions, material, design, project location and completion date through the quotation form or WhatsApp." },
  { q: "How long does an order take?", a: "Production time depends on the service, quantity, materials, design and installation requirements. A delivery schedule will be provided with the quotation." },
  { q: "Do you deliver products?", a: "Delivery can be arranged depending on the product type, quantity and customer location." },
];

// --- Testimonials ---
export const testimonials = [
  { quote: "Waseem Multi Graphics provided professional printing and completed our order within the agreed time.", author: "Customer Name — Company or City" },
  { quote: "The signboard quality and finishing were excellent. The team understood our requirements clearly.", author: "Customer Name — Business Name" },
  { quote: "We received customized safety signs and reflective boards according to our required dimensions.", author: "Customer Name — Contractor or Organization" },
];

// --- Quote form options ---
export const quoteServices = [
  "Panaflex printing", "Screen printing", "Signboard", "Corrugated lettering",
  "Reflective signage", "Etching or engraving", "Shield or trophy", "CNC woodwork",
  "Metal fabrication", "T-shirt printing", "Mug printing", "Business stationery",
  "Painting or artwork", "Other service",
];
