import type { Role, User } from "@/types";
import { mockId } from "./ids";

let n = 0;
function make(
  role: Role,
  name: string,
  email: string,
  phone: string,
  district: string,
  address: string,
  extra: { farmName?: string; isVerified?: boolean } = {},
): User {
  n += 1;
  return {
    _id: mockId("user", n),
    name,
    email,
    image: "",
    role,
    phone,
    district,
    address,
    ...extra,
    createdAt: new Date(Date.UTC(2026, 5, 1 + n * 4)).toISOString(),
  };
}

const op = (name: string, email: string, phone: string, district: string, farmName: string, isVerified = true) =>
  make("operator", name, email, phone, district, `${farmName}, ${district}`, { farmName, isVerified });

export const users: User[] = [
  make("admin", "Farhan Ahmed", "farhan@krishihaat.com.bd", "01711000001", "Dhaka", "House 12, Road 5, Dhanmondi"),
  make("admin", "Sabrina Chowdhury", "sabrina@krishihaat.com.bd", "01711000002", "Dhaka", "House 12, Road 5, Dhanmondi"),

  make("user", "Nusrat Jahan", "nusrat@krishihaat.com.bd", "01712345678", "Dhaka", "House 21, Road 9, Mohammadpur"),
  make("user", "Tanvir Hasan", "tanvir.hasan@gmail.com", "01819223344", "Chattogram", "Flat 4B, Agrabad Commercial Area"),
  make("user", "Maliha Rahman", "maliha.rahman@gmail.com", "01915667788", "Sylhet", "Block C, Upashahar"),
  make("user", "Imran Hossain", "imran.hossain@yahoo.com", "01611889900", "Khulna", "Road 3, Sonadanga R/A"),
  make("user", "Sadia Islam", "sadia.islam@gmail.com", "01311556677", "Rajshahi", "Greater Road, Boalia"),
  make("user", "Rakib Uddin", "rakib.uddin@outlook.com", "01511224455", "Gazipur", "Sector 6, Uttara Extension, Tongi"),

  op("Md. Abdur Razzak", "razzak@godagariorchard.com.bd", "01711120001", "Rajshahi", "Godagari Orchard Co-op"),
  op("Shamsul Alam", "shamsul@bochaganjlitchi.com.bd", "01711120002", "Dinajpur", "Bochaganj Litchi Growers"),
  op("Rafiqul Islam", "rafiq@lalpursamity.com.bd", "01711120003", "Natore", "Lalpur Krishi Samity"),
  op("Anwar Hossain", "anwar@koyramawali.com.bd", "01711120004", "Khulna", "Koyra Mawali Collective"),
  op("Rina Begum", "rina@jaintiapurfarm.com.bd", "01711120005", "Sylhet", "Jaintiapur Hill Farm"),
  op("Kamal Mia", "kamal@padmafishers.com.bd", "01711120006", "Chandpur", "Padma Fishers Cooperative"),
  op("Jahangir Alam", "jahangir@shibganjmango.com.bd", "01711120007", "Chapainawabganj", "Shibganj Mango Growers"),
  op("Mahbub Alam", "mahbub@sherpursabji.com.bd", "01711120008", "Bogura", "Sherpur Sabji Samity"),
  op("Abul Kashem", "kashem@mithapukurorchards.com.bd", "01711120009", "Rangpur", "Mithapukur Orchards"),
  op("Sirajul Islam", "siraj@jhikargachha.com.bd", "01711120010", "Jashore", "Jhikargachha Growers"),
  op("Habibur Rahman", "habib@kumarkhalidairy.com.bd", "01711120011", "Kushtia", "Kumarkhali Dairy Farm"),
  op("Nasima Khatun", "nasima@bhangaspice.com.bd", "01711120012", "Faridpur", "Bhanga Spice Farmers"),
  op("Moinul Haque", "moinul@charchilli.com.bd", "01711120013", "Kurigram", "Char Chilli Co-op"),
  op("Babul Mia", "babul@meghnajele.com.bd", "01711120014", "Bhola", "Meghna Jele Samity"),
  op("Shahidul Islam", "shahid@tahirpurhaor.com.bd", "01711120015", "Sunamganj", "Tahirpur Haor Farmers"),
  op("Golam Rabbi", "rabbi@shyamnagarghers.com.bd", "01711120016", "Satkhira", "Shyamnagar Ghers"),
  op("Tariqul Islam", "tariq@madhupurhill.com.bd", "01711120017", "Tangail", "Madhupur Hill Growers"),
  op("Delwar Hossain", "delwar@mahadebpurfarmers.com.bd", "01711120018", "Naogaon", "Mahadebpur Farmers"),
  op("Tahmina Akter", "tahmina@pabnagreen.com.bd", "01711120019", "Pabna", "Pabna Green Farm", false),
];

export const findUser = (email: string) => users.find((u) => u.email === email);
export const findOperatorByFarm = (farmName: string) =>
  users.find((u) => u.role === "operator" && u.farmName === farmName);

/** Accounts the preview toolbar signs in as. */
export const previewUsers: Record<Role, User> = {
  user: findUser("nusrat@krishihaat.com.bd")!,
  operator: findUser("razzak@godagariorchard.com.bd")!,
  admin: findUser("farhan@krishihaat.com.bd")!,
};
