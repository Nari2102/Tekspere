import React, { useState, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "./MobilesStyle";
import { FavouriteContext } from "../Contest/FavouriteContest";

export default function LaptopsScreen({ navigation }) {
  const [searchText, setSearchText] = useState("");

  const { favourites, toggleFavourite } = useContext(FavouriteContext);

  const isFavourite = (id) => {
    return favourites.some((item) => item.id === id);
  };

  const products = [
    
  {
    id: 114,
    name: "Acer Aspire Go 14",
    price: "32,999",
    
    image: require("../assets/Laptops/Acer/acer-aspire-go-14-acer-db-2-240x180-1752237130.avif"),
  },
  {
    id: 115,
    name: "Acer Nitro V15",
    price: "58,999",
    
    image: require("../assets/Laptops/Acer/acer-nitro-v-15-launch-db-240x180-1757580012.png"),
  },
  {
    id: 116,
    name: "Acer Nitro V16",
    price: "68,499",
    
    image: require("../assets/Laptops/Acer/acer-nitro-v16-db-240x180-1758031334.png"),
  },
  {
    id: 117,
    name: "Acer Nitro V16s",
    price: "72,999",
    
    image: require("../assets/Laptops/Acer/acer-nitro-v16s-db-240x180-1758031460.png"),
  },
  {
    id: 118,
    name: "Acer Predator Helios 18P",
    price: "1,49,999",
    
    image: require("../assets/Laptops/Acer/acer-predator-helios-18p-ai-db-240x180-1758030904.png"),
  },
  {
    id: 119,
    name: "Acer Predator Helios Neo 16-AI",
    price: "1,19,999",
    
    image: require("../assets/Laptops/Acer/Acer-Predator-Helios-Neo-16-AI-240x180-1753170473.webp"),
  },
  {
    id: 120,
    name: "Acer Predator Helios Neo 16S-AI",
    price: "1,29,999",
    
    image: require("../assets/Laptops/Acer/acer-swift-lite-14-240x180-1752663832.avif"),
  },
  {
    id: 121,
    name: "Acer Swift Lite 14",
    price: "54,999",
    
    image: require("../assets/Laptops/Acer/acer-swift-neo-acer-db-240x180-1748003122.avif"),
  },
  {
    id: 122,
    name: "Acer Swift Neo 14",
    price: "79,999",
    
    image: require("../assets/Laptops/Acer/Acer-TravelLite-Essential-DB-240x180-1756734961.webp"),
  },
  {
    id: 123,
    name: "Acer TravelLite Essential",
    price: "39,999",
    
    image: require("../assets/Laptops/Acer/Acer-TravelLite-Essential-DB-240x180-1756734961.webp"),
  },
  {
    id: 124,
    name: "Acer Nitro Lite 16",
    price: "52,999",
    
    image: require("../assets/Laptops/Acer/nitro-lite-16-acer-240x180-1753867425.avif"),
  },
  {
    id: 125,
    name: "Acer Swift Edge 14",
    price: "94,999",
    
    image: require("../assets/Laptops/Acer/swift-edge-14-ai-db-240x180-1747657720.png"),
  },

  {
    id: 126,
    name: "Apple MacBook Air",
    price: "89,999",
    
    image: require("../assets/Laptops/Apple/apple_macbook-air.avif"),
  },
  {
    id: 127,
    name: "Apple MacBook Air 2025",
    price: "94,999",
    
    image: require("../assets/Laptops/Apple/apple-macbook-air-2025.avif"),
  },
  {
    id: 128,
    name: "Apple MacBook Air (Variant)",
    price: "92,499",
    
    image: require("../assets/Laptops/Apple/apple-macbook-air.avif"),
  },
  {
    id: 129,
    name: "Apple MacBook Pro 13-inch",
    price: "1,39,999",
    
    image: require("../assets/Laptops/Apple/Apple-macbook-pro-13-inch.avif"),
  },
  {
    id: 130,
    name: "Apple MacBook Pro 13-inch Webp",
    price: "1,42,999",
    
    image: require("../assets/Laptops/Apple/Apple-MacBook-Pro-13-inch.webp"),
  },
  {
    id: 131,
    name: "Apple MacBook Pro 16-inch",
    price: "1,89,999",
    
    image: require("../assets/Laptops/Apple/apple-macbook-pro-16.avif"),
  },
  {
    id: 132,
    name: "Apple MacBook (standard)",
    price: "78,999",
    
    image: require("../assets/Laptops/Apple/apple-macbook.webp"),
  },
  {
    id: 133,
    name: "MacBook Air 2024",
    price: "99,999",
    
    image: require("../assets/Laptops/Apple/macbook-air-2024.avif"),
  },
  {
    id: 134,
    name: "MacBook Pro 2024 Apple (Webp)",
    price: "1,79,999",
    
    image: require("../assets/Laptops/Apple/macbook-pro-2024-apple-.webp"),
  },
  {
    id: 135,
    name: "MacBook Pro 2024 (Variant)",
    price: "1,84,999",
    
    image: require("../assets/Laptops/Apple/macbook-pro-2024-apple.webp"),
  },
  {
    id: 136,
    name: "MacBook Pro 2024",
    price: "1,82,999",
    
    image: require("../assets/Laptops/Apple/macbook-pro-2024.webp"),
  },
  {
    id: 137,
    name: "MacBook Pro M5",
    price: "2,09,999",
    
    image: require("../assets/Laptops/Apple/macbook-pro-m5-apple.webp"),
  },

  {
    id: 138,
    name: "ASUS Laptop (71GbvoTwsQL)",
    price: "42,999",
    
    image: require("../assets/Laptops/Asus/71GbvoTwsQL.avif"),
  },
  {
    id: 139,
    name: "ASUS Laptop 71QD",
    price: "45,999",
    
    image: require("../assets/Laptops/Asus/71QD.avif"),
  },
  {
    id: 140,
    name: "ASUS 213SA-YS",
    price: "39,499",
    
    image: require("../assets/Laptops/Asus/asus_213sa-ys.avif"),
  },
  {
    id: 141,
    name: "ASUS ZenBook UX330",
    price: "75,999",
    
    image: require("../assets/Laptops/Asus/asus_zenbook-ux330.webp"),
  },
  {
    id: 142,
    name: "ASUS Chromebook",
    price: "24,999",
    
    image: require("../assets/Laptops/Asus/asus-chromebook.webp"),
  },
  {
    id: 143,
    name: "ASUS CX",
    price: "29,999",
    
    image: require("../assets/Laptops/Asus/asus-cx.png"),
  },
  {
    id: 144,
    name: "ASUS ExpertBook",
    price: "88,999",
    
    image: require("../assets/Laptops/Asus/asus-expertbook.png"),
  },
  {
    id: 145,
    name: "ASUS VivoBook 16 Core Ultra 5",
    price: "67,999",
    
    image: require("../assets/Laptops/Asus/asus-vivobook-16-core-ultra-5.webp"),
  },
  {
    id: 146,
    name: "ASUS ZenBook",
    price: "62,999",
    
    image: require("../assets/Laptops/Asus/asus-zenbook.webp"),
  },
  {
    id: 147,
    name: "ASUS Laptop (Generic)",
    price: "52,999",
    
    image: require("../assets/Laptops/Asus/asus.avif"),
  },
  {
    id: 148,
    name: "ASUS VivoBook 15",
    price: "48,999",
    
    image: require("../assets/Laptops/Asus/Vivobook-15-DB.avif"),
  },
  {
    id: 149,
    name: "ASUS VivoBook 16 2025",
    price: "58,999",
    
    image: require("../assets/Laptops/Asus/Vivobook-16-2025.avif"),
  },

  {
    id: 150,
    name: "Alienware 16 Area-51",
    price: "2,49,999",
    
    image: require("../assets/Laptops/Dell/Alienware-16-Area-51.avif"),
  },
  {
    id: 151,
    name: "Alienware 16 Aurora-2",
    price: "2,29,999",
    
    image: require("../assets/Laptops/Dell/Alienware-16-Aurora-2.avif"),
  },
  {
    id: 152,
    name: "Alienware 18 Area-51",
    price: "2,89,999",
    
    image: require("../assets/Laptops/Dell/Alienware-18-Area-51.avif"),
  },
  {
    id: 153,
    name: "Alienware M18",
    price: "3,19,999",
    
    image: require("../assets/Laptops/Dell/alienware-m18.webp"),
  },
  {
    id: 154,
    name: "Dell One",
    price: "39,999",
    
    image: require("../assets/Laptops/Dell/Dell one.avif"),
  },
  {
    id: 155,
    name: "Dell Three",
    price: "41,999",
    
    image: require("../assets/Laptops/Dell/Dell Three.avif"),
  },
  {
    id: 156,
    name: "Dell Two",
    price: "38,999",
    
    image: require("../assets/Laptops/Dell/Dell two.avif"),
  },
  {
    id: 157,
    name: "Dell 14 2-in-1 Plus",
    price: "82,999",
    
    image: require("../assets/Laptops/Dell/Dell-14-2-in-1-Plus-dell.avif"),
  },
  {
    id: 158,
    name: "Dell 14 Plus AMD",
    price: "76,999",
    
    image: require("../assets/Laptops/Dell/Dell-14-Plus-amd-dell.avif"),
  },
  {
    id:159,
    name: "Dell 14 Plus",
    price: "72,999",
    
    image: require("../assets/Laptops/Dell/dell-14-plus.avif"),
  },
  {
    id: 160,
    name: "Dell 16 Plus",
    price: "1,12,999",
    
    image: require("../assets/Laptops/Dell/Dell-16-Plus-dell.webp"),
  },
  {
    id: 161,
    name: "Dell 16 Plus (Variant)",
    price: "1,09,999",
    
    image: require("../assets/Laptops/Dell/dell-16-plus.avif"),
  },
  {
    id: 162,
    name: "Alienware M18 R2",
    price: "3,49,999",
    
    image: require("../assets/Laptops/Dell/dell-Alienware-M18-r2-dell.webp"),
  },
  {
    id: 163,
    name: "Dell G15",
    price: "88,999",
    
    image: require("../assets/Laptops/Dell/Dell-G15.avif"),
  },
  {
    id: 164,
    name: "Dell Latitude 7445",
    price: "1,29,999",
    
    image: require("../assets/Laptops/Dell/Dell-Latitude-7445-dell.avif"),
  },
  {
    id: 165,
    name: "Dell Latitude 7450",
    price: "1,34,999",
    
    image: require("../assets/Laptops/Dell/dell-latitude-7450.avif"),
  },
  {
    id: 166,
    name: "Dell XPS 13-9350",
    price: "1,49,999",
    
    image: require("../assets/Laptops/Dell/dell-xps-13-9350.webp"),
  },
  {
    id: 167,
    name: "Dell Inspiron 14",
    price: "48,999",
    
    image: require("../assets/Laptops/Dell/notebook-inspiron-14.png"),
  },

  {
    id: 168,
    name: "HP EliteBook 8",
    price: "1,19,999",
    
    image: require("../assets/Laptops/HP/HP-EliteBook-8.webp"),
  },
  {
    id: 169,
    name: "HP Envy 17 (2022)",
    price: "1,29,999",
    
    image: require("../assets/Laptops/HP/hp-envy-17-2022.avif"),
  },
  {
    id: 170,
    name: "HP Envy x360 15",
    price: "89,999",
    
    image: require("../assets/Laptops/HP/HP-Envy-x360-15.avif"),
  },
  {
    id: 171,
    name: "HP Envy",
    price: "82,999",
    
    image: require("../assets/Laptops/HP/HP-Envy.avif"),
  },
  {
    id:172,
    name: "HP Laptop",
    price: "49,999",
    
    image: require("../assets/Laptops/HP/HP-Laptop-db.webp"),
  },
  {
    id: 173,
    name: "HP Omen Max 16",
    price: "1,59,999",
    
    image: require("../assets/Laptops/HP/hp-omen-max-16.avif"),
  },
  {
    id: 174,
    name: "HP OmniBook 3",
    price: "56,999",
    
    image: require("../assets/Laptops/HP/HP-OmniBook-3.avif"),
  },
  {
    id: 175,
    name: "HP OmniBook 5",
    price: "62,999",
    
    image: require("../assets/Laptops/HP/HP-OmniBook-5-16.png"),
  },
  {
    id: 176,
    name: "HP OmniBook 5 (Variant)",
    price: "64,999",
    
    image: require("../assets/Laptops/HP/HP-OmniBook-5.png"),
  },
  {
    id: 177,
    name: "HP OmniBook 7",
    price: "72,999",
    
    image: require("../assets/Laptops/HP/HP-OmniBook-7.avif"),
  },
  {
    id: 178,
    name: "HP OmniBook Ultra Flip 14 Ultra7",
    price: "94,999",
    
    image: require("../assets/Laptops/HP/hp-omnibook-ultra-flip-14-ultra7.webp"),
  },
  {
    id: 179,
    name: "HP OmniBook Ultra Flip 14 Ultra9",
    price: "1,04,999",
    
    image: require("../assets/Laptops/HP/hp-omnibook-ultra-flip-14-ultra9.avif"),
  },
  {
    id: 180,
    name: "HP OmniBook X Flip 14",
    price: "88,999",
    
    image: require("../assets/Laptops/HP/HP-OmniBook-X-Flip-14-DB.webp"),
  },
  {
    id: 181,
    name: "HP OmniBook X Flip 14 (Variant)",
    price: "89,999",
    
    image: require("../assets/Laptops/HP/hp-omnibook-x-flip-14.avif"),
  },
  {
    id: 182,
    name: "HP Pavilion Plus 14",
    price: "74,999",
    
    image: require("../assets/Laptops/HP/hp-pavilion-plus-14-inch-laptop-.webp"),
  },
  {
    id: 183,
    name: "HP Spectre x360 16",
    price: "1,49,999",
    
    image: require("../assets/Laptops/HP/HP-Spectre-x360-16.avif"),
  },
  {
    id: 184,
    name: "HP Victus 16",
    price: "79,999",
    
    image: require("../assets/Laptops/HP/hp-victus-16-.avif"),
  },
  {
    id: 185,
    name: "HP x360",
    price: "69,999",
    
    image: require("../assets/Laptops/HP/hp-x360.webp"),
  },
  {
    id: 186,
    name: "HP OmniBook 5 DB",
    price: "63,999",
    
    image: require("../assets/Laptops/HP/OmniBook-5-DB-.webp"),
  },
  {
    id: 187,
    name: "HP OmniBook 7 DB",
    price: "74,999",
    
    image: require("../assets/Laptops/HP/OmniBook-7-DB.avif"),
  },

  {
  id: 188,
  name: "Lenovo Ideapad Slim 5 Gen",
  price: "64,999",
  
  image: require("../assets/Laptops/Lenovo/ideapad-slim-5-gen.avif"),
},
{
  id: 189,
  name: "Lenovo IdeaPad Slim 5",
  price: "59,999",
  
  image: require("../assets/Laptops/Lenovo/IdeaPad-Slim-5.webp"),
},
{
  id: 190,
  name: "Lenovo Chromebook Plus",
  price: "42,999",
  
  image: require("../assets/Laptops/Lenovo/lenovo-chromebook-plus.avif"),
},
{
  id: 191,
  name: "Lenovo Ideapad 5",
  price: "57,499",
  
  image: require("../assets/Laptops/Lenovo/lenovo-ideapad-5.webp"),
},
{
  id: 192,
  name: "Lenovo Legion 9i",
  price: "2,89,999",
  
  image: require("../assets/Laptops/Lenovo/lenovo-legion-9i.png"),
},
{
  id: 193,
  name: "Lenovo Legion Pro 7",
  price: "2,54,999",
  
  image: require("../assets/Laptops/Lenovo/lenovo-legion-pro-7.png"),
},
{
  id: 194,
  name: "Lenovo Legion Pro 7i",
  price: "2,64,999",
  
  image: require("../assets/Laptops/Lenovo/lenovo-legion-pro-7i.avif"),
},
{
  id: 195,
  name: "Lenovo Legion R7000",
  price: "1,39,999",
  
  image: require("../assets/Laptops/Lenovo/lenovo-legion-r7000.png"),
},
{
  id: 196,
  name: "Lenovo ThinkBook Plus Gen 6",
  price: "1,24,999",
  
  image: require("../assets/Laptops/Lenovo/lenovo-thinkbook-plus-gen-6.avif"),
},
{
  id: 197,
  name: "Lenovo ThinkPad",
  price: "1,09,999",
  
  image: require("../assets/Laptops/Lenovo/lenovo-thinkpad.webp"),
},
{
  id: 198,
  name: "Lenovo Yoga Slim 9i",
  price: "1,49,999",
  
  image: require("../assets/Laptops/Lenovo/lenovo-yoga-slim-9i.avif"),
},
{
  id: 199,
  name: "Lenovo ThickBook 11",
  price: "52,999",
  
  image: require("../assets/Laptops/Lenovo/ThickBook-11.png"),
},
{
  id: 200,
  name: "Lenovo ThinkBook 16 Gen 7",
  price: "1,12,999",
  
  image: require("../assets/Laptops/Lenovo/ThinkBook-16-Gen-7.webp"),
},
{
  id: 201,
  name: "Lenovo ThinkPad X1 Carbon Gen 13",
  price: "1,89,999",
  
  image: require("../assets/Laptops/Lenovo/thinkpad-x1-carbon-gen-13.avif"),
},

{
  id: 202,
  name: "MSI Creator A16",
  price: "1,89,999",
  
  image: require("../assets/Laptops/MSI/msi-creator-a16.avif"),
},
{
  id: 203,
  name: "MSI Crosshair",
  price: "1,29,999",
  
  image: require("../assets/Laptops/MSI/msi-crosshair.avif"),
},
{
  id: 204,
  name: "MSI Modern 15",
  price: "59,999",
  
  image: require("../assets/Laptops/MSI/MSI-Modern-15.webp"),
},
{
  id: 205,
  name: "MSI Prestige 13",
  price: "1,14,999",
  
  image: require("../assets/Laptops/MSI/msi-prestige-13-.png"),
},
{
  id: 206,
  name: "MSI Prestige 14 AI Plus EVO",
  price: "1,39,999",
  
  image: require("../assets/Laptops/MSI/msi-prestige-14-ai-plus-evo.png"),
},
{
  id: 207,
  name: "MSI Prestige 16 Studio",
  price: "1,89,999",
  
  image: require("../assets/Laptops/MSI/msi-prestige-16-studio-msi.avif"),
},
{
  id: 208,
  name: "MSI Prestige A16",
  price: "1,59,999",
  
  image: require("../assets/Laptops/MSI/msi-prestige-a16.avif"),
},
{
  id: 209,
  name: "MSI Raider GE76",
  price: "2,79,999",
  
  image: require("../assets/Laptops/MSI/msi-raider-ge67.avif"),
},
{
  id: 210,
  name: "MSI Raider GE67",
  price: "2,69,999",
  
  image: require("../assets/Laptops/MSI/msi-raider-ge67.avif"),
},
{
  id: 211,
  name: "MSI Raider 18 HX",
  price: "3,99,999",
  
  image: require("../assets/Laptops/MSI/msi-raider-18-hx.avif"),
},
{
  id: 212,
  name: "MSI Stealth 16 Mercedes Edition",
  price: "2,49,999",
  
  image: require("../assets/Laptops/MSI/MSI-Stealth-16-Mercedes.avif"),
},
{
  id: 213,
  name: "MSI Stealth 18 Mercedes Edition",
  price: "3,49,999",
  
  image: require("../assets/Laptops/MSI/MSI-Stealth-18-Mercede.avif"),
},
{
  id: 214,
  name: "MSI Stealth 18",
  price: "3,29,999",
  
  image: require("../assets/Laptops/MSI/msi-stealth-18.avif"),
},
{
  id: 215,
  name: "MSI Stealth A16 AI Plus",
  price: "1,79,999",
  
  image: require("../assets/Laptops/MSI/msi-stealth-a16-ai-plus.avif"),
},
{
  id: 216,
  name: "MSI Summit 13 AI Plus EVO",
  price: "1,39,999",
  
  image: require("../assets/Laptops/MSI/msi-summit-13-ai-plus-evo.avif"),
},
{
  id: 217,
  name: "MSI Summit A16 AI Plus",
  price: "1,59,999",
  
  image: require("../assets/Laptops/MSI/msi-summit-a16-ai-plus.avif"),
},
{
  id: 218,
  name: "MSI Titan 18 HX Dragon Edition",
  price: "5,29,999",
  
  image: require("../assets/Laptops/MSI/msi-titan-18-hx-dragon-edition.avif"),
},
{
  id: 219,
  name: "MSI Titan GT77",
  price: "4,59,999",
  
  image: require("../assets/Laptops/MSI/msi-titan-gt77.avif"),
},
{
  id: 220,
  name: "MSI Vector 16 HX",
  price: "1,99,999",
  
  image: require("../assets/Laptops/MSI/msi-vector-16-hx.webp"),
},
{
  id: 221,
  name: "MSI Vector GP66",
  price: "1,69,999",
  
  image: require("../assets/Laptops/MSI/msi-vector-gp66.avif"),
},
{
  id: 222,
  name: "MSI Vector GP76",
  price: "1,89,999",
  
  image: require("../assets/Laptops/MSI/msi-vector-gp76.avif"),
},
{
  id: 223,
  name: "MSI Titan 18",
  price: "4,99,999",
  
  image: require("../assets/Laptops/MSI/titan-18.avif"),
},


];







    

const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      {/* ---------- HEADER ---------- */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Laptop's</Text>
      </View>

      {/* ---------- SEARCH BAR ---------- */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={22} color="gray" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search mobiles..."
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
      </View>

      {/* ---------- PRODUCTS LIST ---------- */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.productsWrapper}>
          {filteredProducts.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              onPress={() =>
                navigation.navigate("ProductDetails", { product: item })
              }
            >
              {/* Favorite Icon */}
              <TouchableOpacity
                onPress={() => toggleFavourite(item)}
                style={styles.favIcon}
              >
                <Ionicons
                  name={isFavourite(item.id) ? "heart" : "heart-outline"}
                  size={24}
                  color={isFavourite(item.id) ? "red" : "gray"}
                />
              </TouchableOpacity>

              <Image source={item.image} style={styles.productImage} />

              <Text style={styles.productName}>{item.name}</Text>

              <Text style={styles.productPrice}>₹ {item.price}</Text>

              <Text style={styles.productDiscount}>
                {item.discount} 
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
