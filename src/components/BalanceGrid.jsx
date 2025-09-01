const BalanceGrid = () => {
  const balances = [
    { label: "Payout", value: "₹ 9,90,839.78", count: "(29379)" },
    { label: "Inititated", value: "₹ 9,90,839.78", count: "(29379)" },
    { label: "Pending", value: "₹ 9,90,839.78", count: "(29379)" },
    { label: "Processing", value: "₹ 9,90,839.78", count: "(29379)" },
    { label: "Failed", value: "₹ 9,90,839.78", count: "(29379)" },
  ];

  return (
    <div className="bg-white p-6 shadow rounded-2xl shadow-sm w-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold">All Balance</h2>
        <p>
          <span className="text-sm text-green-600">●</span>
          <span className="p-2">No.of. Transaction Count</span>
        </p>
      </div>

      <div className="space-y-3">
        <div className="p-2 bg-gray-50 rounded-xl flex flex-col items-start">
          <span className="text-gray-500 text-sm">{balances[0].label}</span>
          <div className="flex items-center gap-2">
            <span className="text-base font-semibold">{balances[0].value}</span>
            <span className="text-green-600 text-xs">{balances[0].count}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {balances.slice(1, 3).map((item, idx) => (
            <div
              key={idx}
              className="p-2 bg-gray-50 rounded-xl flex flex-col items-start"
            >
              <span className="text-gray-500 text-sm">{item.label}</span>
              <div className="flex items-center gap-2">
                <span className="text-base font-semibold">{item.value}</span>
                <span className="text-green-600 text-xs">{item.count}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          {balances.slice(3).map((item, idx) => (
            <div
              key={idx}
              className="p-2 bg-gray-50 rounded-xl flex flex-col items-start"
            >
              <span className="text-gray-500 text-sm">{item.label}</span>
              <div className="flex items-center gap-2">
                <span className="text-base font-semibold">{item.value}</span>
                <span className="text-green-600 text-xs">{item.count}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BalanceGrid;
