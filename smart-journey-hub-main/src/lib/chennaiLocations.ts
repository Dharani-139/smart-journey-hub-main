export const chennaiLocations = [
  // Major Areas & Neighborhoods
  "T. Nagar", "Anna Nagar", "Adyar", "Velachery", "Tambaram",
  "Guindy", "Egmore", "Mylapore", "Nungambakkam", "Kodambakkam",
  "Chromepet", "Pallavaram", "Porur", "Vadapalani", "Ashok Nagar",
  "KK Nagar", "Thiruvanmiyur", "Besant Nagar", "RA Puram", "Alwarpet",
  "Teynampet", "Royapettah", "Triplicane", "George Town", "Perambur",
  "Villivakkam", "Ambattur", "Avadi", "Poonamallee", "Maduravoyal",
  "Koyambedu", "Saidapet", "Kotturpuram", "Mandaveli", "Perungudi",
  "Sholinganallur", "OMR (Old Mahabalipuram Road)", "ECR (East Coast Road)",
  "Taramani", "Palavakkam", "Injambakkam", "Neelankarai",
  "Adambakkam", "Nanganallur", "Pazhavanthangal", "Alandur",
  "Meenambakkam", "Tirusulam", "St. Thomas Mount", "Pallikaranai",
  "Medavakkam", "Madipakkam", "Keelkattalai", "Chitlapakkam",
  "Selaiyur", "Sembakkam", "Vandalur", "Urapakkam", "Guduvanchery",
  "Chengalpattu", "Manapakkam", "Virugambakkam", "Valasaravakkam",
  "Mogappair", "Kolathur", "Korattur", "Padi", "Anna Nagar West",
  "Anna Nagar East", "Kilpauk", "Chetpet", "Aminjikarai", "Shenoy Nagar",
  "Arumbakkam", "Thirumangalam", "Tondiarpet", "Royapuram", "Washermanpet",
  "Mannadi", "Sowcarpet", "Parry's Corner", "Purasawalkam", "Vepery",
  "Choolai", "Otteri", "Ayanavaram", "ICF Colony", "Korukkupet",
  "Ennore", "Thiruvottiyur", "Madhavaram", "Manali", "Minjur",
  "Red Hills", "Puzhal", "Naravarikuppam", "Thiruverkadu",
  "Kundrathur", "Mangadu", "Kovur", "Gerugambakkam", "Nesapakkam",
  "West Mambalam", "Mambalam", "Choolaimedu", "T. Nagar (Panagal Park)",
  "Navalur", "Siruseri", "Kelambakkam", "Karapakkam", "Thoraipakkam",
  "Kandanchavadi", "Okkiyam Thoraipakkam", "Pallikarnai Marshland",
  "Nandambakkam", "Ramapuram", "Mugalivakkam", "Jafferkhanpet",

  // Metro Stations (Chennai Metro)
  "Wimco Nagar Metro", "Thiruvottiyur Metro", "Tondiarpet Metro",
  "Washermanpet Metro", "Mannadi Metro", "High Court Metro",
  "Chennai Central Metro", "Egmore Metro", "Nehru Park Metro",
  "Kilpauk Metro", "Pachaiyappas College Metro", "Shenoy Nagar Metro",
  "Anna Nagar East Metro", "Anna Nagar Tower Metro", "Thirumangalam Metro",
  "Koyambedu Metro", "CMBT Metro", "Arumbakkam Metro", "Vadapalani Metro",
  "Ashok Nagar Metro", "Ekkattuthangal Metro", "Alandur Metro",
  "Nanganallur Road Metro", "Meenambakkam Metro", "Chennai Airport Metro",
  "Guindy Metro", "Little Mount Metro", "Saidapet Metro",
  "Nandanam Metro", "Teynampet Metro", "AG-DMS Metro",
  "Thousand Lights Metro", "Government Estate Metro",

  // Railway Stations
  "Chennai Central Railway Station", "Chennai Egmore Railway Station",
  "Tambaram Railway Station", "Chromepet Railway Station",
  "Guindy Railway Station", "Mambalam Railway Station",
  "Kodambakkam Railway Station", "Nungambakkam Railway Station",
  "Park Town Railway Station", "Perambur Railway Station",
  "Villivakkam Railway Station", "Ambattur Railway Station",
  "Avadi Railway Station", "Velachery Railway Station",
  "Tirusulam Railway Station", "St. Thomas Mount Railway Station",
  "Pallavaram Railway Station", "Chromepet Railway Station",
  "Tambaram Sanatorium Railway Station", "Perungalathur Railway Station",
  "Vandalur Railway Station", "Urapakkam Railway Station",
  "Guduvanchery Railway Station", "Chennai Beach Railway Station",
  "Fort Railway Station", "Washermanpet Railway Station",
  "Royapuram Railway Station", "Tondiarpet Railway Station",
  "Basin Bridge Railway Station", "Arakkonam Junction",

  // Bus Terminals
  "Koyambedu Bus Terminus (CMBT)", "Broadway Bus Terminus",
  "Tambaram Bus Terminus", "T. Nagar Bus Stand",
  "Thiruvanmiyur Bus Stand", "Adyar Bus Depot",
  "Vadapalani Bus Stop", "Guindy Bus Stop",

  // Landmarks & Malls
  "Marina Beach", "Elliot's Beach (Besant Nagar)",
  "Kapaleeshwarar Temple", "Valluvar Kottam",
  "Phoenix MarketCity Mall", "Express Avenue Mall",
  "VR Chennai Mall", "Forum Vijaya Mall",
  "IIT Madras", "Anna University",
  "Chennai Trade Centre", "Tidel Park",
  "Spencer Plaza", "DLF IT Park",
  "Siruseri IT Park", "SIPCOT IT Park",
  "MGR Film City", "Vandalur Zoo",
  "Chennai Airport (MAA)",
  "Loyola College", "Madras Christian College",
  "Presidency College", "Stella Maris College",
  "SRM University (Kattankulathur)", "Sathyabama University",
  "Chennai Citi Centre", "Ampa Skywalk Mall",
  "Grand Square Mall", "EA Mall (Royapettah)",
  "Chennai Central (Park Town)", "Ripon Building",
  "Chennai Corporation", "Chepauk Stadium",
  "MA Chidambaram Stadium", "Nehru Indoor Stadium",
  "Government General Hospital", "Apollo Hospital (Greams Road)",
  "MIOT Hospital", "Fortis Malar Hospital",
  "Kauvery Hospital", "Sri Ramachandra Hospital",
];

export function filterLocations(query: string): string[] {
  if (!query.trim()) return [];
  const q = query.toLowerCase();
  return chennaiLocations
    .filter(loc => loc.toLowerCase().includes(q))
    .slice(0, 10);
}
