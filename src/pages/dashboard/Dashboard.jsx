import DashboardLayout from "../../components/layout/DashboardLayout";

const Dashboard = () => {
  const cards = [
    { title: "Total Products", value: "120" },
    { title: "Total Sales", value: "$8,450" },
    { title: "Low Stock Items", value: "7" },
  ];

  return (
    <DashboardLayout>
      <h2 className="text-3xl font-semibold text-gray-700 mb-8">
        Dashboard
      </h2>

      <div className="grid grid-cols-3 gap-8">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-1 border border-gray-100"
          >
            <p className="text-gray-500 text-sm">{card.title}</p>
            <h3 className="text-4xl font-bold mt-4 text-gray-800">
              {card.value}
            </h3>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;