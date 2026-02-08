export default function ProductDetailLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2 mb-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center space-x-2">
            <div className="h-4 bg-gray-200 rounded w-16" />
            {i < 3 && <span className="text-gray-300">/</span>}
          </div>
        ))}
      </div>

      <div className="h-4 bg-gray-200 rounded w-32 mb-6" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Skeleton */}
        <div>
          <div className="aspect-square bg-gray-200 rounded-lg" />
          <div className="grid grid-cols-4 gap-3 mt-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="aspect-square bg-gray-200 rounded-lg" />
            ))}
          </div>
        </div>

        {/* Details Skeleton */}
        <div>
          <div className="h-4 bg-gray-100 rounded w-24 mb-3" />
          <div className="h-8 bg-gray-200 rounded w-3/4 mb-4" />

          {/* Price */}
          <div className="flex items-center space-x-3 mb-6">
            <div className="h-8 bg-gray-200 rounded w-24" />
            <div className="h-6 bg-gray-100 rounded w-16" />
          </div>

          {/* Rating */}
          <div className="flex items-center space-x-2 mb-6">
            <div className="flex space-x-1">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-5 w-5 bg-gray-200 rounded" />
              ))}
            </div>
            <div className="h-4 bg-gray-100 rounded w-20" />
          </div>

          {/* Description */}
          <div className="space-y-2 mb-8">
            <div className="h-4 bg-gray-100 rounded w-full" />
            <div className="h-4 bg-gray-100 rounded w-full" />
            <div className="h-4 bg-gray-100 rounded w-3/4" />
          </div>

          {/* Add to cart */}
          <div className="flex items-center space-x-4 mb-8">
            <div className="h-12 w-32 bg-gray-200 rounded-lg" />
            <div className="h-12 flex-1 bg-gray-300 rounded-lg" />
          </div>

          {/* Features */}
          <div className="border-t pt-6 space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center space-x-3">
                <div className="h-5 w-5 bg-gray-200 rounded" />
                <div className="h-4 bg-gray-100 rounded w-40" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related Products Skeleton */}
      <div className="mt-16">
        <div className="h-7 bg-gray-200 rounded w-48 mb-6" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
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
      </div>
    </div>
  );
}
