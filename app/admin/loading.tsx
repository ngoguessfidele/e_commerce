export default function AdminLoading() {
  return (
    <div className="animate-pulse">
      <div className="h-7 bg-gray-200 rounded w-48 mb-8" />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white rounded-lg border p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="h-3 bg-gray-100 rounded w-24 mb-2" />
                <div className="h-7 bg-gray-200 rounded w-20" />
              </div>
              <div className="h-10 w-10 bg-gray-200 rounded-lg" />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Orders by Status */}
        <div className="bg-white rounded-lg border p-6">
          <div className="h-5 bg-gray-200 rounded w-40 mb-4" />
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="h-3 w-3 bg-gray-200 rounded-full" />
                  <div className="h-4 bg-gray-100 rounded w-24" />
                </div>
                <div className="h-4 bg-gray-200 rounded w-8" />
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-lg border p-6">
          <div className="h-5 bg-gray-200 rounded w-36 mb-4" />
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b last:border-0">
                <div>
                  <div className="h-4 bg-gray-200 rounded w-20 mb-1" />
                  <div className="h-3 bg-gray-100 rounded w-32" />
                </div>
                <div className="h-5 bg-gray-200 rounded w-16" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
