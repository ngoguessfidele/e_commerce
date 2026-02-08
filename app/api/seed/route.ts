import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/lib/models/User";
import Category from "@/lib/models/Category";
import Product from "@/lib/models/Product";
import bcrypt from "bcryptjs";

// GET /api/seed - seed database with sample data
// Remove this route in production!
export async function GET() {
  try {
    await dbConnect();

    // Create admin user
    const adminPassword = await bcrypt.hash("admin123", 12);
    const admin = await User.findOneAndUpdate(
      { email: "admin@example.com" },
      {
        name: "Admin User",
        email: "admin@example.com",
        password: adminPassword,
        role: "admin",
      },
      { upsert: true, new: true }
    );

    // Create test customer
    const customerPassword = await bcrypt.hash("customer123", 12);
    await User.findOneAndUpdate(
      { email: "customer@example.com" },
      {
        name: "Test Customer",
        email: "customer@example.com",
        password: customerPassword,
        role: "customer",
      },
      { upsert: true, new: true }
    );

    // Create categories
    const categoryData = [
      { name: "Electronics", slug: "electronics", description: "Gadgets and devices" },
      { name: "Clothing", slug: "clothing", description: "Fashion and apparel" },
      { name: "Home & Garden", slug: "home-garden", description: "For your home" },
      { name: "Sports", slug: "sports", description: "Sports equipment and gear" },
      { name: "Books", slug: "books", description: "Books and reading" },
      { name: "Accessories", slug: "accessories", description: "Bags, jewelry, and more" },
    ];

    const categories: any[] = [];
    for (const cat of categoryData) {
      const category = await Category.findOneAndUpdate(
        { slug: cat.slug },
        { ...cat, isActive: true },
        { upsert: true, new: true }
      );
      categories.push(category);
    }

    // Create products
    const productData = [
      {
        name: "Wireless Bluetooth Headphones",
        slug: "wireless-bluetooth-headphones",
        description: "Premium noise-cancelling wireless headphones with 30-hour battery life. Features deep bass, comfortable over-ear design, and built-in microphone for calls.",
        price: 79.99,
        compareAtPrice: 129.99,
        category: categories[0]._id,
        images: [],
        sku: "WBH-001",
        stock: 50,
        isFeatured: true,
        tags: ["wireless", "bluetooth", "headphones", "audio"],
      },
      {
        name: "Smart Watch Pro",
        slug: "smart-watch-pro",
        description: "Advanced smartwatch with heart rate monitoring, GPS tracking, and 7-day battery life. Compatible with iOS and Android.",
        price: 199.99,
        compareAtPrice: 249.99,
        category: categories[0]._id,
        images: [],
        sku: "SWP-002",
        stock: 30,
        isFeatured: true,
        tags: ["smartwatch", "fitness", "wearable"],
      },
      {
        name: "USB-C Fast Charger",
        slug: "usb-c-fast-charger",
        description: "65W USB-C fast charger compatible with laptops, tablets, and phones. Compact design for travel.",
        price: 34.99,
        category: categories[0]._id,
        images: [],
        sku: "UCF-003",
        stock: 100,
        isFeatured: false,
        tags: ["charger", "usb-c", "fast-charging"],
      },
      {
        name: "Classic Denim Jacket",
        slug: "classic-denim-jacket",
        description: "Timeless denim jacket crafted from premium cotton. Features button closure, chest pockets, and a relaxed fit.",
        price: 89.99,
        compareAtPrice: 120.00,
        category: categories[1]._id,
        images: [],
        sku: "CDJ-004",
        stock: 25,
        isFeatured: true,
        tags: ["denim", "jacket", "fashion"],
      },
      {
        name: "Cotton T-Shirt Pack (3)",
        slug: "cotton-tshirt-pack",
        description: "Pack of 3 premium cotton t-shirts. Available in black, white, and gray. Comfortable and durable.",
        price: 39.99,
        category: categories[1]._id,
        images: [],
        sku: "CTP-005",
        stock: 75,
        isFeatured: false,
        tags: ["t-shirt", "cotton", "basics"],
      },
      {
        name: "Ceramic Plant Pot Set",
        slug: "ceramic-plant-pot-set",
        description: "Set of 3 handcrafted ceramic plant pots in different sizes. Modern minimalist design with drainage holes.",
        price: 44.99,
        category: categories[2]._id,
        images: [],
        sku: "CPP-006",
        stock: 40,
        isFeatured: true,
        tags: ["plants", "ceramic", "home-decor"],
      },
      {
        name: "LED Desk Lamp",
        slug: "led-desk-lamp",
        description: "Adjustable LED desk lamp with 5 brightness levels and 3 color temperatures. USB charging port included.",
        price: 54.99,
        compareAtPrice: 69.99,
        category: categories[2]._id,
        images: [],
        sku: "LDL-007",
        stock: 60,
        isFeatured: false,
        tags: ["lamp", "led", "desk", "office"],
      },
      {
        name: "Yoga Mat Premium",
        slug: "yoga-mat-premium",
        description: "Extra thick 6mm yoga mat with non-slip surface. Includes carrying strap. Perfect for home workouts.",
        price: 29.99,
        category: categories[3]._id,
        images: [],
        sku: "YMP-008",
        stock: 80,
        isFeatured: true,
        tags: ["yoga", "fitness", "exercise"],
      },
      {
        name: "Resistance Bands Set",
        slug: "resistance-bands-set",
        description: "Set of 5 resistance bands with different tension levels. Great for home gym workouts and rehabilitation.",
        price: 19.99,
        category: categories[3]._id,
        images: [],
        sku: "RBS-009",
        stock: 120,
        isFeatured: false,
        tags: ["resistance", "bands", "fitness", "workout"],
      },
      {
        name: "JavaScript: The Definitive Guide",
        slug: "javascript-definitive-guide",
        description: "Comprehensive guide to JavaScript programming. Covers ES2024 features, async programming, and modern frameworks.",
        price: 49.99,
        compareAtPrice: 59.99,
        category: categories[4]._id,
        images: [],
        sku: "JDG-010",
        stock: 35,
        isFeatured: true,
        tags: ["javascript", "programming", "book"],
      },
      {
        name: "Leather Crossbody Bag",
        slug: "leather-crossbody-bag",
        description: "Genuine leather crossbody bag with adjustable strap. Multiple compartments for organization.",
        price: 69.99,
        compareAtPrice: 99.99,
        category: categories[5]._id,
        images: [],
        sku: "LCB-011",
        stock: 20,
        isFeatured: true,
        tags: ["bag", "leather", "crossbody"],
      },
      {
        name: "Stainless Steel Water Bottle",
        slug: "stainless-steel-water-bottle",
        description: "Double-wall insulated water bottle. Keeps drinks cold for 24h or hot for 12h. BPA-free, 750ml capacity.",
        price: 24.99,
        category: categories[5]._id,
        images: [],
        sku: "SWB-012",
        stock: 90,
        isFeatured: false,
        tags: ["water-bottle", "stainless-steel", "eco-friendly"],
      },
    ];

    for (const prod of productData) {
      await Product.findOneAndUpdate(
        { sku: prod.sku },
        { ...prod, isActive: true },
        { upsert: true, new: true }
      );
    }

    return NextResponse.json({
      message: "Database seeded successfully!",
      data: {
        admin: "admin@example.com / admin123",
        customer: "customer@example.com / customer123",
        categories: categoryData.length,
        products: productData.length,
      },
    });
  } catch (error: any) {
    console.error("Seed error:", error);
    return NextResponse.json(
      { error: "Failed to seed database", details: error.message },
      { status: 500 }
    );
  }
}
