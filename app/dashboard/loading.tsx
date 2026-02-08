export default function DashboardLoading() {
  return (
    <div className="animate-pulse">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-white border rounded-lg p-5">
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 bg-gray-200 rounded" />
              <div>
                <div className="h-3 bg-gray-100 rounded w-20 mb-2" />
                <div className="h-7 bg-gray-200 rounded w-12" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-white border rounded-lg">
        <div className="flex items-center justify-between p-6 border-b">
          <div className="h-6 bg-gray-200 rounded w-36" />
          <div className="h-4 bg-gray-100 rounded w-16" />
        </div>
        <div className="divide-y">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="p-4 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="h-10 w-10 bg-gray-200 rounded-lg" />
                <div>
                  <div className="h-4 bg-gray-200 rounded w-24 mb-1" />
                  <div className="h-3 bg-gray-100 rounded w-32" />
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="h-6 bg-gray-200 rounded-full w-20" />
                <div className="h-5 bg-gray-200 rounded w-16" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
