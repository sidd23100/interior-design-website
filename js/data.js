/* =========================================================
   ALL EDITABLE CONTENT LIVES HERE
   Business details, image URLs, services, projects, etc.
   ========================================================= */

const CONFIG = {
  name: "MARUTI INTERIORS",
  phoneDisplay: "+91 7302608011",
  phoneLink: "+917302608011",
  whatsapp: "917302608011",            // country code + number, digits only
  email: "contact.marutiinteriors@gmail.com",
  address: "India",
  servicesAreas : ["Gurgaon", "Noida", "Delhi"],
  hours: [["Monday to Saturday", "10:00 am to 7:00 pm"], ["Sunday", "By appointment"]],
  social: { Instagram: "https://www.instagram.com/", Pinterest: "https://www.pinterest.com/", LinkedIn: "https://www.linkedin.com/" },
  formEndpoint: ""                     // e.g. your Formspree URL. Empty = nothing is sent.
};

/* Static Unsplash URLs. Replace with your own project photography before launch. */
const IMAGES = {
  hero: { src: "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=2000&q=75", alt: "Living room with a brown sofa beside a wide glass window" },
  about1: { src: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1100&q=75", alt: "Living room with a marble fireplace, white sofas and dark wood shelving" },
  about2: { src: "https://images.unsplash.com/photo-1655265172625-6c9e0bfe6bb4?auto=format&fit=crop&w=700&q=75", alt: "Styled shelf holding books" },
  cta: { src: "https://images.unsplash.com/photo-1642976975710-1d8890dbf5ab?auto=format&fit=crop&w=2000&q=75", alt: "Furnished living room with a chandelier" }
};

const SERVICES = [
  {
    id: "residential", title: "Residential Interior Design", text: "Whole homes planned around how your family actually lives.", detail: "Layouts, materials, lighting, custom joinery and styling for apartments, villas and independent houses.",
    image: "https://images.unsplash.com/photo-1724582586529-62622e50c0b3?auto=format&fit=crop&w=1000&q=75", alt: "Modern living room with a large window"
  },
  {
    id: "commercial", title: "Commercial Interior Design", text: "Shops, lobbies, clinics and cafés that reflect your brand.", detail: "Customer flow, durable finishes and lighting, scheduled to limit disruption to your business.",
    image: "https://images.unsplash.com/photo-1758193783649-13371d7fb8dd?auto=format&fit=crop&w=1000&q=75", alt: "Hotel lobby with a reception desk and seating"
  },
  {
    id: "living", title: "Living Room Design", text: "A composed, comfortable room for company and quiet evenings.", detail: "Seating plans, media walls, storage, soft furnishings and layered lighting.",
    image: "https://images.unsplash.com/photo-1628744876497-eb30460be9f6?auto=format&fit=crop&w=1000&q=75", alt: "Two grey velvet sofas facing each other in a bright living room"
  },
  {
    id: "bedroom", title: "Bedroom Design", text: "Calm retreats with storage that disappears into the walls.", detail: "Headboard walls, wardrobes, window treatments and warm, dimmable light.",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=75", alt: "Bedroom with an upholstered bed and gold chandelier"
  },
  {
    id: "kitchen", title: "Modular Kitchen Design", text: "Efficient, good-looking kitchens built to take daily cooking.", detail: "Work-zone planning, moisture-resistant carcasses, quality hardware and appliance integration.",
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=75", alt: "White modern kitchen with a marble island"
  },
  {
    id: "office", title: "Office Interior Design", text: "Workplaces that support focus, meetings and growth.", detail: "Desk planning, acoustics, meeting rooms, cabling routes and brand details.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=75", alt: "Office corridor between glass-panelled rooms"
  },
  {
    id: "planning", title: "Space Planning & Consultation", text: "Clear direction before you spend on furniture or civil work.", detail: "A site visit, measured layout options and a prioritised plan you can execute with us or on your own.",
    image: "https://images.unsplash.com/photo-1655265172272-0073ac2feb41?auto=format&fit=crop&w=1000&q=75", alt: "Table arranged with books and fruit"
  },
  {
    id: "renovation", title: "Renovation & Remodeling", text: "Give a tired space a second life without starting over.", detail: "Condition survey, phased scope, contractor coordination and finishing.",
    image: "https://images.unsplash.com/photo-1666625376136-ab75a552015c?auto=format&fit=crop&w=1000&q=75", alt: "Hallway with a door and a chair"
  }
];

const FILTERS = ["All Projects", "Residential", "Commercial", "Living Rooms", "Bedrooms", "Kitchens"];

/* SAMPLE PROJECTS: stock photos and invented briefs. Replace with real work. */
const projects = [
  {
    id: 1, title: "The Fireside Residence", category: "Living Rooms", tags: ["Living Rooms", "Residential"], ratio: "4/5", area: "420 sq ft", timeline: "7 weeks",
    image: "https://images.unsplash.com/photo-1632829882891-5047ccc421bc?auto=format&fit=crop&w=1200&q=75", alt: "Furnished living room with a fireplace",
    description: "A family wanted one room for guests and homework alike. We centred the seating on the fireplace and hid storage along the side walls."
  },
  {
    id: 2, title: "Arched Calm Suite", category: "Bedrooms", tags: ["Bedrooms", "Residential"], ratio: "4/3", area: "260 sq ft", timeline: "5 weeks",
    image: "https://images.unsplash.com/photo-1766733041960-0de62f403e7b?auto=format&fit=crop&w=1200&q=75", alt: "Bedroom with an arched headboard and neutral decor",
    description: "An arched headboard anchors a tone-on-tone palette, with soft indirect light in place of a harsh ceiling fixture."
  },
  {
    id: 3, title: "Stone Island Kitchen", category: "Kitchens", tags: ["Kitchens", "Residential"], ratio: "1/1", area: "180 sq ft", timeline: "6 weeks",
    image: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=1200&q=75", alt: "Kitchen with grey cabinets, marble counters and light wood floor",
    description: "Grey cabinetry, pale stone and timber flooring, planned so two people can cook without crossing paths."
  },
  {
    id: 4, title: "Northlight Studio Office", category: "Commercial", tags: ["Commercial"], ratio: "4/3", area: "2,400 sq ft", timeline: "10 weeks",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=75", alt: "Office with tables and chairs",
    description: "An open workspace for a creative team, zoned with furniture and light so focus and collaboration can share one floor."
  },
  {
    id: 5, title: "Garden Dining Home", category: "Residential", tags: ["Residential"], ratio: "4/5", area: "1,850 sq ft", timeline: "14 weeks",
    image: "https://images.unsplash.com/photo-1773578978637-c9771e7a9913?auto=format&fit=crop&w=1200&q=75", alt: "Open dining and living area with large windows",
    description: "We joined dining and living into one daylight-filled space and repeated a single timber tone throughout."
  },
  {
    id: 6, title: "Quiet Texture Bedroom", category: "Bedrooms", tags: ["Bedrooms", "Residential"], ratio: "4/5", area: "210 sq ft", timeline: "4 weeks",
    image: "https://images.unsplash.com/photo-1757524808357-01d16abdb1b1?auto=format&fit=crop&w=1200&q=75", alt: "Bedroom with a large bed and textured wall",
    description: "A textured feature wall adds depth, so the rest of the room can stay deliberately simple."
  },
  {
    id: 7, title: "The Atrium Lobby", category: "Commercial", tags: ["Commercial"], ratio: "1/1", area: "3,100 sq ft", timeline: "16 weeks",
    image: "https://images.unsplash.com/photo-1759462692380-08be88ad26f1?auto=format&fit=crop&w=1200&q=75", alt: "Lobby with a sculptural staircase and seating",
    description: "A reception that makes the staircase its centrepiece, with low seating that keeps sightlines open."
  },
  {
    id: 8, title: "Sunlit Galley", category: "Kitchens", tags: ["Kitchens", "Residential"], ratio: "4/3", area: "140 sq ft", timeline: "5 weeks",
    image: "https://images.unsplash.com/photo-1617228069096-4638a7ffc906?auto=format&fit=crop&w=1200&q=75", alt: "Kitchen with an island and large window",
    description: "Full-height storage on one side freed the window wall and made a narrow kitchen feel generous."
  },
  {
    id: 9, title: "Hearth & Linen Lounge", category: "Living Rooms", tags: ["Living Rooms", "Residential"], ratio: "4/3", area: "350 sq ft", timeline: "6 weeks",
    image: "https://images.unsplash.com/photo-1649083048770-82e8ffd80431?auto=format&fit=crop&w=1200&q=75", alt: "Living room with a couch, armchair and fireplace",
    description: "Relaxed upholstery and a clear path around the hearth for a couple who host often."
  }
];

const HIGHLIGHTS = [
  ["Personalized Designs", "Drawn from your routines and taste, not a catalogue."],
  ["Quality Craftsmanship", "Vetted carpenters, painters and installers."],
  ["Functional Spaces", "Storage and movement are planned first."],
  ["Attention to Detail", "Edges, joints, switches and light are all specified."]
];

const PROCESS = [
  ["Initial Consultation", "We visit or call, listen to your needs and discuss budget and timing."],
  ["Concept & Planning", "Measured layouts, mood boards and a first cost estimate."],
  ["Design Presentation", "3D views, material samples and an itemised quote for your approval."],
  ["Execution & Installation", "We coordinate trades and share progress updates every week."],
  ["Final Handover", "A walkthrough, snag fixes, care notes and your finished space."]
];

const REASONS = [
  ["Customized Design Solutions", "Every plan starts from your floor plan and your habits."],
  ["Transparent Communication", "One point of contact and written updates at each stage."],
  ["Quality Materials", "Specifications and brands are listed before work begins."],
  ["Budget-Conscious Planning", "We show where to spend, where to save and why."],
  ["Creative Design Approach", "Fresh ideas that will still feel right in ten years."],
  ["Client-Focused Service", "Nothing is ordered until you have approved it."]
];

/* SAMPLE TESTIMONIALS: invented. Replace with genuine, permitted client reviews. */
const testimonials = [
  { name: "Priya S.", project: "3BHK apartment", rating: 5, text: "They listened carefully and gave us storage we didn't know was possible. The home looks calm even on busy days." },
  { name: "Rahul M.", project: "Office fit-out", rating: 5, text: "The plan was clear and the weekly updates meant no surprises. Our team settled in from day one." },
  { name: "Neha & Arjun K.", project: "Modular kitchen", rating: 4, text: "Thoughtful layout and neat finishing. One hardware delivery ran late, but they told us early and sorted it out." }
];
