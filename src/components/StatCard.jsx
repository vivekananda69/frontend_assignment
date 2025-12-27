const StatCard = ({ title, value }) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm hover:shadow-lg transition">
      <p className="text-sm text-gray-500">{title}</p>
      <h3 className="text-xl font-bold mt-2">{value}</h3>
    </div>
  );
};

export default StatCard;
