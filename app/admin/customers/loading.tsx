export default function AdminCustomersLoading() {
  return (
    <div className="animate-pulse">
      <div className="h-7 bg-gray-200 rounded w-36 mb-6" />

      {/* Search */}
      <div className="mb-6">
        <div className="h-10 bg-gray-200 rounded-lg max-w-md" />
      </div>

      <div className="bg-white border rounded-lg overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              {["Customer", "Email", "Role", "Joined"].map((h) => (
                <th key={h} className="px-6 py-3 text-left">
                  <div className="h-3 bg-gray-200 rounded w-16" />
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {[...Array(6)].map((_, i) => (
              <tr key={i}>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <div className="h-9 w-9 bg-gray-200 rounded-full" />
                    <div className="h-4 bg-gray-200 rounded w-32" />
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="h-4 bg-gray-100 rounded w-44" />
                </td>
                <td className="px-6 py-4">
                  <div className="h-6 bg-gray-200 rounded-full w-16" />
                </td>
                <td className="px-6 py-4">
                  <div className="h-4 bg-gray-100 rounded w-24" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
