const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// ========== SHIRT TROZER - 90 LUXURY PRODUCTS (30 per category) ==========

// Men's Collection - 30 Products
const menProducts = [];
for (let i = 1; i <= 30; i++) {
  const names = [
    "Spirit Black Edition", "Spirit Blue Label", "Spirit Gold Signature", 
    "Spirit White Luxury", "Spirit Velvet Night", "Spirit Linen Summer",
    "Spirit Denim Blue", "Spirit Oxford Formal", "Spirit Checkered Casual", 
    "Spirit Silk Evening", "Spirit Cotton Classic", "Spirit Royal Collection",
    "Spirit Executive", "Spirit Party Wear", "Spirit Wedding Special",
    "Spirit Casual Fit", "Spirit Slim Fit", "Spirit Regular Fit",
    "Spirit Premium Cotton", "Spirit Italian Linen", "Spirit French Cuff",
    "Spirit Modern Classic", "Spirit Street Style", "Spirit Business Class",
    "Spirit Weekend Casual", "Spirit Evening Luxe", "Spirit Summer Breeze",
    "Spirit Winter Wool", "Spirit Signature", "Spirit Limited Edition"
  ];
  const prices = [38, 42, 45, 48, 49, 52, 55, 59, 65, 69, 72, 75, 79, 85, 89, 95, 99, 109, 119, 129, 139, 149, 159, 169, 179, 189, 199, 219, 249, 299];
  const originalPrices = [65, 75, 79, 85, 89, 95, 99, 109, 119, 129, 139, 149, 159, 169, 179, 189, 199, 219, 239, 259, 279, 299, 319, 339, 359, 379, 399, 439, 479, 499];
  const badges = ["", "BESTSELLER", "NEW", "LIMITED", "PREMIUM", "HOT", "TRENDING", "LUXURY", ""];
  
  menProducts.push({
    id: i,
    name: `${names[i-1]} Shirt`,
    price: `$${prices[i-1]}`,
    originalPrice: `$${originalPrices[i-1]}`,
    image: `https://placehold.co/600x400/1a1a1a/gold?text=Men+${i}`,
    category: "men",
    badge: badges[i % badges.length]
  });
}

// Women's Collection - 30 Products
// Women's Collection - 30 Products with REAL UNSPlLASH IMAGES
const womenProducts = [
  { id: 31, name: "Spirit Silk Blouse", price: "$55", originalPrice: "$95", image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600", category: "women", badge: "BESTSELLER" },
  { id: 32, name: "Spirit Evening Gown", price: "$89", originalPrice: "$159", image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600", category: "women", badge: "LUXURY" },
  { id: 33, name: "Spirit Cocktail Dress", price: "$65", originalPrice: "$119", image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600", category: "women", badge: "NEW" },
  { id: 34, name: "Spirit Cashmere Sweater", price: "$72", originalPrice: "$139", image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600", category: "women", badge: "" },
  { id: 35, name: "Spirit Palazzo Set", price: "$59", originalPrice: "$99", image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600", category: "women", badge: "TRENDING" },
  { id: 36, name: "Spirit Office Blazer", price: "$79", originalPrice: "$149", image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=600", category: "women", badge: "" },
  { id: 37, name: "Spirit Maxi Dress", price: "$85", originalPrice: "$159", image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600", category: "women", badge: "BESTSELLER" },
  { id: 38, name: "Spirit Crop Top Set", price: "$49", originalPrice: "$89", image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600", category: "women", badge: "NEW" },
  { id: 39, name: "Spirit Velvet Dress", price: "$95", originalPrice: "$179", image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600", category: "women", badge: "PREMIUM" },
  { id: 40, name: "Spirit Summer Floral", price: "$42", originalPrice: "$75", image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600", category: "women", badge: "" },
  { id: 41, name: "Spirit Linen Dress", price: "$58", originalPrice: "$109", image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600", category: "women", badge: "" },
  { id: 42, name: "Spirit Knit Top", price: "$48", originalPrice: "$89", image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600", category: "women", badge: "NEW" },
  { id: 43, name: "Spirit Leather Jacket", price: "$129", originalPrice: "$249", image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=600", category: "women", badge: "PREMIUM" },
  { id: 44, name: "Spirit Denim Jacket", price: "$69", originalPrice: "$129", image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600", category: "women", badge: "" },
  { id: 45, name: "Spirit Party Gown", price: "$99", originalPrice: "$189", image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600", category: "women", badge: "HOT" },
  { id: 46, name: "Spirit Bridal Collection", price: "$199", originalPrice: "$399", image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600", category: "women", badge: "LUXURY" },
  { id: 47, name: "Spirit Casual Top", price: "$35", originalPrice: "$65", image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600", category: "women", badge: "" },
  { id: 48, name: "Spirit Mini Dress", price: "$52", originalPrice: "$95", image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600", category: "women", badge: "BESTSELLER" },
  { id: 49, name: "Spirit Midi Dress", price: "$62", originalPrice: "$115", image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600", category: "women", badge: "" },
  { id: 50, name: "Spirit Bodycon Dress", price: "$59", originalPrice: "$109", image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600", category: "women", badge: "TRENDING" },
  { id: 51, name: "Spirit A-Line Skirt", price: "$45", originalPrice: "$85", image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600", category: "women", badge: "" },
  { id: 52, name: "Spirit Pencil Skirt", price: "$48", originalPrice: "$89", image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600", category: "women", badge: "" },
  { id: 53, name: "Spirit Wide Leg Pants", price: "$55", originalPrice: "$99", image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600", category: "women", badge: "NEW" },
  { id: 54, name: "Spirit Jumpsuit", price: "$79", originalPrice: "$149", image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600", category: "women", badge: "" },
  { id: 55, name: "Spirit Blazer Set", price: "$99", originalPrice: "$189", image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=600", category: "women", badge: "PREMIUM" },
  { id: 56, name: "Spirit Trench Coat", price: "$119", originalPrice: "$229", image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600", category: "women", badge: "LUXURY" },
  { id: 57, name: "Spirit Boho Dress", price: "$65", originalPrice: "$119", image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600", category: "women", badge: "" },
  { id: 58, name: "Spirit Beach Cover", price: "$39", originalPrice: "$75", image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600", category: "women", badge: "" },
  { id: 59, name: "Spirit Night Gown", price: "$49", originalPrice: "$89", image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600", category: "women", badge: "" },
  { id: 60, name: "Spirit Lounge Set", price: "$55", originalPrice: "$99", image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600", category: "women", badge: "NEW" }
];

// Accessories Collection - 30 Products
// Accessories Collection - 30 Products with REAL UNSPLASH IMAGES
const accessoriesProducts = [
  { id: 61, name: "Spirit Leather Belt", price: "$29", originalPrice: "$59", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600", category: "accessories", badge: "" },
  { id: 62, name: "Spirit Gold Watch", price: "$149", originalPrice: "$299", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600", category: "accessories", badge: "HOT" },
  { id: 63, name: "Spirit Aviator Sunglasses", price: "$39", originalPrice: "$79", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600", category: "accessories", badge: "" },
  { id: 64, name: "Spirit Leather Wallet", price: "$35", originalPrice: "$69", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600", category: "accessories", badge: "BESTSELLER" },
  { id: 65, name: "Spirit Silk Tie", price: "$25", originalPrice: "$49", image: "https://images.unsplash.com/photo-1589756823695-9b0bbf58e1e3?w=600", category: "accessories", badge: "" },
  { id: 66, name: "Spirit Cufflinks Set", price: "$45", originalPrice: "$89", image: "https://images.unsplash.com/photo-1611653298740-9b7b4e33aa91?w=600", category: "accessories", badge: "PREMIUM" },
  { id: 67, name: "Spirit Leather Backpack", price: "$99", originalPrice: "$199", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600", category: "accessories", badge: "LUXURY" },
  { id: 68, name: "Spirit Sunglasses Gold", price: "$59", originalPrice: "$119", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600", category: "accessories", badge: "NEW" },
  { id: 69, name: "Spirit Wallet Black", price: "$39", originalPrice: "$79", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600", category: "accessories", badge: "" },
  { id: 70, name: "Spirit Belt Brown", price: "$32", originalPrice: "$65", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600", category: "accessories", badge: "" },
  { id: 71, name: "Spirit Silver Watch", price: "$99", originalPrice: "$199", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600", category: "accessories", badge: "" },
  { id: 72, name: "Spirit Chronograph Watch", price: "$129", originalPrice: "$259", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600", category: "accessories", badge: "PREMIUM" },
  { id: 73, name: "Spirit Bracelet", price: "$49", originalPrice: "$99", image: "https://images.unsplash.com/photo-1611653298740-9b7b4e33aa91?w=600", category: "accessories", badge: "" },
  { id: 74, name: "Spirit Necklace", price: "$79", originalPrice: "$159", image: "https://images.unsplash.com/photo-1611653298740-9b7b4e33aa91?w=600", category: "accessories", badge: "HOT" },
  { id: 75, name: "Spirit Earrings", price: "$59", originalPrice: "$119", image: "https://images.unsplash.com/photo-1611653298740-9b7b4e33aa91?w=600", category: "accessories", badge: "" },
  { id: 76, name: "Spirit Scarf", price: "$35", originalPrice: "$69", image: "https://images.unsplash.com/photo-1589756823695-9b0bbf58e1e3?w=600", category: "accessories", badge: "" },
  { id: 77, name: "Spirit Cap", price: "$25", originalPrice: "$49", image: "https://images.unsplash.com/photo-1589756823695-9b0bbf58e1e3?w=600", category: "accessories", badge: "" },
  { id: 78, name: "Spirit Beanie", price: "$29", originalPrice: "$55", image: "https://images.unsplash.com/photo-1589756823695-9b0bbf58e1e3?w=600", category: "accessories", badge: "" },
  { id: 79, name: "Spirit Phone Case", price: "$19", originalPrice: "$39", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600", category: "accessories", badge: "" },
  { id: 80, name: "Spirit Laptop Bag", price: "$89", originalPrice: "$179", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600", category: "accessories", badge: "" },
  { id: 81, name: "Spirit Duffle Bag", price: "$79", originalPrice: "$159", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600", category: "accessories", badge: "" },
  { id: 82, name: "Spirit Tote Bag", price: "$69", originalPrice: "$139", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600", category: "accessories", badge: "NEW" },
  { id: 83, name: "Spirit Crossbody Bag", price: "$59", originalPrice: "$119", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600", category: "accessories", badge: "" },
  { id: 84, name: "Spirit Clutch", price: "$49", originalPrice: "$99", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600", category: "accessories", badge: "BESTSELLER" },
  { id: 85, name: "Spirit Wallet Set", price: "$45", originalPrice: "$89", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600", category: "accessories", badge: "" },
  { id: 86, name: "Spirit Ring", price: "$39", originalPrice: "$79", image: "https://images.unsplash.com/photo-1611653298740-9b7b4e33aa91?w=600", category: "accessories", badge: "" },
  { id: 87, name: "Spirit Brooch", price: "$55", originalPrice: "$109", image: "https://images.unsplash.com/photo-1611653298740-9b7b4e33aa91?w=600", category: "accessories", badge: "PREMIUM" },
  { id: 88, name: "Spirit Gloves", price: "$29", originalPrice: "$59", image: "https://images.unsplash.com/photo-1589756823695-9b0bbf58e1e3?w=600", category: "accessories", badge: "" },
  { id: 89, name: "Spirit Socks Set", price: "$19", originalPrice: "$39", image: "https://images.unsplash.com/photo-1589756823695-9b0bbf58e1e3?w=600", category: "accessories", badge: "" },
  { id: 90, name: "Spirit Travel Set", price: "$99", originalPrice: "$199", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600", category: "accessories", badge: "LUXURY" }
];

const products = {
  men: menProducts,
  women: womenProducts,
  accessories: accessoriesProducts
};

// API Endpoints
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'SHIRT TROZER Backend Running' });
});

app.get('/api/products', (req, res) => {
  const { category, featured } = req.query;
  let allProducts = [...products.men, ...products.women, ...products.accessories];

  if (category) {
    const selected = category.toLowerCase();
    allProducts = allProducts.filter((product) => product.category === selected);
  }

  if (featured === 'true') {
    allProducts = allProducts.filter((product) => product.badge && product.badge.length > 0);
  }

  res.json({
    count: allProducts.length,
    products: allProducts
  });
});

app.get('/api/products/featured', (req, res) => {
  const featuredProducts = [...products.men, ...products.women, ...products.accessories].filter(
    (product) => product.badge && product.badge.length > 0
  );

  res.json({
    count: featuredProducts.length,
    products: featuredProducts
  });
});

app.get('/api/products/:category', (req, res) => {
  const category = req.params.category;
  const categoryMap = {
    'men': products.men,
    'women': products.women,
    'accessories': products.accessories
  };
  
  if (categoryMap[category]) {
    res.json(categoryMap[category]);
  } else {
    res.status(404).json({ error: 'Category not found' });
  }
});

app.get('/api/all-products', (req, res) => {
  const all = [...products.men, ...products.women, ...products.accessories];
  res.json(all);
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  console.log(`Contact from ${name} (${email}): ${message}`);
  res.json({ message: 'Message sent successfully!' });
});


app.get('/', (req, res) => {
  res.send('SHIRT TROZER API RUNNING 🚀')
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✨ SHIRT TROZER Backend Running ✨`);
  console.log(`📍 Server running on port ${PORT}`);
  console.log(`📦 Men: ${products.men.length} products`);
  console.log(`📦 Women: ${products.women.length} products`);
  console.log(`📦 Accessories: ${products.accessories.length} products`);
  console.log(`📦 TOTAL: 90 PRODUCTS! 🎉`);
});