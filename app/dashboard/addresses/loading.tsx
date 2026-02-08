export default function AddressesLoading() {
  return (
    <div className="animate-pulse">
      <div className="flex items-center justify-between mb-6">
        <div className="h-6 bg-gray-200 rounded w-36" />
        <div className="h-9 bg-gray-200 rounded-lg w-32" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-white border rounded-lg p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <div className="h-5 w-5 bg-gray-200 rounded" />
                <div className="h-5 bg-gray-200 rounded w-16" />
              </div>
              <div className="h-5 w-5 bg-gray-200 rounded" />
            </div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-100 rounded w-48" />
              <div className="h-4 bg-gray-100 rounded w-40" />
              <div className="h-4 bg-gray-100 rounded w-32" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
