const Cards = () => {
  return (
    <div className="grid grid-cols-4 gap-4 mb-6">
      <div className="bg-white shadow rounded p-4">
        <h3 className="text-gray-500">Users</h3>
        <p className="text-2xl font-bold">1,245</p>
      </div>

      <div className="bg-white shadow rounded p-4">
        <h3 className="text-gray-500">Revenue</h3>
        <p className="text-2xl font-bold">₹45,000</p>
      </div>

      <div className="bg-white shadow rounded p-4">
        <h3 className="text-gray-500">Orders</h3>
        <p className="text-2xl font-bold">320</p>
      </div>

      <div className="bg-white shadow rounded p-4">
        <h3 className="text-gray-500">Growth</h3>
        <p className="text-2xl font-bold">+12%</p>
      </div>
    </div>
  );
};


export default Cards;