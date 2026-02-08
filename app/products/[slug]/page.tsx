import dbConnect from "@/lib/db";
import Product from "@/lib/models/Product";
import { notFound } from "next/navigation";
import AddToCartButton from "./AddToCartButton";
import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { ArrowLeft, Package, Truck, RotateCcw } from "lucide-react";
import ProductCard from "@/components/ProductCard";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;

  await dbConnect();

  const product = await Product.findOne({ slug, isActive: true })
    .populate("category", "name slug")
    .lean();

  if (!product) {
    notFound();
  }

  const serialized = JSON.parse(JSON.stringify(product));

  // Get related products
  const related = await Product.find({
    category: product.category._id,
    _id: { $ne: product._id },
    isActive: true,
  })
    .populate("category", "name slug")
    .limit(4)
    .lean();

  const serializedRelated = JSON.parse(JSON.stringify(related));

  const discount = serialized.compareAtPrice
    ? Math.round(
        ((serialized.compareAtPrice - serialized.price) / serialized.compareAtPrice) * 100
      )
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
        <Link href="/" className="hover:text-gray-700">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-gray-700">Products</Link>
        {serialized.category && (
          <>
            <span>/</span>
            <Link
              href={`/products?category=${serialized.category.slug}`}
              className="hover:text-gray-700"
            >
              {serialized.category.name}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="text-gray-900">{serialized.name}</span>
      </nav>

      <Link
        href="/products"
        className="inline-flex items-center text-sm text-indigo-600 hover:text-indigo-700 mb-6"
      >
        <ArrowLeft className="h-4 w-4 mr-1" /> Back to Products
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images */}
        <div>
          <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
            {serialized.images[0] ? (
              <Image
                src={serialized.images[0]}
                alt={serialized.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                <Package className="h-24 w-24" />
              </div>
            )}
            {discount > 0 && (
              <span className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded">
                -{discount}%
              </span>
            )}
          </div>
          {serialized.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3 mt-4">
              {serialized.images.slice(0, 4).map((img: string, i: number) => (
                <div
                  key={i}
                  className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden border-2 border-transparent hover:border-indigo-500 cursor-pointer"
                >
                  <Image
                    src={img}
                    alt={`${serialized.name} ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="100px"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          {serialized.category && (
            <Link
              href={`/products?category=${serialized.category.slug}`}
              className="text-sm text-indigo-600 font-medium uppercase tracking-wide hover:underline"
            >
              {serialized.category.name}
            </Link>
          )}
          <h1 className="text-3xl font-bold text-gray-900 mt-2">
            {serialized.name}
          </h1>

          <div className="flex items-center space-x-4 mt-4">
            <span className="text-3xl font-bold text-gray-900">
              {formatPrice(serialized.price)}
            </span>
            {serialized.compareAtPrice && serialized.compareAtPrice > serialized.price && (
              <span className="text-xl text-gray-500 line-through">
                {formatPrice(serialized.compareAtPrice)}
              </span>
            )}
          </div>

          <div className="mt-4 flex items-center space-x-2">
            {serialized.stock > 0 ? (
              <span className="text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full font-medium">
                In Stock ({serialized.stock} available)
              </span>
            ) : (
              <span className="text-sm text-red-600 bg-red-50 px-3 py-1 rounded-full font-medium">
                Out of Stock
              </span>
            )}
            <span className="text-sm text-gray-500">SKU: {serialized.sku}</span>
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-medium text-gray-900 mb-2">Description</h3>
            <p className="text-gray-600 leading-relaxed">{serialized.description}</p>
          </div>

          {serialized.tags?.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {serialized.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Add to Cart */}
          <div className="mt-8">
            <AddToCartButton product={serialized} />
          </div>

          {/* Shipping info */}
          <div className="mt-8 border-t pt-6 space-y-3">
            <div className="flex items-center space-x-3 text-sm text-gray-600">
              <Truck className="h-5 w-5 text-gray-400" />
              <span>Free shipping on orders over $100</span>
            </div>
            <div className="flex items-center space-x-3 text-sm text-gray-600">
              <RotateCcw className="h-5 w-5 text-gray-400" />
              <span>30-day return policy</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {serializedRelated.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Products</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {serializedRelated.map((p: any) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
