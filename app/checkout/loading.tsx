export default function CheckoutLoading() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-32 mb-8" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Shipping Form */}
        <div className="bg-white border rounded-lg p-6">
          <div className="h-6 bg-gray-200 rounded w-40 mb-6" />
          <div className="space-y-4">
            <div>
              <div className="h-4 bg-gray-100 rounded w-16 mb-2" />
              <div className="h-10 bg-gray-200 rounded-lg w-full" />
            </div>
            <div>
              <div className="h-4 bg-gray-100 rounded w-12 mb-2" />
              <div className="h-10 bg-gray-200 rounded-lg w-full" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="h-4 bg-gray-100 rounded w-12 mb-2" />
                <div className="h-10 bg-gray-200 rounded-lg w-full" />
              </div>
              <div>
                <div className="h-4 bg-gray-100 rounded w-16 mb-2" />
                <div className="h-10 bg-gray-200 rounded-lg w-full" />
              </div>
            </div>
            <div>
              <div className="h-4 bg-gray-100 rounded w-20 mb-2" />
              <div className="h-10 bg-gray-200 rounded-lg w-full" />
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white border rounded-lg p-6 h-fit">
          <div className="h-6 bg-gray-200 rounded w-36 mb-6" />
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex justify-between items-center py-2">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gray-200 rounded" />
                  <div>
                    <div className="h-4 bg-gray-200 rounded w-32 mb-1" />
                    <div className="h-3 bg-gray-100 rounded w-16" />
                  </div>
                </div>
                <div className="h-4 bg-gray-200 rounded w-16" />
              </div>
            ))}
          </div>
          <div className="border-t mt-4 pt-4 space-y-2">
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
          <div className="h-12 bg-gray-300 rounded-lg w-full mt-6" />
        </div>
      </div>
    </div>
  );
}
