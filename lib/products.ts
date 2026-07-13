export type Category = "boys" | "girls";

export type Product = {
  id: string;
  name: string;
  category: Category;
  subcategory: string;
  image: string;
  color: string;
  sizes: string;
  description: string;
};

export const categories: { id: Category; label: string }[] = [
  { id: "boys", label: "Boys" },
  { id: "girls", label: "Girls" },
];

export const subcategoriesByCategory: Record<Category, string[]> = {
  boys: ["Co-ord Sets", "T-Shirts", "Sweatshirts"],
  girls: ["Frocks & Dresses", "Pinafore Sets"],
};

export const products: Product[] = [
  // Boys — Co-ord Sets
  {
    id: "coord-coral-freespace",
    name: "Free Space Co-ord Set",
    category: "boys",
    subcategory: "Co-ord Sets",
    image: "/images/coord-coral-freespace.jpg",
    color: "Coral",
    sizes: "2–8 yrs",
    description: "Astronaut-print tee and shorts set in coral cotton.",
  },
  {
    id: "coord-yellow-cooldudes",
    name: "Cool Dudes Co-ord Set",
    category: "boys",
    subcategory: "Co-ord Sets",
    image: "/images/coord-yellow-cooldudes.jpg",
    color: "Yellow",
    sizes: "2–8 yrs",
    description: "Monster-gang print tee and shorts set in sunny yellow.",
  },
  {
    id: "coord-green-skaterrobot",
    name: "Skater Robot Co-ord Set",
    category: "boys",
    subcategory: "Co-ord Sets",
    image: "/images/coord-green-skaterrobot.jpg",
    color: "Green",
    sizes: "2–8 yrs",
    description: "Skater-robot graphic tee and shorts set in fresh green.",
  },
  {
    id: "coord-blue-boyswillbeboys",
    name: "Boys Will Be Boys Co-ord Set",
    category: "boys",
    subcategory: "Co-ord Sets",
    image: "/images/coord-blue-boyswillbeboys.jpg",
    color: "Blue",
    sizes: "2–8 yrs",
    description: "Skateboard graphic tee and shorts set in sky blue.",
  },
  {
    id: "coord-black-monstersparty",
    name: "Monsters Party Co-ord Set",
    category: "boys",
    subcategory: "Co-ord Sets",
    image: "/images/coord-black-monstersparty.jpg",
    color: "Black",
    sizes: "2–8 yrs",
    description: "Playful monster-print tee and shorts set in classic black.",
  },

  // Boys — T-Shirts
  {
    id: "tee-purple-armoredbear",
    name: "Armored Bear Tee",
    category: "boys",
    subcategory: "T-Shirts",
    image: "/images/tee-purple-armoredbear.jpg",
    color: "Purple",
    sizes: "2–8 yrs",
    description: "Half-astronaut half-bear graphic tee in deep purple.",
  },
  {
    id: "tee-peach-teddybouquet",
    name: "Teddy Bouquet Tee",
    category: "boys",
    subcategory: "T-Shirts",
    image: "/images/tee-peach-teddybouquet.jpg",
    color: "Peach",
    sizes: "2–8 yrs",
    description: "Bear-with-flowers appliqué tee in soft peach cotton.",
  },
  {
    id: "tee-orange-strawberrybunny",
    name: "Strawberry Bunny Tee",
    category: "boys",
    subcategory: "T-Shirts",
    image: "/images/tee-orange-strawberrybunny.jpg",
    color: "Orange",
    sizes: "2–8 yrs",
    description: "Bunny-in-a-strawberry print tee in bright orange.",
  },
  {
    id: "tee-lilac-teddybouquet",
    name: "Teddy Bouquet Tee",
    category: "boys",
    subcategory: "T-Shirts",
    image: "/images/tee-lilac-teddybouquet.jpg",
    color: "Lilac",
    sizes: "2–8 yrs",
    description: "Bear-with-flowers appliqué tee in pale lilac.",
  },
  {
    id: "tee-mint-teddybouquet",
    name: "Teddy Bouquet Tee",
    category: "boys",
    subcategory: "T-Shirts",
    image: "/images/tee-mint-teddybouquet.jpg",
    color: "Mint",
    sizes: "2–8 yrs",
    description: "Bear-with-flowers appliqué tee in fresh mint.",
  },
  {
    id: "tee-lavender-teddybouquet",
    name: "Teddy Bouquet Tee",
    category: "boys",
    subcategory: "T-Shirts",
    image: "/images/tee-lavender-teddybouquet.jpg",
    color: "Lavender",
    sizes: "2–8 yrs",
    description: "Bear-with-flowers appliqué tee in gentle lavender.",
  },

  // Boys — Sweatshirts
  {
    id: "sweatshirt-skyblue-panda",
    name: "Little Rascal Sweatshirt",
    category: "boys",
    subcategory: "Sweatshirts",
    image: "/images/sweatshirt-skyblue-panda.jpg",
    color: "Sky Blue",
    sizes: "3–10 yrs",
    description: "Cozy fleece sweatshirt with a masked-bandit patch, sky blue.",
  },
  {
    id: "sweatshirt-pink-panda",
    name: "Little Rascal Sweatshirt",
    category: "boys",
    subcategory: "Sweatshirts",
    image: "/images/sweatshirt-pink-panda.jpg",
    color: "Pink",
    sizes: "3–10 yrs",
    description: "Cozy fleece sweatshirt with a masked-bandit patch, dusty pink.",
  },
  {
    id: "sweatshirt-beige-panda",
    name: "Little Rascal Sweatshirt",
    category: "boys",
    subcategory: "Sweatshirts",
    image: "/images/sweatshirt-beige-panda.jpg",
    color: "Beige",
    sizes: "3–10 yrs",
    description: "Cozy fleece sweatshirt with a masked-bandit patch, warm beige.",
  },
  {
    id: "sweatshirt-lightblue-panda",
    name: "Little Rascal Sweatshirt",
    category: "boys",
    subcategory: "Sweatshirts",
    image: "/images/sweatshirt-lightblue-panda.jpg",
    color: "Light Blue",
    sizes: "3–10 yrs",
    description: "Cozy fleece sweatshirt with a masked-bandit patch, light blue.",
  },
  {
    id: "sweatshirt-yellow-panda",
    name: "Little Rascal Sweatshirt",
    category: "boys",
    subcategory: "Sweatshirts",
    image: "/images/sweatshirt-yellow-panda.jpg",
    color: "Yellow",
    sizes: "3–10 yrs",
    description: "Cozy fleece sweatshirt with a masked-bandit patch, sunny yellow.",
  },
  {
    id: "sweatshirt-grey-panda",
    name: "Little Rascal Sweatshirt",
    category: "boys",
    subcategory: "Sweatshirts",
    image: "/images/sweatshirt-grey-panda.jpg",
    color: "Grey",
    sizes: "3–10 yrs",
    description: "Cozy fleece sweatshirt with a masked-bandit patch, cool grey.",
  },

  // Girls — Frocks & Dresses
  {
    id: "frock-blue",
    name: "Flutter Sleeve Frock",
    category: "girls",
    subcategory: "Frocks & Dresses",
    image: "/images/frock-blue.jpg",
    color: "Blue",
    sizes: "2–9 yrs",
    description: "Flutter-sleeve party frock with a bow waist, sky blue.",
  },
  {
    id: "frock-pink",
    name: "Flutter Sleeve Frock",
    category: "girls",
    subcategory: "Frocks & Dresses",
    image: "/images/frock-pink.jpg",
    color: "Pink",
    sizes: "2–9 yrs",
    description: "Flutter-sleeve party frock with a bow waist, blossom pink.",
  },
  {
    id: "frock-green",
    name: "Flutter Sleeve Frock",
    category: "girls",
    subcategory: "Frocks & Dresses",
    image: "/images/frock-green.jpg",
    color: "Green",
    sizes: "2–9 yrs",
    description: "Flutter-sleeve party frock with a bow waist, emerald green.",
  },

  // Girls — Pinafore Sets
  {
    id: "pinafore-yellow",
    name: "Teddy Pinafore Set",
    category: "girls",
    subcategory: "Pinafore Sets",
    image: "/images/pinafore-yellow.jpg",
    color: "Yellow",
    sizes: "1–6 yrs",
    description: "Polka-dot tee with a teddy-face pinafore dress, sunny yellow.",
  },
  {
    id: "pinafore-orange",
    name: "Teddy Pinafore Set",
    category: "girls",
    subcategory: "Pinafore Sets",
    image: "/images/pinafore-orange.jpg",
    color: "Orange",
    sizes: "1–6 yrs",
    description: "Polka-dot tee with a teddy-face pinafore dress, warm orange.",
  },
  {
    id: "pinafore-pink",
    name: "Teddy Pinafore Set",
    category: "girls",
    subcategory: "Pinafore Sets",
    image: "/images/pinafore-pink.jpg",
    color: "Pink",
    sizes: "1–6 yrs",
    description: "Polka-dot tee with a teddy-face pinafore dress, candy pink.",
  },
  {
    id: "pinafore-blue",
    name: "Teddy Pinafore Set",
    category: "girls",
    subcategory: "Pinafore Sets",
    image: "/images/pinafore-blue.jpg",
    color: "Blue",
    sizes: "1–6 yrs",
    description: "Polka-dot tee with a teddy-face pinafore dress, powder blue.",
  },
];
