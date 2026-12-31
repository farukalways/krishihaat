import type { BatchSort, CropCategory, Role } from "@/types";

export const SITE = {
  name: "KrishiHaat",
  email: "hello@krishihaat.com.bd",
  phone: "+880 9612-345678",
  phoneHref: "tel:+8809612345678",
  address: ["House 12, Road 5, Dhanmondi", "Dhaka 1205, Bangladesh"],
} as const;

export const CATEGORIES: ReadonlyArray<{
  name: CropCategory;
  season: string;
  shortSeason: string;
}> = [
  { name: "Fruit", season: "May to August", shortSeason: "May to Aug" },
  {
    name: "Vegetable",
    season: "November to February",
    shortSeason: "Nov to Feb",
  },
  {
    name: "Rice & Grain",
    season: "April to May & Nov to Dec",
    shortSeason: "Apr to May",
  },
  { name: "Fish", season: "August to October", shortSeason: "Aug to Oct" },
  { name: "Honey & Dairy", season: "March to May", shortSeason: "Mar to May" },
  { name: "Spice", season: "January to March", shortSeason: "Jan to Mar" },
];

export const CATEGORY_NAMES = CATEGORIES.map((c) => c.name);

export const NAV_LINKS = [
  { label: "Home", href: "/", also: [] as string[] },
  { label: "Harvest Batches", href: "/batches", also: ["/food-details"] },
  { label: "AI Assistant", href: "/ai-assistant", also: [] as string[] },
  { label: "About", href: "/about", also: [] as string[] },
] as const;

export const FOOTER_LINKS = [
  ...NAV_LINKS.map(({ label, href }) => ({ label, href })),
  { label: "Sell Your Harvest", href: "/sell" },
];

export const SORT_OPTIONS: ReadonlyArray<{ value: BatchSort; label: string }> =
  [
    { value: "latest", label: "Sort: Latest" },
    { value: "harvest", label: "Harvest Date (Soonest)" },
    { value: "price_asc", label: "Price: Low to High" },
    { value: "price_desc", label: "Price: High to Low" },
    { value: "available", label: "Available kg" },
  ];

export const ROLE_LABEL: Record<Role, string> = {
  user: "User",
  operator: "Operator",
  admin: "Admin",
};

export const DASHBOARD_HREF: Record<Role, string> = {
  user: "/dashboard/user",
  operator: "/dashboard/operator",
  admin: "/dashboard/admin",
};

export const BATCHES_PER_PAGE = 9;

export const TRUST_POINTS: ReadonlyArray<readonly [string, string]> = [
  [
    "Admin-verified farm",
    "Every farm and operator is vetted by KrishiHaat admins before a batch can go live.",
  ],
  [
    "Direct-from-harvest traceability",
    "Each order is linked to this batch, farm and harvest date from field to doorstep.",
  ],
  [
    "SSLCommerz checkout",
    "Pay by bKash, Nagad or card on SSLCommerz. We never see your card details.",
  ],
  [
    "Refund Pending protection",
    "If a flood or storm cancels the harvest, your order moves to Refund Pending and is returned in full.",
  ],
];

export const DISTRICTS = [
  "Bagerhat",
  "Bandarban",
  "Barguna",
  "Barishal",
  "Bhola",
  "Bogura",
  "Brahmanbaria",
  "Chandpur",
  "Chapainawabganj",
  "Chattogram",
  "Chuadanga",
  "Cumilla",
  "Cox's Bazar",
  "Dhaka",
  "Dinajpur",
  "Faridpur",
  "Feni",
  "Gaibandha",
  "Gazipur",
  "Gopalganj",
  "Habiganj",
  "Jamalpur",
  "Jashore",
  "Jhalokathi",
  "Jhenaidah",
  "Joypurhat",
  "Khagrachhari",
  "Khulna",
  "Kishoreganj",
  "Kurigram",
  "Kushtia",
  "Lakshmipur",
  "Lalmonirhat",
  "Madaripur",
  "Magura",
  "Manikganj",
  "Meherpur",
  "Moulvibazar",
  "Munshiganj",
  "Mymensingh",
  "Naogaon",
  "Narail",
  "Narayanganj",
  "Narsingdi",
  "Natore",
  "Netrokona",
  "Nilphamari",
  "Noakhali",
  "Pabna",
  "Panchagarh",
  "Patuakhali",
  "Pirojpur",
  "Rajbari",
  "Rajshahi",
  "Rangamati",
  "Rangpur",
  "Satkhira",
  "Shariatpur",
  "Sherpur",
  "Sirajganj",
  "Sunamganj",
  "Sylhet",
  "Tangail",
  "Thakurgaon",
] as const;
export const PREVIEW_COOKIE = "kh_preview_user";
