const PageVisitTable = () => {
  const data = [
    { page: '/argon/', visitors: '4,569', unique: '340', bounceRate: '46,53%', trend: 'up' },
    { page: '/argon/index.html', visitors: '3,985', unique: '319', bounceRate: '46,53%', trend: 'down' },
    { page: '/argon/charts.html', visitors: '3,513', unique: '294', bounceRate: '36,49%', trend: 'down' },
    { page: '/argon/tables.html', visitors: '2,050', unique: '147', bounceRate: '50,87%', trend: 'up' },
    { page: '/argon/profile.html', visitors: '1,795', unique: '190', bounceRate: '46,53%', trend: 'up' },
  ];

  return (
    <div className="w-full">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800">Page visits</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Page name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Visitors
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Unique users
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Bounce rate
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {data.map((row, index) => (
                <tr key={index}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {row.page}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {row.visitors}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {row.unique}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <span className={`inline-flex items-center ${row.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                      {row.trend === 'up' ? '↑' : '↓'} {row.bounceRate}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PageVisitTable;
