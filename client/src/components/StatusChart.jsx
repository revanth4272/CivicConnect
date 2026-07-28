import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

const COLORS = [
  "#3B82F6", // Pending
  "#22C55E", // Approved
  "#F59E0B", // In Progress
  "#EF4444", // Rejected
  "#8B5CF6"  // Resolved
];

function StatusChart({ data }) {
  if (!data || Object.keys(data).length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10shadow-lg p-5
md:p-6 h-[420px] flex items-center justify-center">
        <p className="text-sm
md:text-base
text-gray-500 text-lg">
          No complaint status data available.
        </p>
      </div>
    );
  }

  const labels = {
    pending_verification: "Pending",
    approved: "Approved",
    in_progress: "In Progress",
    resolved: "Resolved",
    rejected: "Rejected"
  };

  const chartData = Object.entries(data).map(([key, value]) => ({
    name: labels[key] || key,
    value
  }));

  return (
    <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10shadow-lg border border-[#E6ECE3] p-5
md:p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[#2D3A2E]">
          Complaint Status
        </h2>
        <p className="text-sm
md:text-base
text-gray-500 mt-1">
          Distribution of complaints based on their current status.
        </p>
      </div>

      <ResponsiveContainer width="100%" height={330}>
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            outerRadius={115}
            innerRadius={55}
            paddingAngle={3}
            label={({ name, percent }) =>
              `${name} ${(percent * 100).toFixed(0)}%`
            }
          >
            {chartData.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => [`${value} Complaints`, "Count"]} />
          <Legend verticalAlign="bottom" height={36} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default StatusChart;