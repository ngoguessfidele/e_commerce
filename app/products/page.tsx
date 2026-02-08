import dbConnect from "@/lib/db";
import Product from "@/lib/models/Product";
import Category from "@/lib/models/Category";
import ProductCard from "@/components/ProductCard";
import Pagination from "@/components/Pagination";
import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";

interface Props {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}

export default async function ProductsPage({ searchParams }: Props) {
  const params = await searchParams;
  const page = parseInt(params.page || "1");
  const category = params.category || "";
  const search = params.search || "";
  const minPrice = params.minPrice || "";
  const maxPrice = params.maxPrice || "";
  const sort = params.sort || "createdAt";
  const order = params.order || "desc";

  await dbConnect();

  // Build query
  const query: any = { isActive: true };

  if (category) {
    const cat = await Category.findOne({ slug: category });
    if (cat) query.category = cat._id;
  }

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
      { tags: { $in: [new RegExp(search, "i")] } },
    ];
  }

  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = parseFloat(minPrice);
    if (maxPrice) query.price.$lte = parseFloat(maxPrice);
  }

  if (params.featured === "true") {
    query.isFeatured = true;
  }

  const limit = 12;
  const skip = (page - 1) * limit;
  const sortObj: any = { [sort]: order === "asc" ? 1 : -1 };

  const [products, total, categories] = await Promise.all([
    Product.find(query)
      .populate("category", "name slug")
      .sort(sortObj)
      .skip(skip)
      .limit(limit)
      .lean(),
    Product.countDocuments(query),
    Category.find({ isActive: true }).sort({ name: 1 }).lean(),
  ]);

  const totalPages = Math.ceil(total / limit);
  const serializedProducts = JSON.parse(JSON.stringify(products));
  const serializedCategories = JSON.parse(JSON.stringify(categories));

  // Build current search params for pagination
  const currentParams: Record<string, string> = {};
  if (category) currentParams.category = category;
  if (search) currentParams.search = search;
  if (minPrice) currentParams.minPrice = minPrice;
  if (maxPrice) currentParams.maxPrice = maxPrice;
  if (sort !== "createdAt") currentParams.sort = sort;
  if (order !== "desc") currentParams.order = order;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {search ? `Search: "${search}"` : category ? `Category: ${category}` : "All Products"}
          </h1>
          <p className="text-gray-500 mt-1">{total} products found</p>
        </div>

        {/* Sort */}
        <div className="flex items-center space-x-4 mt-4 md:mt-0">
          <SlidersHorizontal className="h-5 w-5 text-gray-400" />
          <div className="flex space-x-2">
            {[
              { label: "Newest", sort: "createdAt", order: "desc" },
              { label: "Price: Low", sort: "price", order: "asc" },
              { label: "Price: High", sort: "price", order: "desc" },
              { label: "Name", sort: "name", order: "asc" },
            ].map((opt) => {
              const isActive = sort === opt.sort && order === opt.order;
              const sortParams = new URLSearchParams(currentParams);
              sortParams.set("sort", opt.sort);
              sortParams.set("order", opt.order);
              return (
                <Link
                  key={opt.label}
                  href={`/products?${sortParams.toString()}`}
                  className={`px-3 py-1.5 text-sm rounded-lg border ${
                    isActive
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "border-gray-300 text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {opt.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="lg:w-64 flex-shrink-0">
          <div className="bg-white border rounded-lg p-6 sticky top-24">
            <h3 className="font-semibold text-gray-900 mb-4">Filters</h3>

            {/* Categories */}
            <div className="mb-6">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Categories</h4>
              <div className="space-y-1">
                <Link
                  href="/products"
                  className={`block text-sm px-2 py-1 rounded ${
                    !category ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  All Categories
                </Link>
                {serializedCategories.map((cat: any) => (
                  <Link
                    key={cat._id}
                    href={`/products?category=${cat.slug}`}
                    className={`block text-sm px-2 py-1 rounded ${
                      category === cat.slug
                        ? "bg-indigo-50 text-indigo-600 font-medium"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Price Range</h4>
              <form className="space-y-2">
                <div className="flex space-x-2">
                  <input
                    type="number"
                    name="minPrice"
                    placeholder="Min"
                    defaultValue={minPrice}
                    className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm"
                  />
                  <input
                    type="number"
                    name="maxPrice"
                    placeholder="Max"
                    defaultValue={maxPrice}
                    className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gray-100 text-gray-700 py-1.5 rounded text-sm hover:bg-gray-200"
                >
                  Apply
                </button>
              </form>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {serializedProducts.length > 0 ? (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {serializedProducts.map((product: any) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                basePath="/products"
                searchParams={currentParams}
              />
            </>
          ) : (
            <div className="text-center py-16 bg-white rounded-lg border">
              <p className="text-gray-500 text-lg mb-4">No products found</p>
              <Link href="/products" className="text-indigo-600 hover:underline">
                Clear filters
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
