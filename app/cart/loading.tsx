export default function CartLoading() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-48 mb-8" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="bg-white border rounded-lg p-4 flex items-center space-x-4"
            >
              <div className="w-20 h-20 bg-gray-200 rounded-lg shrink-0" />
              <div className="flex-1">
                <div className="h-5 bg-gray-200 rounded w-3/4 mb-2" />
                <div className="h-4 bg-gray-100 rounded w-20" />
              </div>
              <div className="flex items-center space-x-2">
                <div className="h-8 w-8 bg-gray-200 rounded" />
                <div className="h-6 w-8 bg-gray-100 rounded" />
                <div className="h-8 w-8 bg-gray-200 rounded" />
              </div>
              <div className="h-5 bg-gray-200 rounded w-16" />
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="bg-white border rounded-lg p-6 h-fit">
          <div className="h-6 bg-gray-200 rounded w-36 mb-6" />
          <div className="space-y-3 mb-6">
            <div className="flex justify-between">
              <div className="h-4 bg-gray-100 rounded w-20" />
              <div className="h-4 bg-gray-200 rounded w-16" />
            </div>
            <div className="flex justify-between">
              <div className="h-4 bg-gray-100 rounded w-16" />
              <div className="h-4 bg-gray-200 rounded w-16" />
            </div>
            <div className="flex justify-between">
              <div className="h-4 bg-gray-100 rounded w-10" />
              <div className="h-4 bg-gray-200 rounded w-16" />
            </div>
            <div className="border-t pt-3 flex justify-between">
              <div className="h-5 bg-gray-200 rounded w-12" />
              <div className="h-5 bg-gray-300 rounded w-20" />
            </div>
          </div>
          <div className="h-12 bg-gray-300 rounded-lg w-full" />
        </div>
      </div>
    </div>
  );
}
