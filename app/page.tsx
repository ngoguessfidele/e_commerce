import Link from "next/link";
import { Suspense } from "react";
import dbConnect from "@/lib/db";
import Product from "@/lib/models/Product";
import Category from "@/lib/models/Category";
import ProductCard from "@/components/ProductCard";
import DataFetchError from "@/components/DataFetchError";
import { ArrowRight, Truck, Shield, CreditCard, Headphones } from "lucide-react";

async function getFeaturedProducts() {
  try {
    await dbConnect();
    const products = await Product.find({ isActive: true, isFeatured: true })
      .populate("category", "name slug")
      .limit(8)
      .lean();
    return JSON.parse(JSON.stringify(products));
  } catch (error) {
    console.error("Failed to fetch featured products:", error);
    return null;
  }
}

async function getCategories() {
  try {
    await dbConnect();
    const categories = await Category.find({ isActive: true }).limit(6).lean();
    return JSON.parse(JSON.stringify(categories));
  } catch (error) {
    console.error("Failed to fetch categories:", error);
    return null;
  }
}

function CategoriesSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 animate-pulse">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="bg-white border rounded-lg p-6 text-center">
          <div className="h-8 w-8 bg-gray-200 rounded mx-auto mb-3" />
          <div className="h-4 bg-gray-200 rounded w-20 mx-auto" />
        </div>
      ))}
    </div>
  );
}

function ProductsSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-pulse">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="bg-white border rounded-lg overflow-hidden">
          <div className="aspect-square bg-gray-200" />
          <div className="p-4">
            <div className="h-3 bg-gray-100 rounded w-16 mb-2" />
            <div className="h-5 bg-gray-200 rounded w-3/4 mb-2" />
            <div className="h-5 bg-gray-200 rounded w-20" />
          </div>
        </div>
      ))}
    </div>
  );
}

async function CategoriesSection() {
  const categories = await getCategories();

  if (categories === null) {
    return <DataFetchError section="categories" />;
  }

  if (categories.length === 0) return null;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {categories.map((cat: any) => (
        <Link
          key={cat._id}
          href={`/products?category=${cat.slug}`}
          className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:shadow-md hover:border-indigo-300 transition group"
        >
          <div className="text-3xl mb-3">🏷️</div>
          <h3 className="font-medium text-gray-900 group-hover:text-indigo-600 transition text-sm">
            {cat.name}
          </h3>
        </Link>
      ))}
    </div>
  );
}

async function FeaturedProductsSection() {
  const featuredProducts = await getFeaturedProducts();

  if (featuredProducts === null) {
    return <DataFetchError section="featured products" />;
  }

  if (featuredProducts.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg border">
        <p className="text-gray-500 text-lg">No featured products yet.</p>
        <Link href="/products" className="text-indigo-600 hover:underline mt-2 inline-block">
          Browse all products
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {featuredProducts.map((product: any) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-linear-to-r from-indigo-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Discover Amazing Products
            </h1>
            <p className="text-lg md:text-xl text-indigo-100 mb-8">
              Shop the latest trends with unbeatable prices. Free shipping on
              orders over $100.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/products"
                className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition flex items-center"
              >
                Shop Now <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="/products?featured=true"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition"
              >
                View Featured
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Truck, title: "Free Shipping", desc: "On orders over $100" },
              { icon: Shield, title: "Secure Payment", desc: "100% secure checkout" },
              { icon: CreditCard, title: "Easy Returns", desc: "30-day return policy" },
              { icon: Headphones, title: "24/7 Support", desc: "Dedicated support" },
            ].map((feature) => (
              <div key={feature.title} className="flex items-center space-x-3">
                <feature.icon className="h-8 w-8 text-indigo-600 shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm">{feature.title}</h3>
                  <p className="text-xs text-gray-500">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Shop by Category</h2>
          <Link
            href="/products"
            className="text-indigo-600 hover:text-indigo-700 font-medium text-sm flex items-center"
          >
            View All <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
        <Suspense fallback={<CategoriesSkeleton />}>
          <CategoriesSection />
        </Suspense>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
          <Link
            href="/products"
            className="text-indigo-600 hover:text-indigo-700 font-medium text-sm flex items-center"
          >
            View All <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
        <Suspense fallback={<ProductsSkeleton />}>
          <FeaturedProductsSection />
        </Suspense>
      </section>

      {/* CTA */}
      <section className="bg-indigo-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Shopping?
          </h2>
          <p className="text-indigo-100 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers. Create an account and get 10%
            off your first order.
          </p>
          <Link
            href="/auth/register"
            className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-block"
          >
            Create Account
          </Link>
        </div>
      </section>
    </div>
  );
}
