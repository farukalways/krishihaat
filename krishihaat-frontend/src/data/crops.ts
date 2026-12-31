import type { Crop, CropCategory } from "@/types";
import { mockId } from "./ids";

let n = 0;
function crop(
  name: string,
  category: CropCategory,
  art: string,
  season: string,
  description: string,
  isActive = true,
): Crop {
  n += 1;
  return {
    _id: mockId("crop", n),
    name,
    category,
    image: `/crops/${art}.svg`,
    season,
    description,
    isActive,
    createdAt: new Date(Date.UTC(2026, 4, n)).toISOString(),
  };
}

export const crops: Crop[] = [
  crop("Himsagar Mango", "Fruit", "mango", "May to July", "Fibre-free, fragrant mango from the Padma floodplain districts."),
  crop("Fazli Mango", "Fruit", "mango", "June to August", "Large late-season mango, ideal for pickles and slices."),
  crop("Haribhanga Mango", "Fruit", "mango", "July to August", "Rangpur's famous sweet, golden-skinned late mango."),
  crop("Bombai Litchi", "Fruit", "litchi", "May to June", "Juicy, small-seeded litchi with a short, intense season."),
  crop("Madhupur Pineapple", "Fruit", "citrus", "June to September", "Sweet, low-acid pineapple grown on the Madhupur tract."),
  crop("Purple Brinjal", "Vegetable", "veg", "October to March", "Glossy, thin-skinned brinjal from the Karatoya floodplain."),
  crop("Winter Cauliflower", "Vegetable", "veg", "November to February", "Compact, creamy-white heads harvested in the cool months."),
  crop("Winter Tomato", "Vegetable", "veg", "December to February", "Retired from the master list until next season.", false),
  crop("Chinigura Rice", "Rice & Grain", "rice", "April to May", "Short-grain aromatic rice, sun-dried and milled in small lots."),
  crop("Boro Rice", "Rice & Grain", "rice", "April to May", "Haor and irrigated-field rice harvested at the end of dry season."),
  crop("Aman Rice", "Rice & Grain", "rice", "November to December", "Monsoon-planted rice harvested after the rains."),
  crop("Padma Hilsha", "Fish", "fish", "August to October", "Silver river hilsha landed at dawn and iced immediately."),
  crop("Rui Fish", "Fish", "fish", "September to November", "Freshwater carp from river and pond cooperatives."),
  crop("Golda Prawn", "Fish", "fish", "August to October", "Giant freshwater prawn from the south-west ghers."),
  crop("Khalisha Honey", "Honey & Dairy", "honey", "March to May", "Wild honey from the Sundarbans fringe, unheated and unfiltered."),
  crop("Cow Ghee", "Honey & Dairy", "honey", "March to May", "Slow-churned ghee from small dairy farms."),
  crop("Shatkora", "Spice", "citrus", "January to March", "Hill-grown citrus whose rind flavours Sylheti curries."),
  crop("Desi Turmeric", "Spice", "chili", "January to March", "Deep-orange rhizomes, boiled and sun-dried the traditional way."),
  crop("Dried Red Chili", "Spice", "chili", "February to April", "Sun-dried chili from the Brahmaputra chars."),
];

export const findCrop = (name: string) => {
  const c = crops.find((x) => x.name === name);
  if (!c) throw new Error(`Unknown crop in fake data: ${name}`);
  return c;
};
