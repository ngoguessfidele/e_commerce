export default function ProductsLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <div className="h-8 bg-gray-200 rounded w-48 mb-2" />
          <div className="h-4 bg-gray-100 rounded w-32" />
        </div>
        <div className="flex items-center space-x-2 mt-4 md:mt-0">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-9 w-20 bg-gray-200 rounded-lg" />
          ))}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="lg:w-64 flex-shrink-0">
          <div className="bg-white border rounded-lg p-4 space-y-4">
            <div className="h-5 bg-gray-200 rounded w-24 mb-3" />
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-4 bg-gray-100 rounded w-full" />
            ))}
            <div className="h-5 bg-gray-200 rounded w-20 mt-4 mb-3" />
            <div className="flex gap-2">
              <div className="h-9 bg-gray-100 rounded flex-1" />
              <div className="h-9 bg-gray-100 rounded flex-1" />
            </div>
          </div>
        </aside>

        {/* Products Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(12)].map((_, i) => (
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

          {/* Pagination Skeleton */}
          <div className="flex justify-center mt-8 gap-2">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-10 w-10 bg-gray-200 rounded-lg" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
