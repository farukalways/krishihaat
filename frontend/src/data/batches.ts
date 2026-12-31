import type { Batch, BatchStatus } from "@/types";
import { findCrop } from "./crops";
import { mockId } from "./ids";
import { findOperatorByFarm } from "./users";

interface Row {
  crop: string;
  title: string;
  district: string;
  harvest: string; // YYYY-MM-DD
  price: number;
  available: number;
  total: number;
  min: number;
  delivery: number;
  farm: string;
  created: string; // YYYY-MM-DD
  description: string;
  status?: BatchStatus;
}

/* Rows are written in id order: row 1 -> batch #1, and so on. cropName, category, image and the
   operator fields are copied from the crop and operator records, exactly as the real API would. */
const rows: Row[] = [
  {
    crop: "Himsagar Mango",
    title: "Rajshahi Himsagar Mango",
    district: "Rajshahi",
    harvest: "2027-05-28",
    price: 145,
    available: 1850,
    total: 3000,
    min: 5,
    delivery: 120,
    farm: "Godagari Orchard Co-op",
    created: "2026-12-18",
    description:
      "Tree-ripened Himsagar from the orchards along the Padma in Godagari. Fruit is picked by hand at full sweetness, graded on the farm and packed in bamboo crates with leaf cushioning, so it reaches you firm, fragrant and free of carbide.",
  },

  {
    crop: "Bombai Litchi",
    title: "Dinajpur Bombai Litchi",
    district: "Dinajpur",
    harvest: "2027-06-05",
    price: 210,
    available: 620,
    total: 1500,
    min: 3,
    delivery: 150,
    farm: "Bochaganj Litchi Growers",
    created: "2026-12-17",
    description:
      "Juicy, small-seeded Bombai litchi from Bochaganj. Clusters are cut with the stem so the skin stays red and the flesh stays fresh for days after delivery.",
  },
  {
    crop: "Chinigura Rice",
    title: "Natore Chinigura Rice",
    district: "Natore",
    harvest: "2027-04-20",
    price: 98,
    available: 4200,
    total: 6000,
    min: 10,
    delivery: 100,
    farm: "Lalpur Krishi Samity",
    created: "2026-12-16",
    description:
      "Fragrant, short-grain aromatic rice grown without chemical polish. Sun-dried, milled in small lots and packed in 5 kg and 10 kg sacks after the Boro harvest.",
  },
  {
    crop: "Khalisha Honey",
    title: "Sundarbans Natural Honey",
    district: "Khulna",
    harvest: "2027-04-12",
    price: 780,
    available: 240,
    total: 800,
    min: 1,
    delivery: 130,
    farm: "Koyra Mawali Collective",
    created: "2026-12-15",
    description:
      "Wild honey collected by licensed mawalis from the Sundarbans fringe during the khalisha flowering. Unheated, unfiltered and bottled within a day of collection.",
  },
  {
    crop: "Shatkora",
    title: "Sylhet Shatkora Citrus",
    district: "Sylhet",
    harvest: "2027-03-15",
    price: 160,
    available: 380,
    total: 900,
    min: 2,
    delivery: 140,
    farm: "Jaintiapur Hill Farm",
    created: "2026-12-14",
    description:
      "Hill-grown shatkora with the sharp, floral aroma that Sylheti beef curries are known for. Harvested whole, with rind, and shipped in breathable sacks.",
  },
  {
    crop: "Padma Hilsha",
    title: "Padma Hilsha River Fish",
    district: "Chandpur",
    harvest: "2027-09-10",
    price: 1650,
    available: 310,
    total: 700,
    min: 1,
    delivery: 200,
    farm: "Padma Fishers Cooperative",
    created: "2026-12-13",
    description:
      "Silver Padma hilsha landed at dawn at the Chandpur ghat, iced immediately and cleaned on request. Each fish weighs 900 g or more.",
  },
  {
    crop: "Fazli Mango",
    title: "Chapainawabganj Fazli Mango",
    district: "Chapainawabganj",
    harvest: "2027-06-20",
    price: 120,
    available: 0,
    total: 4000,
    min: 5,
    delivery: 120,
    farm: "Shibganj Mango Growers",
    created: "2026-12-12",
    description:
      "Large, late-season Fazli mangoes, ideal for pickles and sweet slices. This batch is fully booked.",
  },
  {
    crop: "Purple Brinjal",
    title: "Bogura Purple Brinjal",
    district: "Bogura",
    harvest: "2027-02-10",
    price: 55,
    available: 900,
    total: 1200,
    min: 5,
    delivery: 100,
    farm: "Sherpur Sabji Samity",
    created: "2026-12-11",
    description:
      "Glossy, thin-skinned purple brinjal grown on the Karatoya floodplain. Picked in the morning and packed loose in ventilated crates.",
  },
  {
    crop: "Haribhanga Mango",
    title: "Rangpur Haribhanga Mango",
    district: "Rangpur",
    harvest: "2027-07-05",
    price: 170,
    available: 1400,
    total: 2500,
    min: 5,
    delivery: 130,
    farm: "Mithapukur Orchards",
    created: "2026-12-10",
    description:
      "Golden-skinned Haribhanga from the orchards of Mithapukur, known for its dense, honeyed flesh. Hand-picked late in the season and packed in ventilated crates.",
  },
  {
    crop: "Winter Cauliflower",
    title: "Jashore Winter Cauliflower",
    district: "Jashore",
    harvest: "2027-01-25",
    price: 48,
    available: 2200,
    total: 3000,
    min: 10,
    delivery: 100,
    farm: "Jhikargachha Growers",
    created: "2026-12-09",
    description:
      "Compact, creamy-white cauliflower heads cut on the morning of dispatch. Trimmed with a collar of leaves to protect the curd in transit.",
  },
  {
    crop: "Cow Ghee",
    title: "Kushtia Pure Cow Ghee",
    district: "Kushtia",
    harvest: "2027-03-02",
    price: 950,
    available: 120,
    total: 300,
    min: 1,
    delivery: 110,
    farm: "Kumarkhali Dairy Farm",
    created: "2026-12-08",
    description:
      "Slow-simmered ghee from the cream of grass-fed cows. Made in small copper-bottomed batches and sealed in glass jars with no preservatives.",
  },
  {
    crop: "Desi Turmeric",
    title: "Faridpur Desi Turmeric",
    district: "Faridpur",
    harvest: "2027-02-18",
    price: 140,
    available: 760,
    total: 1000,
    min: 2,
    delivery: 110,
    farm: "Bhanga Spice Farmers",
    created: "2026-12-07",
    description:
      "Deep-orange desi turmeric rhizomes, boiled and sun-dried the traditional way. Sold whole or stone-ground on request.",
  },
  {
    crop: "Dried Red Chili",
    title: "Kurigram Dried Red Chili",
    district: "Kurigram",
    harvest: "2027-03-28",
    price: 320,
    available: 0,
    total: 600,
    min: 2,
    delivery: 120,
    farm: "Char Chilli Co-op",
    created: "2026-12-06",
    description:
      "Sun-dried red chili from the Brahmaputra chars, sorted by hand for colour and heat. This batch is fully booked.",
  },
  {
    crop: "Rui Fish",
    title: "Bhola Rui River Fish",
    district: "Bhola",
    harvest: "2027-10-02",
    price: 420,
    available: 1100,
    total: 2000,
    min: 2,
    delivery: 180,
    farm: "Meghna Jele Samity",
    created: "2026-12-05",
    description:
      "River-reared Rui landed from the Meghna estuary, scaled and iced at the ghat. Fish range from 1.5 to 2.5 kg each.",
  },
  {
    crop: "Boro Rice",
    title: "Sunamganj Haor Boro Rice",
    district: "Sunamganj",
    harvest: "2027-05-08",
    price: 76,
    available: 5200,
    total: 8000,
    min: 20,
    delivery: 120,
    farm: "Tahirpur Haor Farmers",
    created: "2026-12-04",
    description:
      "Boro rice from the haor basin, harvested just before the pre-monsoon flood. Machine-dried, milled to order and packed in 25 kg sacks.",
  },
  {
    crop: "Golda Prawn",
    title: "Satkhira Golda Prawn",
    district: "Satkhira",
    harvest: "2027-08-22",
    price: 980,
    available: 350,
    total: 600,
    min: 1,
    delivery: 200,
    farm: "Shyamnagar Ghers",
    created: "2026-12-03",
    description:
      "Giant freshwater prawns from the ghers of Shyamnagar, harvested live and packed on ice. Graded by size with heads on.",
  },
  {
    crop: "Madhupur Pineapple",
    title: "Madhupur Pineapple",
    district: "Tangail",
    harvest: "2027-07-14",
    price: 60,
    available: 800,
    total: 2000,
    min: 10,
    delivery: 130,
    farm: "Madhupur Hill Growers",
    created: "2026-12-02",
    description:
      "Sweet, low-acid pineapples from the Madhupur hills, cut with the crown intact. Packed upright in crates so the fruit arrives unbruised.",
  },
  {
    crop: "Aman Rice",
    title: "Naogaon Aman Rice",
    district: "Naogaon",
    harvest: "2027-01-10",
    price: 90,
    available: 300,
    total: 500,
    min: 10,
    delivery: 100,
    farm: "Mahadebpur Farmers",
    created: "2026-12-19",
    status: "cancelled",
    description:
      "Pre-orders for this batch are closed after flood damage to the standing crop. Paid orders have been flagged for refund.",
  },
  {
    crop: "Aman Rice",
    title: "Dinajpur Katarivog Aman Rice",
    district: "Dinajpur",
    harvest: "2026-12-10",
    price: 105,
    available: 0,
    total: 3500,
    min: 10,
    delivery: 110,
    farm: "Bochaganj Litchi Growers",
    created: "2026-09-20",
    status: "dispatched",
    description:
      "Katarivog Aman rice harvested earlier this month. Orders are packed and on their way to buyers.",
  },
  {
    crop: "Aman Rice",
    title: "Cumilla Aman Rice",
    district: "Cumilla",
    harvest: "2026-11-28",
    price: 88,
    available: 0,
    total: 2500,
    min: 10,
    delivery: 100,
    farm: "Lalpur Krishi Samity",
    created: "2026-10-05",
    status: "delivered",
    description:
      "Late-November Aman harvest, delivered in full to every buyer.",
  },
];

export const batches: Batch[] = rows.map((r, i): Batch => {
  const crop = findCrop(r.crop);
  const operator = findOperatorByFarm(r.farm);
  if (!operator)
    throw new Error(`No operator for farm in fake data: ${r.farm}`);
  return {
    _id: mockId("batch", i + 1),
    cropId: crop._id,
    cropName: crop.name,
    category: crop.category,
    title: r.title,
    description: r.description,
    image: crop.image,
    district: r.district,
    harvestDate: `${r.harvest}T00:00:00.000Z`,
    totalKg: r.total,
    availableKg: r.available,
    pricePerKg: r.price,
    minOrderKg: r.min,
    deliveryCharge: r.delivery,
    status: r.status ?? "open",
    operatorName: operator.name,
    operatorEmail: operator.email,
    farmName: r.farm,
    createdAt: `${r.created}T06:30:00.000Z`,
  };
});
