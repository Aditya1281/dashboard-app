import { FaHome, FaUsers, FaChartBar, FaCog } from "react-icons/fa";

const Sidebar = () => {
  return (
    <div className="h-screen w-64 bg-gray-900 text-white p-5">
      <h1 className="text-2xl font-bold mb-8">Dashboard</h1>

      <ul className="space-y-4">
        <li className="flex items-center gap-3 p-2 rounded bg-gray-800 cursor-pointer">
          <FaHome /> Home
        </li>

        <li className="flex items-center gap-3 p-2 rounded hover:bg-gray-800 cursor-pointer">
          <FaUsers /> Users
        </li>

        <li className="flex items-center gap-3 p-2 rounded hover:bg-gray-800 cursor-pointer">
          <FaChartBar /> Analytics
        </li>

        <li className="flex items-center gap-3 p-2 rounded hover:bg-gray-800 cursor-pointer">
          <FaCog /> Settings
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;