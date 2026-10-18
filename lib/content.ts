export const contact = {
  phone: "+62 813 3831 4165",
  phoneHref: "tel:+6281338314165",
  email: "madewapoetrayana@gmail.com",
  address: "Jl Campuhan III, Singakerta, Ubud 80571, Gianyar, Bali",
  maps: "https://www.google.com/maps/search/?api=1&query=Dedeane+Ubud+Singakerta+Bali",
  whatsapp: "https://wa.me/6281338314165",
  instagram: "https://www.instagram.com/dedeane.ubud/",
  facebook: "https://www.facebook.com/people/dedeaneubud/100064077252877/",
};

export const bookLink = (topic = "a stay") =>
  `${contact.whatsapp}?text=${encodeURIComponent(
    `Hi Dedeane Ubud, I'd like to book ${topic}.`
  )}`;

export const nav = [
  { label: "About", href: "#about" },
  { label: "Experiences", href: "#experiences" },
  { label: "Rooms", href: "#rooms" },
  { label: "Retreat", href: "#retreat" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const heroSlides = [
  "/images/hero/DSC00044.webp",
  "/images/hero/DSC06021.webp",
  "/images/hero/DSC04221.webp",
];

export const mandala = [
  { name: "Nista Mandala", text: "Lobby, restaurant and lush gardens." },
  { name: "Madya Mandala", text: "Pool and 26 rooms: Jati Superior & Family Suites." },
  { name: "Utama Mandala", text: "House temple and wellness centre." },
];

export const stats = [
  { value: "26", label: "Rooms" },
  { value: "4.7", label: "Google Rating" },
  { value: "2", label: "Pools" },
];

export const experiences = [
  {
    title: "Yoga",
    text: "Sunlit sessions for all levels, with breathwork and meditation.",
    image: "/images/hero/DSC04195.webp",
  },
  {
    title: "Spa",
    text: "Balinese massage and aromatherapy with natural oils.",
    image: "/images/hero/DSC06169.webp",
  },
  {
    title: "Relax",
    text: "Poolside calm amid tropical greenery.",
    image: "/images/hero/DSC00057.webp",
  },
];

// Rooms 1–4 only exist at 600px wide, so the sharper 1024px photos lead the viewer
export const rooms = [
  { no: "Room 8", name: "King with Tropical Views", bed: "King bed", feature: "Patio", text: "King bed, patio and tropical outlook.", image: "/images/rooms/room-5.webp" },
  { no: "Room 9", name: "Twin with Garden View", bed: "Twin beds", feature: "Garden view", text: "Quiet twin room facing the garden.", image: "/images/rooms/room-6.webp" },
  { no: "Room 10", name: "Twin with Wooden Ceiling", bed: "Twin beds", feature: "Outdoor space", text: "Warm timber ceiling and outdoor space.", image: "/images/rooms/room-7.webp" },
  { no: "Room 11", name: "Twin with Poolside Patio", bed: "Twin beds", feature: "Poolside patio", text: "Modern twin with private poolside patio.", image: "/images/rooms/room-8.webp" },
  { no: "Room 12", name: "Twin with Garden Terrace", bed: "Twin beds", feature: "Garden terrace", text: "Garden terrace, air-con, pool access.", image: "/images/rooms/room-9.webp" },
  { no: "Room 13", name: "Double with Patterned Wall", bed: "Double bed", feature: "Decorative floor", text: "Patterned wall and decorative floor.", image: "/images/rooms/room-10.webp" },
  { no: "Room 14", name: "Double with Garden Patio", bed: "Double bed", feature: "Garden patio", text: "Welcoming patio over a tended garden.", image: "/images/rooms/room-11.webp" },
  { no: "Room 15", name: "Double with Timber Decor", bed: "Double bed", feature: "Garden plants", text: "Timber furniture and potted greenery.", image: "/images/rooms/room-12.webp" },
  { no: "Room 16", name: "Twin with Outdoor Seating", bed: "Twin beds", feature: "Porch seating", text: "Wooden benches and a peaceful porch.", image: "/images/rooms/room-13.webp" },
  { no: "Room 17", name: "Modern Double with Fish Pond", bed: "Double bed", feature: "Private patio", text: "Private patio with fish pond and garden.", image: "/images/rooms/room-14.webp" },
  { no: "Room 18", name: "Modern Double with Patio", bed: "Double bed", feature: "Private patio", text: "Cosy décor and a minimalist bathroom.", image: "/images/rooms/room-15.webp" },
  { no: "Room 20", name: "Double with Rustic Bath", bed: "Double bed", feature: "Rustic bathroom", text: "Warm lighting and rustic concrete finish.", image: "/images/rooms/room-17.webp" },
  { no: "Deluxe", name: "Double with Terrace", bed: "Double bed", feature: "Private terrace", text: "Natural textures, warm light, private terrace.", image: "/images/rooms/room-1.webp" },
  { no: "Deluxe", name: "Twin with Terrace", bed: "Twin beds", feature: "Near the pool", text: "Two beds, patio doors, steps from the pool.", image: "/images/rooms/room-2.webp" },
  { no: "Artisan Suite", name: "Black & White King", bed: "King bed", feature: "Feature wall", text: "King bed beneath a patterned feature wall.", image: "/images/rooms/room-3.webp" },
  { no: "Poolside", name: "Double by the Pool", bed: "Double bed", feature: "Pool access", text: "Bright double opening onto the garden pool.", image: "/images/rooms/room-4.webp" },
];

export const retreat = {
  image: "/images/gallery/DSC00028.webp",
  price: "$799",
  facts: ["7 nights", "10 guests max", "Starts every 2 weeks"],
  includes: [
    "Daily Yoga & Fitness",
    "Spa & Healing",
    "Farm-to-Table Meals",
    "Cultural Immersion",
    "Boutique Rooms",
    "Airport Transfers",
    "Custom Wellness Plan",
    "Expert Facilitators",
    "Temple Ceremonies",
  ],
};

export const reviews = [
  { name: "Anastasiia Datsenko", text: "I liked it so much that I decided to stay the whole month. Really cozy, just like home!" },
  { name: "Emiliya Skif", text: "All 5 stars. Two pools, healthy vegan meals and professional yoga teachers. We will miss this place." },
  { name: "BOHANTO", text: "Very good, clean and modern hotel. We booked 2 nights and ended up staying 6!" },
  { name: "Matha Averna", text: "A beautiful experience in nature, in a family temple. The owner and staff are really kind people." },
  { name: "Wolf Roodsant", text: "Really chill place. Rooms are all new, with cleaning and breakfast every day." },
  { name: "Oleg Shabalin", text: "The hotel is wonderful, I recommend it! Magical, cozy!" },
];

// 1 title tile + 1 large + 7 small = 3 full rows on desktop; the last two hide on phones
export const gallery = [
  { src: "/images/hero/DSC00044.webp", alt: "Garden pool and lounge terrace at Dedeane Ubud", big: true },
  { src: "/images/gallery/DSC00002-1.webp", alt: "Morning yoga class in the studio" },
  { src: "/images/gallery/DSC00003.webp", alt: "Beach yoga session at sunrise" },
  { src: "/images/gallery/DSC00078-1.webp", alt: "Sound healing circle beneath the lotus mural" },
  { src: "/images/rooms/room-10.webp", alt: "Double room with patterned feature wall" },
  { src: "/images/gallery/DSC00114.webp", alt: "Live music during a retreat evening" },
  { src: "/images/gallery/DSC00014-1.webp", alt: "Retreat guests gathered on the terrace", mobileHidden: true },
  { src: "/images/gallery/DSC00037.webp", alt: "Guests sharing a meal together", mobileHidden: true },
];
