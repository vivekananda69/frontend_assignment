import {
  PencilSquareIcon,
  CameraIcon,
  GlobeAltIcon,
} from "@heroicons/react/24/outline";

const platforms = [
  {
    name: "Dribbble",
    value: "$227,459",
    percent: "43%",
    icon: PencilSquareIcon,
    color: "text-pink-500",
  },
  {
    name: "Instagram",
    value: "$142,823",
    percent: "27%",
    icon: CameraIcon,
    color: "text-orange-500",
  },
  {
    name: "Google",
    value: "$37,028",
    percent: "7%",
    icon: GlobeAltIcon,
    color: "text-blue-500",
  },
];

const PlatformCards = () => {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm">
      <h3 className="text-sm font-semibold mb-5">
        Platform value
      </h3>

      <div className="space-y-3">
        {platforms.map((p, i) => (
          <div
            key={i}
            className="flex justify-between items-center py-2 hover:bg-gray-50 rounded-xl transition"
          >
            <div className="flex items-center gap-3">
              <p.icon className={`w-4 h-4 ${p.color}`} />
              <span className="text-sm text-gray-700">
                {p.name}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-900">
                {p.value}
              </span>
              <span className="text-[11px] bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                {p.percent}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlatformCards;
