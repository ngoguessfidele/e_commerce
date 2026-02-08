export default function AdminOrdersLoading() {
  return (
    <div className="animate-pulse">
      <div className="h-7 bg-gray-200 rounded w-28 mb-6" />

      {/* Status Filter */}
      <div className="flex space-x-2 mb-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-9 w-24 bg-gray-200 rounded-lg" />
        ))}
      </div>

      {/* Table */}
      <div className="bg-white border rounded-lg overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              {["Order", "Customer", "Date", "Total", "Status", "Actions"].map(
                (h) => (
                  <th key={h} className="px-6 py-3 text-left">
                    <div className="h-3 bg-gray-200 rounded w-16" />
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {[...Array(6)].map((_, i) => (
              <tr key={i}>
                <td className="px-6 py-4">
                  <div className="h-4 bg-gray-200 rounded w-20" />
                </td>
                <td className="px-6 py-4">
                  <div className="h-4 bg-gray-200 rounded w-32 mb-1" />
                  <div className="h-3 bg-gray-100 rounded w-40" />
                </td>
                <td className="px-6 py-4">
                  <div className="h-4 bg-gray-100 rounded w-24" />
                </td>
                <td className="px-6 py-4">
                  <div className="h-4 bg-gray-200 rounded w-16" />
                </td>
                <td className="px-6 py-4">
                  <div className="h-6 bg-gray-200 rounded-full w-24" />
                </td>
                <td className="px-6 py-4">
                  <div className="h-8 w-8 bg-gray-200 rounded" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
