import Sidebar from "../components/Sidebar";
import BalanceGrid from "../components/BalanceGrid";
import ChartSection from "../components/ChartSection";
import BankCard from "../components/BankCard";
import TransactionsTable from "../components/TransactionsTable";
import TopNav from "../components/TopNav";
import NewNav from "../components/NewNav";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 flex flex-col ml-20">
        <main className="p-6 space-y-6">
          <TopNav />
          <NewNav />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            <BalanceGrid />
            <ChartSection />
            <BankCard />
          </div>
          <div className="bg-white rounded-xl border p-4">
            <TransactionsTable />
          </div>
        </main>
      </div>
    </div>
  );
}
