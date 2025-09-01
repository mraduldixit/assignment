import { Search, Calendar, Bell } from "lucide-react";

export default function TopNav() {
  return (
    <header
      className="flex justify-between items-center bg-white 
                 px-6 py-3 mx-6 rounded-xl shadow-sm"
    >
      <div className="flex items-center space-x-2">
        <h1 className="text-lg font-medium text-gray-800">Connected Banking</h1>
        <span className="text-gray-400">•</span>
        <span className="text-sm text-gray-500">Sunday, Mar 04</span>
      </div>

      <div className="flex items-center space-x-4">
        <div className="flex items-center bg-gray-100 rounded-full px-3 py-1">
          <Search className="w-4 h-4 text-gray-500 mr-2" />
          <input
            type="text"
            placeholder="Search IRN, UTR, or AMT"
            className="bg-transparent outline-none text-sm text-gray-700 w-48"
          />
        </div>

        <button className="flex items-center space-x-1 bg-gray-100 px-3 py-1 rounded-lg text-sm text-gray-700">
          <Calendar className="w-4 h-4" />
          <span>Today</span>
        </button>

        <Bell className="w-5 h-5 text-gray-500" />

        <img
          src="https://i.pravatar.cc/40"
          alt="user"
          className="w-8 h-8 rounded-full"
        />
      </div>
    </header>
  );
}
