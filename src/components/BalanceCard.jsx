export default function BalanceCard({ icon, title, amount, count }) {
  return (
    <div className="flex items-center justify-between bg-gray-100 rounded-xl p-4">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
          {icon}
        </div>
        <div>
          <p className="text-sm text-gray-600">{title}</p>
          <p className="text-lg font-semibold text-gray-800">{amount}</p>
        </div>
      </div>
      <span className="text-green-500 text-sm">({count})</span>
    </div>
  );
}
