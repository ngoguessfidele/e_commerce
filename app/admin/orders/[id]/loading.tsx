export default function AdminOrderDetailLoading() {
  return (
    <div className="animate-pulse">
      <div className="h-4 bg-gray-200 rounded w-32 mb-6" />

      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="h-7 bg-gray-200 rounded w-44 mb-2" />
          <div className="h-4 bg-gray-100 rounded w-48" />
        </div>
        <div className="flex items-center space-x-3">
          <div className="h-7 bg-gray-200 rounded-full w-24" />
          <div className="h-9 bg-gray-200 rounded-lg w-32" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Items */}
        <div className="bg-white border rounded-lg p-6">
          <div className="h-5 bg-gray-200 rounded w-16 mb-4" />
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gray-200 rounded" />
                <div className="flex-1">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-1" />
                  <div className="h-3 bg-gray-100 rounded w-20" />
                </div>
                <div className="h-4 bg-gray-200 rounded w-16" />
              </div>
            ))}
          </div>
        </div>

        {/* Info panels */}
        <div className="space-y-6">
          <div className="bg-white border rounded-lg p-6">
            <div className="h-5 bg-gray-200 rounded w-32 mb-4" />
            <div className="space-y-2">
              <div className="flex justify-between">
                <div className="h-4 bg-gray-100 rounded w-20" />
                <div className="h-4 bg-gray-200 rounded w-16" />
              </div>
              <div className="flex justify-between">
                <div className="h-4 bg-gray-100 rounded w-16" />
                <div className="h-4 bg-gray-200 rounded w-16" />
              </div>
              <div className="flex justify-between border-t pt-2">
                <div className="h-5 bg-gray-200 rounded w-12" />
                <div className="h-5 bg-gray-300 rounded w-20" />
              </div>
            </div>
          </div>

          <div className="bg-white border rounded-lg p-6">
            <div className="h-5 bg-gray-200 rounded w-28 mb-4" />
            <div className="space-y-2">
              <div className="h-4 bg-gray-100 rounded w-40" />
              <div className="h-4 bg-gray-100 rounded w-48" />
            </div>
          </div>

          <div className="bg-white border rounded-lg p-6">
            <div className="h-5 bg-gray-200 rounded w-40 mb-4" />
            <div className="space-y-2">
              <div className="h-4 bg-gray-100 rounded w-48" />
              <div className="h-4 bg-gray-100 rounded w-40" />
              <div className="h-4 bg-gray-100 rounded w-32" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
