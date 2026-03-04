export const rooms = [
  {
    id: 1,
    name: "Single Room",
    type: "room",
    capacity: "Single",
    priceSingle: 1500,
    priceDouble: null,
    description: "A comfortable single occupancy room perfect for solo travelers seeking a peaceful retreat.",
    amenities: ["Attached Bathroom", "Fan", "WiFi", "Basic Furniture"],
    image: "https://www.sdjayur.com/wp-content/uploads/2024/06/single-room.jpg"
  },
  {
    id: 2,
    name: "Twin Room",
    type: "room",
    capacity: "Double",
    priceSingle: 2250,
    priceDouble: 3400,
    description: "Spacious double occupancy room ideal for couples or two friends traveling together.",
    amenities: ["Attached Bathroom", "Fan", "WiFi", "Seating Area"],
    image: "https://www.sdjayur.com/wp-content/uploads/2024/06/twin-room.jpg"
  },
  {
    id: 3,
    name: "Classic Room",
    type: "room",
    capacity: "Double",
    priceSingle: 2600,
    priceDouble: 3900,
    description: "Enhanced comfort with additional amenities for a more luxurious stay.",
    amenities: ["Attached Bathroom", "Fan", "WiFi", "Seating Area", "Study Table"],
    image: "https://www.sdjayur.com/wp-content/uploads/2024/06/classic-room.jpg"
  },
  {
    id: 4,
    name: "Deluxe A/C Room",
    type: "room",
    capacity: "Double",
    priceSingle: 3000,
    priceDouble: 4500,
    description: "Air-conditioned comfort for those who prefer a cooler environment.",
    amenities: ["Air Conditioning", "Attached Bathroom", "WiFi", "Seating Area", "TV"],
    image: "https://www.sdjayur.com/wp-content/uploads/2024/06/deluxe-ac.jpg"
  },
  {
    id: 5,
    name: "Premium Non A/C Room",
    type: "room",
    capacity: "Double",
    priceSingle: 3000,
    priceDouble: 4500,
    description: "Premium amenities in a natural, non-air-conditioned setting.",
    amenities: ["Attached Bathroom", "WiFi", "Seating Area", "Larger Space", "Garden View"],
    image: "https://www.sdjayur.com/wp-content/uploads/2024/06/premium-nonac.jpg"
  },
  {
    id: 6,
    name: "Premium A/C Room",
    type: "room",
    capacity: "Double",
    priceSingle: 3500,
    priceDouble: 5200,
    description: "The ultimate room experience with premium amenities and climate control.",
    amenities: ["Air Conditioning", "Attached Bathroom", "WiFi", "Seating Area", "TV", "Mini Fridge"],
    image: "https://www.sdjayur.com/wp-content/uploads/2024/06/premium-ac.jpg"
  }
];

export const cottages = [
  {
    id: 1,
    name: "Vana",
    subtitle: "Forest View Cottage",
    type: "cottage",
    capacity: "Double",
    priceSingle: 5000,
    priceDouble: 7500,
    extraPerson: 1600,
    description: "Immerse yourself in nature with our Forest View cottage, surrounded by lush greenery.",
    amenities: ["Private Bathroom", "WiFi", "Balcony", "Nature View", "Seating Area"],
    image: "https://www.sdjayur.com/wp-content/uploads/2024/06/vana-cottage.jpg"
  },
  {
    id: 2,
    name: "Giri",
    subtitle: "Mountain View Cottage",
    type: "cottage",
    capacity: "Double",
    priceSingle: 4500,
    priceDouble: 6800,
    extraPerson: 1500,
    description: "Wake up to breathtaking views of the Western Ghats mountains.",
    amenities: ["Private Bathroom", "WiFi", "Mountain View", "Balcony", "Spacious"],
    image: "https://www.sdjayur.com/wp-content/uploads/2024/06/giri-cottage.jpg"
  },
  {
    id: 3,
    name: "Soma",
    subtitle: "Twin Cottage 1",
    type: "cottage",
    capacity: "Double",
    priceSingle: 5000,
    priceDouble: 7500,
    extraPerson: 1600,
    description: "A peaceful twin cottage perfect for two guests seeking tranquility.",
    amenities: ["Private Bathroom", "WiFi", "Garden View", "Patio", "Cozy Interior"],
    image: "https://www.sdjayur.com/wp-content/uploads/2024/06/soma-cottage.jpg"
  },
  {
    id: 4,
    name: "Surya",
    subtitle: "Twin Cottage 2",
    type: "cottage",
    capacity: "Double",
    priceSingle: 5000,
    priceDouble: 7500,
    extraPerson: 1600,
    description: "Another charming twin cottage with its own unique character.",
    amenities: ["Private Bathroom", "WiFi", "Garden View", "Patio", "Natural Light"],
    image: "https://www.sdjayur.com/wp-content/uploads/2024/06/surya-cottage.jpg"
  },
  {
    id: 5,
    name: "Aaranya",
    subtitle: "The Nature View Family Villa",
    type: "cottage",
    capacity: "Family",
    priceSingle: 7000,
    priceDouble: 10000,
    priceTriple: 12000,
    priceQuad: 14000,
    extraPerson: 1700,
    description: "Our flagship accommodation - a spacious family villa surrounded by nature.",
    amenities: ["Multiple Rooms", "Private Bathroom", "WiFi", "Large Balcony", "Family Area", "Stunning Views"],
    image: "https://www.sdjayur.com/wp-content/uploads/2024/06/aaranya-villa.jpg"
  }
];

export const accommodations = [...rooms, ...cottages];
