import Navbar from "../components/Navbar";
import Cards from "../components/Cards";
import Charts from "../components/Charts";
import Table from "../components/Table";

const Dashboard = () => {
  return (
    <div className="flex-1 bg-gray-100 min-h-screen">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="p-5 space-y-6">
        
        {/* Cards */}
        <Cards />

        {/* Charts */}
        <Charts />

        {/* Table */}
        <Table />

        {/* Welcome */}
        <h1 className="text-2xl font-bold">Welcome 👋</h1>

      </div>
    </div>
  );
};

export default Dashboard;