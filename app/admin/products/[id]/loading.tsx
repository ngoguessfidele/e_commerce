export default function EditProductLoading() {
  return (
    <div className="animate-pulse">
      <div className="h-4 bg-gray-200 rounded w-32 mb-6" />
      <div className="h-7 bg-gray-200 rounded w-40 mb-8" />

      <div className="bg-white border rounded-lg p-6 max-w-3xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <div className="h-4 bg-gray-100 rounded w-24 mb-2" />
              <div className="h-10 bg-gray-200 rounded-lg w-full" />
            </div>
            <div>
              <div className="h-4 bg-gray-100 rounded w-20 mb-2" />
              <div className="h-10 bg-gray-200 rounded-lg w-full" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="h-4 bg-gray-100 rounded w-12 mb-2" />
                <div className="h-10 bg-gray-200 rounded-lg w-full" />
              </div>
              <div>
                <div className="h-4 bg-gray-100 rounded w-24 mb-2" />
                <div className="h-10 bg-gray-200 rounded-lg w-full" />
              </div>
            </div>
            <div>
              <div className="h-4 bg-gray-100 rounded w-20 mb-2" />
              <div className="h-10 bg-gray-200 rounded-lg w-full" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="h-4 bg-gray-100 rounded w-10 mb-2" />
                <div className="h-10 bg-gray-200 rounded-lg w-full" />
              </div>
              <div>
                <div className="h-4 bg-gray-100 rounded w-12 mb-2" />
                <div className="h-10 bg-gray-200 rounded-lg w-full" />
              </div>
            </div>
          </div>
          <div>
            <div className="h-4 bg-gray-100 rounded w-24 mb-2" />
            <div className="h-32 bg-gray-200 rounded-lg w-full mb-4" />
            <div className="h-4 bg-gray-100 rounded w-16 mb-2" />
            <div className="h-40 bg-gray-200 rounded-lg w-full border-2 border-dashed border-gray-300" />
          </div>
        </div>
        <div className="flex gap-3 mt-8">
          <div className="h-10 bg-gray-300 rounded-lg w-32" />
          <div className="h-10 bg-gray-200 rounded-lg w-24" />
        </div>
      </div>
    </div>
  );
}
