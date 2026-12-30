/**
 * All mock content for Daffodil Bakery lives here.
 * To swap photos, replace the files in /public/images (same filenames),
 * or point `image` / `gallery` at new paths.
 */

export type CategoryId =
  | "cakes"
  | "cupcakes"
  | "breads"
  | "pastries"
  | "cookies"
  | "donuts";

export type Tone = "daffodil" | "strawberry" | "pistachio" | "lavender";

export type Category = {
  id: CategoryId;
  name: string;
  blurb: string;
  image: string;
  tone: Tone;
};

export type SizeOption = { label: string; multiplier: number };

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: CategoryId;
  price: number;
  description: string;
  image: string;
  gallery?: string[];
  sizes: SizeOption[];
  flavors?: string[];
  allowMessage?: boolean;
  eggless: boolean;
  bestseller?: boolean;
  bakedAt?: string;
  rating: number;
  reviewCount: number;
  tags: string[];
};

export const toneClasses: Record<
  Tone,
  { bg: string; soft: string; text: string }
> = {
  daffodil: {
    bg: "bg-daffodil",
    soft: "bg-daffodil/25",
    text: "text-chocolate",
  },
  strawberry: {
    bg: "bg-strawberry",
    soft: "bg-strawberry/20",
    text: "text-chocolate",
  },
  pistachio: {
    bg: "bg-pistachio",
    soft: "bg-pistachio/25",
    text: "text-chocolate",
  },
  lavender: {
    bg: "bg-lavender",
    soft: "bg-lavender/25",
    text: "text-chocolate",
  },
};

const img = (name: string) => `/images/products/${name}.png`;

export const categories: Category[] = [
  {
    id: "cakes",
    name: "Cakes",
    blurb: "Celebration-ready",
    image: img("strawberry-rose-cake"),
    tone: "daffodil",
  },
  {
    id: "cupcakes",
    name: "Cupcakes",
    blurb: "Little joys",
    image: img("pistachio-rose-cupcakes"),
    tone: "strawberry",
  },
  {
    id: "breads",
    name: "Breads",
    blurb: "Slow-fermented",
    image: img("sourdough-loaf"),
    tone: "pistachio",
  },
  {
    id: "pastries",
    name: "Pastries",
    blurb: "Flaky & buttery",
    image: img("butter-croissant"),
    tone: "lavender",
  },
  {
    id: "cookies",
    name: "Cookies",
    blurb: "Dunk-worthy",
    image: img("chocolate-chunk-cookies"),
    tone: "daffodil",
  },
  {
    id: "donuts",
    name: "Donuts",
    blurb: "Glazed daily",
    image: img("strawberry-sprinkle-donut"),
    tone: "strawberry",
  },
];

const cakeSizes: SizeOption[] = [
  { label: "0.5 kg", multiplier: 1 },
  { label: "1 kg", multiplier: 1.9 },
  { label: "1.5 kg", multiplier: 2.75 },
];
const cupcakeSizes: SizeOption[] = [
  { label: "Box of 4", multiplier: 0.7 },
  { label: "Box of 6", multiplier: 1 },
  { label: "Box of 12", multiplier: 1.9 },
];
const breadSizes: SizeOption[] = [
  { label: "400 g", multiplier: 1 },
  { label: "800 g", multiplier: 1.8 },
];
const pastrySizes: SizeOption[] = [
  { label: "Single", multiplier: 1 },
  { label: "Pack of 4", multiplier: 3.6 },
];
const cookieSizes: SizeOption[] = [
  { label: "Box of 6", multiplier: 1 },
  { label: "Box of 12", multiplier: 1.85 },
];
const donutSizes: SizeOption[] = [
  { label: "Single", multiplier: 1 },
  { label: "Box of 6", multiplier: 5.4 },
];

export const products: Product[] = [
  {
    id: "p01",
    slug: "daffodil-lemon-drizzle-cake",
    name: "Daffodil Lemon Drizzle Cake",
    category: "cakes",
    price: 899,
    description:
      "Our signature: three layers of zesty lemon sponge soaked in citrus syrup, finished with a glossy drizzle and candied lemon slices. Bright, tangy and impossibly soft.",
    image: img("lemon-drizzle-cake"),
    sizes: cakeSizes,
    flavors: ["Classic Lemon", "Lemon & Blueberry", "Lemon & Elderflower"],
    allowMessage: true,
    eggless: true,
    bestseller: true,
    bakedAt: "7:00 AM",
    rating: 4.9,
    reviewCount: 412,
    tags: ["signature", "citrus"],
  },
  {
    id: "p02",
    slug: "belgian-chocolate-truffle-cake",
    name: "Belgian Chocolate Truffle Cake",
    category: "cakes",
    price: 1099,
    description:
      "Dark Belgian chocolate sponge layered with silky truffle ganache, finished with chocolate curls and a whisper of gold leaf. For people who mean it about chocolate.",
    image: img("chocolate-truffle-cake"),
    sizes: cakeSizes,
    flavors: ["Dark Truffle", "Hazelnut Praline", "Salted Caramel"],
    allowMessage: true,
    eggless: false,
    bestseller: true,
    rating: 4.9,
    reviewCount: 538,
    tags: ["chocolate"],
  },
  {
    id: "p03",
    slug: "strawberry-rose-cream-cake",
    name: "Strawberry Rose Cream Cake",
    category: "cakes",
    price: 1199,
    description:
      "Vanilla chiffon with fresh Mahabaleshwar strawberries, rose-scented whipped cream and dried rose petals. Light as a spring afternoon.",
    image: img("strawberry-rose-cake"),
    sizes: cakeSizes,
    flavors: ["Strawberry Rose", "Strawberry Vanilla"],
    allowMessage: true,
    eggless: true,
    rating: 4.8,
    reviewCount: 221,
    tags: ["fruit", "floral"],
  },
  {
    id: "p04",
    slug: "red-velvet-cupcakes",
    name: "Red Velvet Cupcakes",
    category: "cupcakes",
    price: 540,
    description:
      "Cocoa-kissed red velvet cupcakes crowned with a tall swirl of tangy cream cheese frosting and velvet crumbs.",
    image: img("red-velvet-cupcakes"),
    sizes: cupcakeSizes,
    eggless: false,
    bestseller: true,
    rating: 4.8,
    reviewCount: 307,
    tags: ["classic"],
  },
  {
    id: "p05",
    slug: "pistachio-rose-cupcakes",
    name: "Pistachio Rose Cupcakes",
    category: "cupcakes",
    price: 620,
    description:
      "Nutty pistachio sponge with pistachio buttercream, crushed Iranian pistachios and a scatter of rose petals.",
    image: img("pistachio-rose-cupcakes"),
    sizes: cupcakeSizes,
    eggless: true,
    bestseller: true,
    bakedAt: "8:30 AM",
    rating: 4.9,
    reviewCount: 189,
    tags: ["nutty", "floral"],
  },
  {
    id: "p06",
    slug: "lavender-honey-cupcakes",
    name: "Lavender Honey Cupcakes",
    category: "cupcakes",
    price: 580,
    description:
      "Honey sponge infused with culinary lavender, topped with lilac buttercream and a golden honey drizzle.",
    image: img("lavender-honey-cupcakes"),
    sizes: cupcakeSizes,
    eggless: false,
    rating: 4.7,
    reviewCount: 96,
    tags: ["floral"],
  },
  {
    id: "p07",
    slug: "sourdough-country-loaf",
    name: "Sourdough Country Loaf",
    category: "breads",
    price: 260,
    description:
      "Naturally leavened with our 9-year-old starter and fermented for 36 hours. Crackly crust, open custardy crumb.",
    image: img("sourdough-loaf"),
    sizes: breadSizes,
    eggless: true,
    bestseller: true,
    bakedAt: "6:00 AM",
    rating: 4.9,
    reviewCount: 344,
    tags: ["vegan"],
  },
  {
    id: "p08",
    slug: "multigrain-seeded-loaf",
    name: "Multigrain Seeded Loaf",
    category: "breads",
    price: 220,
    description:
      "Whole wheat, ragi and oats with a generous crust of sunflower, pumpkin and sesame seeds. Brilliant for toast.",
    image: img("multigrain-loaf"),
    sizes: breadSizes,
    eggless: true,
    bakedAt: "6:30 AM",
    rating: 4.7,
    reviewCount: 158,
    tags: ["wholegrain", "vegan"],
  },
  {
    id: "p09",
    slug: "garlic-herb-focaccia",
    name: "Garlic Herb Focaccia",
    category: "breads",
    price: 240,
    description:
      "Pillowy olive-oil focaccia dimpled with roasted garlic, rosemary and blistered cherry tomatoes.",
    image: img("garlic-focaccia"),
    sizes: breadSizes,
    flavors: [
      "Garlic & Rosemary",
      "Cherry Tomato & Olive",
      "Jalapeño & Cheese",
    ],
    eggless: true,
    bakedAt: "7:30 AM",
    rating: 4.8,
    reviewCount: 132,
    tags: ["savoury"],
  },
  {
    id: "p10",
    slug: "butter-croissant",
    name: "Butter Croissant",
    category: "pastries",
    price: 120,
    description:
      "Laminated over three days with French-style cultured butter for 27 shattering, honeycomb layers.",
    image: img("butter-croissant"),
    sizes: pastrySizes,
    flavors: ["Classic Butter", "Almond", "Chocolate"],
    eggless: false,
    bestseller: true,
    bakedAt: "6:45 AM",
    rating: 4.9,
    reviewCount: 621,
    tags: ["breakfast"],
  },
  {
    id: "p11",
    slug: "mango-cream-danish",
    name: "Mango Cream Danish",
    category: "pastries",
    price: 160,
    description:
      "Flaky danish with vanilla bean custard and juicy Alphonso mango, glazed and dusted with sugar.",
    image: img("mango-danish"),
    sizes: pastrySizes,
    eggless: false,
    bakedAt: "8:00 AM",
    rating: 4.7,
    reviewCount: 88,
    tags: ["fruit"],
  },
  {
    id: "p12",
    slug: "pistachio-eclair",
    name: "Pistachio Éclair",
    category: "pastries",
    price: 180,
    description:
      "Crisp choux filled with pistachio crème pâtissière, glazed pale green and finished with edible flowers.",
    image: img("pistachio-eclair"),
    sizes: pastrySizes,
    eggless: false,
    rating: 4.8,
    reviewCount: 104,
    tags: ["nutty"],
  },
  {
    id: "p13",
    slug: "double-chocolate-chunk-cookies",
    name: "Double Chocolate Chunk Cookies",
    category: "cookies",
    price: 360,
    description:
      "Brown-butter dough loaded with 54% dark chocolate chunks and finished with flaky sea salt. Crisp edges, gooey middle.",
    image: img("chocolate-chunk-cookies"),
    sizes: cookieSizes,
    eggless: false,
    bestseller: true,
    rating: 4.9,
    reviewCount: 402,
    tags: ["chocolate"],
  },
  {
    id: "p14",
    slug: "cardamom-nankhatai",
    name: "Cardamom Nankhatai",
    category: "cookies",
    price: 280,
    description:
      "Melt-in-the-mouth ghee shortbread with green cardamom, saffron and pistachio slivers. Just like Nani made.",
    image: img("nankhatai"),
    sizes: cookieSizes,
    eggless: true,
    bakedAt: "9:00 AM",
    rating: 4.8,
    reviewCount: 176,
    tags: ["traditional"],
  },
  {
    id: "p15",
    slug: "oatmeal-raisin-cookies",
    name: "Oatmeal Raisin Cookies",
    category: "cookies",
    price: 320,
    description:
      "Chewy rolled-oat cookies with plump raisins, cinnamon and a touch of jaggery.",
    image: img("oatmeal-raisin-cookies"),
    sizes: cookieSizes,
    eggless: true,
    rating: 4.6,
    reviewCount: 73,
    tags: ["wholegrain"],
  },
  {
    id: "p16",
    slug: "strawberry-sprinkle-donut",
    name: "Strawberry Sprinkle Donut",
    category: "donuts",
    price: 110,
    description:
      "Fluffy brioche donut dipped in real strawberry glaze and showered with rainbow sprinkles.",
    image: img("strawberry-sprinkle-donut"),
    sizes: donutSizes,
    eggless: false,
    bakedAt: "9:30 AM",
    rating: 4.7,
    reviewCount: 145,
    tags: ["kids favourite"],
  },
  {
    id: "p17",
    slug: "salted-caramel-donut",
    name: "Salted Caramel Donut",
    category: "donuts",
    price: 130,
    description:
      "Brioche donut glazed in slow-cooked salted caramel with a crunch of sea salt crystals.",
    image: img("salted-caramel-donut"),
    sizes: donutSizes,
    eggless: false,
    bestseller: true,
    rating: 4.8,
    reviewCount: 233,
    tags: ["caramel"],
  },
  {
    id: "p18",
    slug: "biscoff-filled-donut",
    name: "Biscoff Filled Donut",
    category: "donuts",
    price: 150,
    description:
      "Sugar-rolled brioche donut piped full of Biscoff cookie-butter cream and topped with crushed speculoos.",
    image: img("biscoff-donut"),
    sizes: donutSizes,
    eggless: true,
    rating: 4.9,
    reviewCount: 198,
    tags: ["filled"],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getCategory(id: CategoryId) {
  return categories.find((c) => c.id === id)!;
}

export const reviews = [
  {
    name: "Ananya Rao",
    location: "Indiranagar",
    rating: 5,
    text: "The lemon drizzle cake was the star of my mother’s 60th. Everyone asked where it was from — and it was eggless, which nobody could tell!",
    tone: "daffodil" as Tone,
  },
  {
    name: "Rohan Mehta",
    location: "Koramangala",
    rating: 5,
    text: "Best croissant in Panchkula, full stop. I’ve been coming every Saturday for two years and it has never once been anything less than perfect.",
    tone: "strawberry" as Tone,
  },
  {
    name: "Priya Iyer",
    location: "Jayanagar",
    rating: 5,
    text: "Designed a lavender two-tier cake for my daughter online. The preview matched what arrived almost exactly. Delivery was right on time.",
    tone: "lavender" as Tone,
  },
  {
    name: "Kabir Singh",
    location: "HSR Layout",
    rating: 4,
    text: "That sourdough has ruined supermarket bread for me forever. The focaccia is dangerously good too.",
    tone: "pistachio" as Tone,
  },
  {
    name: "Meera Krishnan",
    location: "Whitefield",
    rating: 5,
    text: "The nankhatai taste exactly like my grandmother’s. Ordered three boxes for Diwali gifting and everyone loved them.",
    tone: "daffodil" as Tone,
  },
  {
    name: "Arjun Nair",
    location: "Malleshwaram",
    rating: 5,
    text: "Biscoff donut. That’s it, that’s the review. Also the staff are lovely and always remember my order.",
    tone: "strawberry" as Tone,
  },
];

export const galleryPosts = [
  {
    image: img("strawberry-sprinkle-donut"),
    alt: "Pink strawberry sprinkle donuts",
    likes: 1284,
  },
  {
    image: "/images/bakery-interior.png",
    alt: "Inside the Daffodil Bakery shop",
    likes: 2310,
  },
  {
    image: img("pistachio-eclair"),
    alt: "Row of pistachio éclairs",
    likes: 978,
  },
  {
    image: img("lemon-drizzle-cake"),
    alt: "Lemon drizzle cake with candied lemons",
    likes: 1876,
  },
  {
    image: img("butter-croissant"),
    alt: "Golden butter croissants",
    likes: 1542,
  },
  {
    image: img("lavender-honey-cupcakes"),
    alt: "Lavender honey cupcakes",
    likes: 864,
  },
  {
    image: img("garlic-focaccia"),
    alt: "Garlic herb focaccia in a tray",
    likes: 731,
  },
  {
    image: img("chocolate-truffle-cake"),
    alt: "Sliced chocolate truffle cake",
    likes: 2045,
  },
];

export const timeSlots = [
  "9 – 11 AM",
  "11 AM – 1 PM",
  "1 – 3 PM",
  "3 – 5 PM",
  "5 – 7 PM",
  "7 – 9 PM",
];

export const openingHours = [
  { days: "Monday – Friday", hours: "7:00 AM – 9:00 PM" },
  { days: "Saturday", hours: "7:00 AM – 10:00 PM" },
  { days: "Sunday", hours: "8:00 AM – 8:00 PM" },
];

export const contactInfo = {
  phone: "+91 97299 07448",
  phoneHref: "tel:+919729907448",
  whatsapp:
    "https://wa.me/919729907448?text=Hi%20Daffodil%20Bakery!%20I%27d%20like%20to%20place%20an%20order.",
  email: "hello@daffodilbakery.in",
  address: "Shop No.2, Eco city, Panchkula (HR)",
  mapsHref: "https://maps.google.com/?q=eco+city+Panchkula+Haryana",
};

export const DELIVERY_FEE = 49;
export const FREE_DELIVERY_ABOVE = 999;

/* Custom cake builder options */
export const cakeBuilder = {
  sizes: [
    {
      id: "half",
      label: "0.5 kg",
      serves: "Serves 4–6",
      price: 799,
      tiers: 1,
      scale: 0.78,
    },
    {
      id: "one",
      label: "1 kg",
      serves: "Serves 8–10",
      price: 1399,
      tiers: 1,
      scale: 0.9,
    },
    {
      id: "oneHalf",
      label: "1.5 kg",
      serves: "Serves 12–15",
      price: 1999,
      tiers: 1,
      scale: 1,
    },
    {
      id: "two",
      label: "2 kg two-tier",
      serves: "Serves 18–22",
      price: 2799,
      tiers: 2,
      scale: 1,
    },
  ],
  flavors: [
    { id: "vanilla", label: "Vanilla Bean", extra: 0, sponge: "#F6E2B3" },
    {
      id: "chocolate",
      label: "Belgian Chocolate",
      extra: 150,
      sponge: "#5A3324",
    },
    { id: "redvelvet", label: "Red Velvet", extra: 200, sponge: "#A8323E" },
    { id: "lemon", label: "Lemon Drizzle", extra: 100, sponge: "#F7DD7A" },
    { id: "pistachio", label: "Pistachio", extra: 250, sponge: "#C5DDA4" },
    { id: "blackforest", label: "Black Forest", extra: 150, sponge: "#4A2A22" },
  ],
  frostings: [
    {
      id: "buttercream",
      label: "Swiss Buttercream",
      extra: 0,
      note: "Smooth & silky",
    },
    { id: "whipped", label: "Whipped Cream", extra: 0, note: "Light & airy" },
    {
      id: "creamcheese",
      label: "Cream Cheese",
      extra: 150,
      note: "Tangy & rich",
    },
    {
      id: "ganache",
      label: "Chocolate Ganache",
      extra: 200,
      note: "Glossy & decadent",
    },
    { id: "fondant", label: "Fondant", extra: 350, note: "Sculpted finish" },
  ],
  colors: [
    { id: "daffodil", label: "Daffodil Yellow", value: "#FFC928" },
    { id: "strawberry", label: "Strawberry Pink", value: "#FF5C8A" },
    { id: "pistachio", label: "Pistachio Green", value: "#8BC98B" },
    { id: "lavender", label: "Lavender", value: "#B69CFF" },
    { id: "cream", label: "Vanilla Cream", value: "#FFF3D6" },
    { id: "chocolate", label: "Chocolate", value: "#3E2418" },
  ],
  egglessExtra: 100,
  messageMaxLength: 30,
};
