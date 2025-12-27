const RevenueCard = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <h2 className="text-gray-500 text-sm">Revenue</h2>

      <div className="flex items-center gap-4 mt-2">
        <h1 className="text-3xl font-bold">$528,976</h1>
        <span className="text-sm text-red-500 bg-red-100 px-2 py-1 rounded">
          -7.9%
        </span>
      </div>

      <p className="text-sm text-gray-400 mt-1">
        vs previous $501,641
      </p>
    </div>
  );
};

export default RevenueCard;
