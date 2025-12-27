const sales = [
  {
    name: "Armin A.",
    revenue: "$209,633",
    leads: 118,
    win: "31%",
  },
  {
    name: "Mikasa A.",
    revenue: "$156,841",
    leads: 103,
    win: "39%",
    highlight: true,
  },
  {
    name: "Eren Y.",
    revenue: "$117,115",
    leads: 84,
    win: "32%",
  },
];

const SalesTable = () => {
  return (
    <div className="bg-white border rounded-2xl p-5 h-full">
      <h3 className="font-semibold mb-4">Sales</h3>

      <div className="space-y-3 overflow-x-auto">
        {sales.map((s, i) => (
          <div
            key={i}
            className={`flex min-w-[360px] justify-between items-center p-3 rounded-xl ${
              s.highlight ? "bg-pink-50" : "bg-gray-50"
            }`}
          >
            <span className="font-medium text-sm">{s.name}</span>
            <span className="text-sm">{s.revenue}</span>
            <span className="text-sm">{s.leads}</span>
            <span className="text-sm">{s.win}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SalesTable;
