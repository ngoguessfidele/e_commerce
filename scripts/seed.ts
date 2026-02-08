// Seed script - Run: npx tsx scripts/seed.ts
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const MONGODB_URI = process.env.MONGODB_URI!;

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, default: "customer" },
  createdAt: { type: Date, default: Date.now },
});

const CategorySchema = new mongoose.Schema({
  name: String,
  slug: String,
  description: String,
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

const ProductSchema = new mongoose.Schema({
  name: String,
  slug: String,
  description: String,
  price: Number,
  compareAtPrice: Number,
  category: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
  images: [String],
  sku: String,
  stock: Number,
  isActive: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
  tags: [String],
  ratings: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

const User = mongoose.models.User || mongoose.model("User", UserSchema);
const Category =
  mongoose.models.Category || mongoose.model("Category", CategorySchema);
const Product =
  mongoose.models.Product || mongoose.model("Product", ProductSchema);

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

async function seed() {
  console.log("Connecting to MongoDB...");
  await mongoose.connect(MONGODB_URI);
  console.log("Connected!");

  // Clear existing data
  await User.deleteMany({});
  await Category.deleteMany({});
  await Product.deleteMany({});
  console.log("Cleared existing data");

  // Create admin user
  const hashedPassword = await bcrypt.hash("admin123", 12);
  const admin = await User.create({
    name: "Admin User",
    email: "admin@example.com",
    password: hashedPassword,
    role: "admin",
  });

  // Create test customer
  const customerPassword = await bcrypt.hash("customer123", 12);
  await User.create({
    name: "John Customer",
    email: "customer@example.com",
    password: customerPassword,
    role: "customer",
  });
  console.log("Created users: admin@example.com / admin123 & customer@example.com / customer123");

  // Create categories
  const categoriesData = [
    { name: "Electronics", description: "Phones, laptops, gadgets and more" },
    { name: "Clothing", description: "Men's and women's apparel" },
    { name: "Home & Garden", description: "Furniture, decor, and garden supplies" },
    { name: "Sports & Outdoors", description: "Sports equipment and outdoor gear" },
    { name: "Books", description: "Fiction, non-fiction, and educational books" },
    { name: "Accessories", description: "Watches, jewelry, bags and more" },
  ];

  const categories = await Category.insertMany(
    categoriesData.map((c) => ({ ...c, slug: slugify(c.name) }))
  );
  console.log(`Created ${categories.length} categories`);

  // Create products
  const productsData = [
    {
      name: "Wireless Bluetooth Headphones",
      description:
        "Premium over-ear wireless headphones with active noise cancellation, 30-hour battery life, and built-in microphone. Crystal clear audio with deep bass response. Perfect for commutes, workouts, and work-from-home setups.",
      price: 79.99,
      compareAtPrice: 129.99,
      category: categories[0]._id,
      sku: "WBH-001",
      stock: 50,
      isFeatured: true,
      tags: ["electronics", "audio", "wireless", "headphones"],
    },
    {
      name: "Smart Watch Pro",
      description:
        "Advanced fitness smartwatch with heart rate monitor, GPS tracking, sleep analysis, and 7-day battery. Water resistant up to 50m. Compatible with iOS and Android.",
      price: 199.99,
      compareAtPrice: 249.99,
      category: categories[0]._id,
      sku: "SWP-002",
      stock: 30,
      isFeatured: true,
      tags: ["electronics", "wearable", "fitness", "smartwatch"],
    },
    {
      name: "USB-C Laptop Charger 65W",
      description:
        "Universal 65W USB-C fast charger compatible with most laptops, tablets, and phones. Compact design with foldable prongs for easy travel. GaN technology for efficient power delivery.",
      price: 34.99,
      category: categories[0]._id,
      sku: "ULC-003",
      stock: 100,
      tags: ["electronics", "charger", "usb-c"],
    },
    {
      name: "Classic Cotton T-Shirt",
      description:
        "Premium 100% organic cotton crew-neck t-shirt. Pre-shrunk fabric with reinforced seams. Available in multiple colors. Comfortable, breathable, and perfect for everyday wear.",
      price: 24.99,
      compareAtPrice: 39.99,
      category: categories[1]._id,
      sku: "CCT-004",
      stock: 200,
      isFeatured: true,
      tags: ["clothing", "t-shirt", "cotton", "casual"],
    },
    {
      name: "Slim Fit Denim Jeans",
      description:
        "Modern slim fit jeans made from premium stretch denim. Classic 5-pocket design with comfortable fit. Machine washable with lasting color retention.",
      price: 59.99,
      category: categories[1]._id,
      sku: "SFJ-005",
      stock: 80,
      tags: ["clothing", "jeans", "denim", "casual"],
    },
    {
      name: "Winter Parka Jacket",
      description:
        "Warm insulated winter parka with faux fur-lined hood. Waterproof outer shell with multiple pockets. Rated for temperatures down to -20°F.",
      price: 149.99,
      compareAtPrice: 199.99,
      category: categories[1]._id,
      sku: "WPJ-006",
      stock: 40,
      tags: ["clothing", "jacket", "winter", "outerwear"],
    },
    {
      name: "Minimalist Desk Lamp",
      description:
        "LED desk lamp with adjustable brightness and color temperature. Touch control with memory function. USB charging port included. Sleek modern design for home offices.",
      price: 44.99,
      category: categories[2]._id,
      sku: "MDL-007",
      stock: 60,
      isFeatured: true,
      tags: ["home", "lighting", "desk", "led"],
    },
    {
      name: "Ceramic Plant Pot Set",
      description:
        "Set of 3 modern ceramic plant pots with drainage holes and bamboo trays. Perfect for succulents and small plants. Matte finish in neutral tones.",
      price: 29.99,
      category: categories[2]._id,
      sku: "CPP-008",
      stock: 45,
      tags: ["home", "garden", "decor", "ceramic"],
    },
    {
      name: "Yoga Mat Premium",
      description:
        "Extra thick 6mm non-slip yoga mat with alignment lines. Made from eco-friendly TPE material. Includes carrying strap. Perfect for yoga, pilates, and floor exercises.",
      price: 39.99,
      compareAtPrice: 54.99,
      category: categories[3]._id,
      sku: "YMP-009",
      stock: 70,
      tags: ["sports", "yoga", "fitness", "mat"],
    },
    {
      name: "Stainless Steel Water Bottle",
      description:
        "Double-wall insulated 32oz water bottle. Keeps drinks cold for 24 hours or hot for 12 hours. BPA-free with leak-proof lid. Perfect for workouts and outdoor activities.",
      price: 19.99,
      category: categories[3]._id,
      sku: "SSW-010",
      stock: 150,
      isFeatured: true,
      tags: ["sports", "outdoors", "hydration", "bottle"],
    },
    {
      name: "The Art of Programming",
      description:
        "A comprehensive guide to modern software development practices. Covers design patterns, clean code principles, and real-world project examples. Perfect for beginners and intermediate developers.",
      price: 34.99,
      category: categories[4]._id,
      sku: "TAP-011",
      stock: 90,
      tags: ["books", "programming", "education", "software"],
    },
    {
      name: "Leather Crossbody Bag",
      description:
        "Genuine leather crossbody bag with adjustable strap. Multiple compartments for phone, wallet, and essentials. Classic design suitable for daily use and travel.",
      price: 89.99,
      compareAtPrice: 120.00,
      category: categories[5]._id,
      sku: "LCB-012",
      stock: 35,
      isFeatured: true,
      tags: ["accessories", "bag", "leather", "crossbody"],
    },
  ];

  const products = await Product.insertMany(
    productsData.map((p) => ({ ...p, slug: slugify(p.name) }))
  );
  console.log(`Created ${products.length} products`);

  console.log("\n✅ Database seeded successfully!");
  console.log("\nTest Accounts:");
  console.log("  Admin:    admin@example.com / admin123");
  console.log("  Customer: customer@example.com / customer123");

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
