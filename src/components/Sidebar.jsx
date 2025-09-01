import { Home, Users, Settings, FileText, TrendingUp } from "lucide-react";

const menuItems = [
  { icon: Home, active: false },
  { icon: Users, active: false },
  { icon: TrendingUp, active: false },
  { icon: Home, active: true },
  { icon: FileText, active: false },
];

export default function Sidebar() {
  return (
    <aside className="w-20 h-screen fixed top-0 left-0 border-r bg-white flex flex-col items-center py-6">
      
      <div className="w-8 h-8 rounded-full bg-gradient-to-b from-purple-500 to-indigo-600" />

     
      <nav className="flex flex-col items-center space-y-6 flex-1 mt-10">
        {menuItems.map((item, idx) => (
          <button
            key={idx}
            className={`p-2 rounded-full transition ${
              item.active
                ? "bg-indigo-900 text-white" 
                : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            <item.icon className="w-5 h-5" />
          </button>
        ))}
      </nav>
    </aside>
  );
}
