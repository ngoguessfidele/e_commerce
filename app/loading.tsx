export default function HomeLoading() {
  return (
    <div className="animate-pulse">
      {/* Hero Skeleton */}
      <section className="bg-gradient-to-r from-indigo-200 to-purple-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-2xl">
            <div className="h-12 bg-indigo-300/50 rounded-lg w-3/4 mb-6" />
            <div className="h-6 bg-indigo-300/50 rounded w-full mb-3" />
            <div className="h-6 bg-indigo-300/50 rounded w-2/3 mb-8" />
            <div className="flex gap-4">
              <div className="h-12 w-36 bg-white/50 rounded-lg" />
              <div className="h-12 w-36 bg-white/20 rounded-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Skeleton */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex items-center space-x-3">
                <div className="h-8 w-8 bg-gray-200 rounded" />
                <div>
                  <div className="h-4 w-24 bg-gray-200 rounded mb-1" />
                  <div className="h-3 w-20 bg-gray-100 rounded" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Skeleton */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="h-8 bg-gray-200 rounded w-48 mx-auto mb-3" />
        <div className="h-4 bg-gray-100 rounded w-64 mx-auto mb-10" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white border rounded-lg p-6 text-center">
              <div className="h-12 w-12 bg-gray-200 rounded-lg mx-auto mb-3" />
              <div className="h-4 bg-gray-200 rounded w-20 mx-auto" />
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products Skeleton */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="h-8 bg-gray-200 rounded w-56 mx-auto mb-3" />
        <div className="h-4 bg-gray-100 rounded w-72 mx-auto mb-10" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
      </section>
    </div>
  );
}
