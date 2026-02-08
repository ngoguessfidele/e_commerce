export default function DashboardOrdersLoading() {
  return (
    <div className="animate-pulse">
      <div className="h-6 bg-gray-200 rounded w-36 mb-6" />

      <div className="bg-white border rounded-lg overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              {["Order", "Date", "Items", "Total", "Status"].map((h) => (
                <th key={h} className="px-6 py-3 text-left">
                  <div className="h-3 bg-gray-200 rounded w-16" />
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {[...Array(5)].map((_, i) => (
              <tr key={i}>
                <td className="px-6 py-4">
                  <div className="h-4 bg-gray-200 rounded w-20" />
                </td>
                <td className="px-6 py-4">
                  <div className="h-4 bg-gray-100 rounded w-24" />
                </td>
                <td className="px-6 py-4">
                  <div className="h-4 bg-gray-100 rounded w-16" />
                </td>
                <td className="px-6 py-4">
                  <div className="h-4 bg-gray-200 rounded w-16" />
                </td>
                <td className="px-6 py-4">
                  <div className="h-6 bg-gray-200 rounded-full w-20" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
