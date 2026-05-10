// Mock property data for the house rental platform - 50 Properties

const cities = ["New Delhi", "Mumbai", "Bangalore", "Pune", "Hyderabad", "Chennai", "Kolkata", "Ahmedabad"];
const areas = {
  "New Delhi": ["Connaught Place", "Dwarka", "Rohini", "Vasant Kunj", "Saket", "Hauz Khas"],
  "Mumbai": ["Bandra West", "Powai", "Juhu", "Andheri East", "Worli", "Lower Parel"],
  "Bangalore": ["Koramangala", "Whitefield", "Bellandur", "Indiranagar", "HSR Layout", "Electronic City"],
  "Pune": ["Hinjewadi", "Kothrud", "Viman Nagar", "Baner", "Wakad", "Aundh"],
  "Hyderabad": ["Gachibowli", "Hitech City", "Madhapur", "Kondapur", "Banjara Hills", "Jubilee Hills"],
  "Chennai": ["Anna Nagar", "T Nagar", "Velachery", "Adyar", "OMR", "Porur"],
  "Kolkata": ["Salt Lake", "Park Street", "Ballygunge", "New Town", "Rajarhat", "Alipore"],
  "Ahmedabad": ["Satellite", "Vastrapur", "Bodakdev", "Prahlad Nagar", "Thaltej", "Maninagar"]
};

const images = [
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
  "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80",
  "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
  "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&q=80",
  "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80",
  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
  "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80"
];

function generateProperty(id) {
  const city = cities[id % cities.length];
  const cityAreas = areas[city];
  const area = cityAreas[id % cityAreas.length];
  const bhkOptions = ["1BHK", "2BHK", "3BHK", "4BHK"];
  const bhk = bhkOptions[id % bhkOptions.length];
  const propertyTypes = ["Apartment", "Villa", "Studio", "Penthouse"];
  const propertyType = propertyTypes[id % propertyTypes.length];
  const furnishingTypes = ["Unfurnished", "Semi-Furnished", "Fully Furnished"];
  const furnishingType = furnishingTypes[id % furnishingTypes.length];
  
  const baseRent = propertyType === "Villa" ? 60000 : 
                   propertyType === "Penthouse" ? 80000 :
                   propertyType === "Studio" ? 15000 : 25000;
  const bhkMultiplier = bhk === "1BHK" ? 0.6 : bhk === "2BHK" ? 1 : bhk === "3BHK" ? 1.5 : 2;
  const rent = Math.round((baseRent * bhkMultiplier + (id * 1000)) / 1000) * 1000;
  const deposit = rent * 3;
  
  const sqft = bhk === "1BHK" ? 550 + (id * 10) : 
               bhk === "2BHK" ? 1100 + (id * 15) :
               bhk === "3BHK" ? 1650 + (id * 20) : 2500 + (id * 25);
  
  const allAmenities = ["Parking", "Gym", "WiFi", "Swimming Pool", "Security", "Power Backup", "Garden", "Club House", "Terrace", "Home Theater", "Pet Friendly"];
  const amenityCount = 4 + (id % 6);
  const amenities = [];
  for (let i = 0; i < amenityCount; i++) {
    const amenity = allAmenities[(id + i) % allAmenities.length];
    if (!amenities.includes(amenity)) {
      amenities.push(amenity);
    }
  }
  
  const isPetFriendly = amenities.includes("Pet Friendly");
  const rules = isPetFriendly ? 
    ["Pets Allowed", id % 2 === 0 ? "No Smoking" : "Smoking Allowed"] :
    ["No Pets", "No Smoking", id % 3 === 0 ? "Vegetarian Only" : "No Parties"];
  
  const daysToAdd = 5 + (id * 3);
  const availableDate = new Date("2026-05-01");
  availableDate.setDate(availableDate.getDate() + daysToAdd);
  
  const imageCount = 2 + (id % 3);
  const propertyImages = [];
  for (let i = 0; i < imageCount; i++) {
    propertyImages.push(images[(id + i) % images.length]);
  }
  
  const titles = [
    `Luxury ${bhk} ${propertyType} in ${area}`,
    `Modern ${bhk} ${propertyType} with Great Amenities`,
    `Spacious ${bhk} ${propertyType} Near IT Hub`,
    `Premium ${bhk} ${propertyType} with City View`,
    `Elegant ${bhk} ${propertyType} in Prime Location`,
    `Beautiful ${bhk} ${propertyType} with Garden`,
    `Cozy ${bhk} ${propertyType} Near Metro`,
    `Stunning ${bhk} ${propertyType} with Pool`,
    `Comfortable ${bhk} ${propertyType} for Families`,
    `Affordable ${bhk} ${propertyType} in ${area}`
  ];
  
  const descriptions = [
    `Spacious ${bhk} ${propertyType.toLowerCase()} with modern amenities in the heart of ${city}.`,
    `Well-maintained ${bhk} ${propertyType.toLowerCase()} perfect for ${bhk === "1BHK" ? "singles or couples" : "families"}.`,
    `Premium ${bhk} ${propertyType.toLowerCase()} with ${isPetFriendly ? "pet-friendly" : "excellent"} facilities.`,
    `Beautiful ${bhk} ${propertyType.toLowerCase()} in a prime location with easy access to all amenities.`,
    `Modern ${bhk} ${propertyType.toLowerCase()} designed for comfortable living.`
  ];
  
  return {
    id,
    title: titles[id % titles.length],
    rent,
    deposit,
    bhk,
    propertyType,
    furnishingType,
    location: `${area}, ${city}`,
    city,
    area,
    availableFrom: availableDate.toISOString().split('T')[0],
    amenities,
    images: propertyImages,
    description: descriptions[id % descriptions.length],
    rules,
    sqft: Math.round(sqft),
    isPetFriendly
  };
}

export const mockProperties = Array.from({ length: 50 }, (_, i) => generateProperty(i + 1));

// Location suggestions for autocomplete
export const locationSuggestions = [];
cities.forEach(city => {
  areas[city].forEach(area => {
    locationSuggestions.push({
      id: locationSuggestions.length + 1,
      name: `${area}, ${city}`,
      city,
      area
    });
  });
});

// Filter options
export const propertyTypes = ["Apartment", "Villa", "Studio", "Penthouse"];
export const bhkOptions = ["1BHK", "2BHK", "3BHK", "4BHK"];
export const furnishingTypes = ["Unfurnished", "Semi-Furnished", "Fully Furnished"];
export const amenityOptions = [
  "Parking",
  "Gym",
  "WiFi",
  "Swimming Pool",
  "Security",
  "Power Backup",
  "Garden",
  "Club House",
  "Terrace",
  "Home Theater",
  "Pet Friendly"
];
export const sortOptions = [
  { value: "price-low-high", label: "Price: Low to High" },
  { value: "price-high-low", label: "Price: High to Low" },
  { value: "newest", label: "Newest First" },
  { value: "available-soonest", label: "Available Soonest" }
];
