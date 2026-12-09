const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, 'properties.json');

// Initial Sri Lankan sample properties
const initialProperties = [
  {
    id: 1,
    title: "20 Perches Residential Bare Land in Horana",
    listingType: "Buy",
    propertyType: "Land",
    district: "Kalutara",
    city: "Horana",
    price: 9000000,
    priceLabel: "Rs. 450,000 per perch",
    size: "20 Perches",
    bedrooms: 0,
    bathrooms: 0,
    featured: true,
    addedDate: "Added today",
    agentName: "Bestmove Verified Partner",
    agentPhone: "+94 77 123 4567",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    description: "Clear deed (Sinnakkara) flat residential land located 1.5 km from Horana town center. 20ft wide carpeted access road, three-phase electricity, and pipe-borne water available."
  },
  {
    id: 2,
    title: "Modern 4-Bedroom Luxury Two-Storey House",
    listingType: "Buy",
    propertyType: "House",
    district: "Colombo",
    city: "Piliyandala",
    price: 38500000,
    priceLabel: "Rs. 38.5 Million",
    size: "12.5 Perches",
    bedrooms: 4,
    bathrooms: 3,
    featured: true,
    addedDate: "Added yesterday",
    agentName: "Metro Lanka Realty",
    agentPhone: "+94 71 987 6543",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
    description: "Architect-designed modern house in a peaceful gated neighborhood in Piliyandala. Includes rooftop terrace, landscaped garden, roller gate, and parking for 2 vehicles."
  },
  {
    id: 3,
    title: "15 Perches Commercial Land Facing Main Road",
    listingType: "Buy",
    propertyType: "Commercial",
    district: "Kalutara",
    city: "Panadura",
    price: 22500000,
    priceLabel: "Rs. 1.5 Million per perch",
    size: "15 Perches",
    bedrooms: 0,
    bathrooms: 0,
    featured: false,
    addedDate: "Added 2 days ago",
    agentName: "Southern Lands (Pvt) Ltd",
    agentPhone: "+94 76 555 4321",
    image: "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=800&q=80",
    description: "High-visibility commercial block ideal for a showroom, supermarket, or office complex in Panadura town limits."
  },
  {
    id: 4,
    title: "3-Bedroom Upstairs House for Monthly Rent",
    listingType: "Rent",
    propertyType: "House",
    district: "Colombo",
    city: "Nugegoda",
    price: 95000,
    priceLabel: "Rs. 95,000 / month",
    size: "1,800 sq.ft",
    bedrooms: 3,
    bathrooms: 2,
    featured: false,
    addedDate: "Added 3 days ago",
    agentName: "City Homes Colombo",
    agentPhone: "+94 70 222 3344",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    description: "Spacious newly painted upstairs unit with separate entrance, tiled floors, balcony, and covered parking. 5 minutes to High Level Road."
  },
  {
    id: 5,
    title: "Scenic 1-Acre Tea & Coconut Estate Land",
    listingType: "Buy",
    propertyType: "Land",
    district: "Galle",
    city: "Elpitiya",
    price: 16000000,
    priceLabel: "Rs. 16 Million (Total)",
    size: "1 Acre (160 Perches)",
    bedrooms: 0,
    bathrooms: 0,
    featured: true,
    addedDate: "Added 4 days ago",
    agentName: "Green Valley Properties",
    agentPhone: "+94 77 888 9900",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    description: "Cultivated estate with good monthly income, spring water stream, and panoramic mountain views. Ideal for eco-tourism or private villa."
  },
  {
    id: 6,
    title: "Luxury 2-Bedroom Apartment with City View",
    listingType: "Rent",
    propertyType: "Apartment",
    district: "Colombo",
    city: "Colombo 05",
    price: 165000,
    priceLabel: "Rs. 165,000 / month",
    size: "1,150 sq.ft",
    bedrooms: 2,
    bathrooms: 2,
    featured: true,
    addedDate: "Added 5 days ago",
    agentName: "Prime Residencies LK",
    agentPhone: "+94 77 444 1122",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
    description: "Fully furnished apartment with swimming pool, gym, 24/7 security, and backup generator in Havelock Town."
  }
];

// Helper to read/write JSON storage
function readProperties() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialProperties, null, 2));
    return initialProperties;
  }
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
}

function writeProperties(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Bestmove Sri Lanka API is active!' });
});

// GET all properties
app.get('/api/properties', (req, res) => {
  const properties = readProperties();
  res.json(properties);
});

// GET single property by ID
app.get('/api/properties/:id', (req, res) => {
  const properties = readProperties();
  const property = properties.find((p) => p.id === Number(req.params.id));
  if (!property) return res.status(404).json({ message: 'Property not found' });
  res.json(property);
});

// POST new property ad
app.post('/api/properties', (req, res) => {
  const properties = readProperties();
  const newProperty = {
    id: Date.now(),
    title: req.body.title,
    listingType: req.body.listingType || 'Buy',
    propertyType: req.body.propertyType || 'Land',
    district: req.body.district || 'Colombo',
    city: req.body.city || '',
    price: Number(req.body.price) || 0,
    priceLabel: req.body.priceLabel || `Rs. ${Number(req.body.price || 0).toLocaleString()}`,
    size: req.body.size || '',
    bedrooms: Number(req.body.bedrooms) || 0,
    bathrooms: Number(req.body.bathrooms) || 0,
    featured: true,
    addedDate: 'Just now',
    agentName: req.body.agentName || 'Property Owner',
    agentPhone: req.body.agentPhone || '',
    image:
      req.body.image ||
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
    description: req.body.description || '',
  };

  properties.unshift(newProperty);
  writeProperties(properties);
  res.status(201).json(newProperty);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Bestmove server running on http://localhost:${PORT}`);
});