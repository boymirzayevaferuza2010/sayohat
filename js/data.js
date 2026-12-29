// data.js - Demo data for SAYOHAT.UZ
const destinations = [
  {
    id: 1,
    name: { uz: "Samarqand", ru: "Самарканд", en: "Samarkand" },
    region: "Samarqand",
    description: { uz: "Registon maydoni va qadimiy me'morchilik markazi", ru: "Площадь Регистан и центр древней архитектуры", en: "Registan Square and ancient architecture center" },
    image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800",
    rating: 4.9,
    popular: true
  },
  {
    id: 2,
    name: { uz: "Buxoro", ru: "Бухара", en: "Bukhara" },
    region: "Buxoro",
    description: { uz: "Ichan Qal'a va tarixiy shahar", ru: "Ичан-Кала и исторический город", en: "Ichan Qala and historic city" },
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800",
    rating: 4.8,
    popular: true
  },
  {
    id: 3,
    name: { uz: "Xiva", ru: "Хива", en: "Khiva" },
    region: "Xorazm",
    description: { uz: "Ichan Qal'a muzeyi", ru: "Музей-заповедник Ичан-Кала", en: "Ichan Qala museum" },
    image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800",
    rating: 4.7,
    popular: true
  },
  {
    id: 4,
    name: { uz: "Toshkent", ru: "Ташкент", en: "Tashkent" },
    region: "Toshkent",
    description: { uz: "Zamonaviy poytaxt", ru: "Современная столица", en: "Modern capital" },
    image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800",
    rating: 4.5,
    popular: false
  },
  {
    id: 5,
    name: { uz: "Shahrisabz", ru: "Шахрисабз", en: "Shahrisabz" },
    region: "Qashqadaryo",
    description: { uz: "Amir Temur vatani", ru: "Родина Амира Темура", en: "Homeland of Amir Temur" },
    image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800",
    rating: 4.6,
    popular: true
  }
];

const hotels = [
  {
    id: 1,
    name: "Registon Plaza",
    destinationId: 1,
    price: 800000,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
    amenities: ["WiFi", "Breakfast", "Pool", "Spa"]
  },
  {
    id: 2,
    name: "Bukhara Palace",
    destinationId: 2,
    price: 650000,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800",
    amenities: ["WiFi", "Restaurant", "AC"]
  },
  {
    id: 3,
    name: "Khiva Orient",
    destinationId: 3,
    price: 500000,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    amenities: ["WiFi", "Breakfast"]
  }
];

const tours = [
  {
    id: 1,
    title: { uz: "3 kunlik Samarqand", ru: "3 дня Самарканд", en: "3-day Samarkand" },
    duration: 3,
    price: 1500000,
    destinations: [1],
    type: "historical",
    image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800"
  },
  {
    id: 2,
    title: { uz: "Oilaviy Buxoro", ru: "Семейный Бухара", en: "Family Bukhara" },
    duration: 2,
    price: 1200000,
    destinations: [2],
    type: "family",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800"
  }
];

const foods = [
  {
    id: 1,
    name: { uz: "Palov", ru: "Плов", en: "Pilaf" },
    region: "Samarqand",
    description: { uz: "Milliy taom", ru: "Национальное блюдо", en: "National dish" },
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800"
  }
];

const blogs = [
  {
    id: 1,
    title: { uz: "Samarqand sayohati", ru: "Путешествие в Самарканд", en: "Samarkand trip" },
    excerpt: "Registon haqida",
    image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800",
    date: "2025-01-15"
  }
];

// Export for use
if (typeof module !== 'undefined') module.exports = { destinations, hotels, tours, foods, blogs };
