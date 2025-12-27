const RevenueRow = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-10">
      {/* Revenue */}
      <div className="md:col-span-2 bg-white rounded-3xl p-6 shadow-sm">
        <p className="text-sm text-gray-400">Revenue</p>

        <h1 className="text-[32px] font-semibold mt-2">
          $528,976.82
        </h1>

        <div className="flex items-center gap-3 mt-3">
          <span className="text-[11px] bg-pink-100 text-pink-600 px-3 py-1 rounded-full">
            ▲ 7.9%
          </span>
          <span className="text-[11px] bg-gray-100 px-3 py-1 rounded-full text-gray-600">
            $27,335.09
          </span>
        </div>

        <p className="text-[11px] text-gray-400 mt-3">
          vs prev. $501,641.73
        </p>
      </div>

      {/* KPI Cards */}
      {[
        { title: "Top sales", value: "72" },
        { title: "Best deal", value: "$42,300" },
        { title: "Deals", value: "256" },
      ].map((item, i) => (
        <div
          key={i}
          className="bg-white rounded-3xl p-5 shadow-sm flex flex-col justify-between"
        >
          <p className="text-sm text-gray-400">
            {item.title}
          </p>
          <h2 className="text-xl font-semibold">
            {item.value}
          </h2>
        </div>
      ))}
    </div>
  );
};

export default RevenueRow;
