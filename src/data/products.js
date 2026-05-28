const products = [
  {
    id: 1,
    name: "Regal Noir Silk Shirt",
    category: "men",
    price: 420,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
    description: "Hand-finished silk shirt in deep noir with signature gold piping."
  },
  {
    id: 2,
    name: "Imperial Tailored Trousers",
    category: "men",
    price: 510,
    featured: false,
    image:
      "https://images.unsplash.com/photo-1593032465171-8bd05f1747ce?auto=format&fit=crop&w=1200&q=80",
    description: "Sharp tailored trousers crafted from premium Italian wool blend."
  },
  {
    id: 3,
    name: "Midnight Crest Satin Shirt",
    category: "men",
    price: 460,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1200&q=80",
    description: "Satin statement shirt with crest embroidery and couture cuff finish."
  },
  {
    id: 4,
    name: "Sovereign Pleated Trousers",
    category: "men",
    price: 540,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=1200&q=80",
    description: "Structured pleated silhouette designed for modern luxury evenings."
  },
  {
    id: 5,
    name: "Obsidian Monogram Evening Shirt",
    category: "men",
    price: 595,
    featured: false,
    image:
      "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?auto=format&fit=crop&w=1200&q=80",
    description: "Monogram-woven evening shirt with polished obsidian buttons."
  },
  {
    id: 6,
    name: "Aurora Gold-Thread Blouse",
    category: "women",
    price: 480,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1200&q=80",
    description: "Gold-thread woven blouse inspired by classic Parisian ateliers."
  },
  {
    id: 7,
    name: "Velvet Drape Signature Trousers",
    category: "women",
    price: 560,
    featured: false,
    image:
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1200&q=80",
    description: "Flowing drape trousers in velvet-touch finish for elevated styling."
  },
  {
    id: 8,
    name: "Noir Atelier Silk Shirt",
    category: "women",
    price: 530,
    featured: false,
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
    description: "Silk atelier shirt with sculpted shoulders and soft golden sheen."
  },
  {
    id: 9,
    name: "Empress Wide-Leg Trousers",
    category: "women",
    price: 590,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1200&q=80",
    description: "Wide-leg couture trousers designed with refined movement and grace."
  },
  {
    id: 10,
    name: "Lumière Embellished Shirt",
    category: "women",
    price: 640,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
    description: "Crystal-embellished shirt for statement luxury events and soirées."
  },
  {
    id: 11,
    name: "Medusa Gold Buckle Belt",
    category: "accessories",
    price: 350,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=1200&q=80",
    description: "Iconic leather belt finished with sculpted gold buckle hardware."
  },
  {
    id: 12,
    name: "Signature Leather Card Holder",
    category: "accessories",
    price: 320,
    featured: false,
    image:
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1200&q=80",
    description: "Supple leather card holder with signature house insignia embossing."
  },
  {
    id: 13,
    name: "Nocturne Crystal Cufflinks",
    category: "accessories",
    price: 290,
    featured: false,
    image:
      "https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?auto=format&fit=crop&w=1200&q=80",
    description: "Midnight crystal cufflinks that add tailored brilliance to formal wear."
  },
  {
    id: 14,
    name: "House Crest Silk Scarf",
    category: "accessories",
    price: 410,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1601762603339-fd61e28b698a?auto=format&fit=crop&w=1200&q=80",
    description: "Lightweight silk scarf featuring the SHIRT TROZER heritage crest."
  },
  {
    id: 15,
    name: "Royal Chronograph Bracelet",
    category: "accessories",
    price: 720,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1200&q=80",
    description: "Luxury chronograph bracelet with a polished black-and-gold finish."
  }
];

module.exports = products;
