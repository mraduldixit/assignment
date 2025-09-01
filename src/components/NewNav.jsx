export default function NewNav() {
  const items = [
    "Shivalik",
    "Axis Bank",
    "Manage Beneficary",
    "Whitelist Account",
  ];
  return (
    <div className="flex gap-6 mt-2 text-sm mx-6">
      {items.map((item, idx) => (
        <button
          key={idx}
          className={`${
            item === "Shivalik"
              ? "text-purple-600 font-medium border-b-2 border-purple-600"
              : "text-gray-600"
          } pb-1`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
