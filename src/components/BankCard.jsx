import { Eye, Copy } from "lucide-react";

const BankCard = () => {
  return (
    <div className="bg-[#5B4BDF] text-white rounded-2xl shadow p-6 h-full flex flex-col justify-between">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Shivalik</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold">₹ 8,00,00,000</span>
          <Eye size={18} className="opacity-80 cursor-pointer" />
        </div>
      </div>

      <div className="space-y-3 text-sm">
        <div className="border-t border-white/30" />
        <div className="flex items-center justify-between">
          <span className="opacity-80">Account Number</span>
          <div className="flex items-center gap-2">
            <span className="font-medium">PAY2WP504231051</span>
            <Copy size={16} className="opacity-70 cursor-pointer" />
          </div>
        </div>
        <div className="border-t border-white/30" />
        <div className="flex items-center justify-between">
          <span className="opacity-80">IFSC Code</span>
          <span className="font-medium">AUBL0REMMIT</span>
        </div>
        <button className="mt-6 w-full py-3 rounded-xl bg-[#1E1B2E] flex items-center justify-center gap-2 text-white font-medium">
          <span className="text-sm">+ Transfer</span>
        </button>
      </div>
    </div>
  );
};

export default BankCard;
