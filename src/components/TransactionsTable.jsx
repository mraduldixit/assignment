import { Filter, Plus } from "lucide-react";

const TransactionTable = () => {
  const transactions = [
    {
      date: "28/02/24 12:41 AM",
      irn: "YEURB4FS404G",
      mode: "IMPS",
      utr: "407813414008",
      amount: "2,59,25,833.00",
      status: "Success",
    },
    {
      date: "28/02/24 12:41 AM",
      irn: "YEURB4FS404G",
      mode: "IMPS",
      utr: "407813414008",
      amount: "2,59,25,833.00",
      status: "Success",
    },
    {
      date: "28/02/24 12:41 AM",
      irn: "YEURB4FS404G",
      mode: "IMPS",
      utr: "407813414008",
      amount: "2,59,25,833.00",
      status: "Success",
    },
    {
      date: "28/02/24 12:41 AM",
      irn: "YEURB4FS404G",
      mode: "IMPS",
      utr: "407813414008",
      amount: "2,59,25,833.00",
      status: "Success",
    },
    {
      date: "28/02/24 12:41 AM",
      irn: "YEURB4FS404G",
      mode: "IMPS",
      utr: "407813414008",
      amount: "2,59,25,833.00",
      status: "Success",
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm">
      <div className="flex items-center justify-between p-3">
        <div className="flex gap-2">
          {["Collection", "Settlement", "Payout", "Deposit"].map((tab) => (
            <button
              key={tab}
              className={`px-3 py-1 rounded-full text-sm ${
                tab === "Collection"
                  ? "bg-gray-900 text-white border"
                  : "bg-white-100 text-gray-600 border"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <button className="px-3 py-1 border rounded-lg text-sm flex items-center gap-2">
            <Filter size={16} className="text-gray-600" />
            Filter
          </button>

          <button className="px-3 py-1 rounded-lg text-white text-sm bg-[#5B4BDF] flex items-center gap-2">
            <Plus size={16} className="text-white" />
            Send Amount
          </button>
        </div>
      </div>

      <table className="w-full text-left text-sm border-separate border-spacing-0">
        <thead>
          <tr className="text-gray-800 bg-gray-100 rounded-lg">
            <th className="p-2">DATE</th>
            <th className="p-2">IRN</th>
            <th className="p-2">MODE</th>
            <th className="p-2">UTR</th>
            <th className="p-2">AMOUNT</th>
            <th className="p-2">STATUS</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t, idx) => (
            <tr key={idx} className="border-t">
              <td className="p-2">{t.date}</td>
              <td className="p-2 text-purple-700 font-medium">{t.irn}</td>
              <td className="p-2">{t.mode}</td>
              <td className="p-2">{t.utr}</td>
              <td className="p-2 text-green-600 font-semibold">{t.amount}</td>
              <td className="p-2">
                <span className="flex items-center gap-1">
                  <span className="text-green-600">●</span>
                  <span className="text-gray-700">{t.status}</span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;
