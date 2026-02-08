export default function ProfileLoading() {
  return (
    <div className="animate-pulse">
      <div className="h-6 bg-gray-200 rounded w-40 mb-6" />

      <div className="bg-white border rounded-lg p-6 max-w-lg">
        <div className="space-y-4">
          <div>
            <div className="h-4 bg-gray-100 rounded w-20 mb-2" />
            <div className="h-10 bg-gray-200 rounded-lg w-full" />
          </div>
          <div>
            <div className="h-4 bg-gray-100 rounded w-12 mb-2" />
            <div className="h-10 bg-gray-100 rounded-lg w-full" />
          </div>
          <div className="h-10 bg-gray-300 rounded-lg w-32" />
        </div>
      </div>
    </div>
  );
}
