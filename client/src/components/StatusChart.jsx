import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const COLORS = [
  "#3B82F6", // Pending
  "#22C55E", // Approved
  "#F59E0B", // In Progress
  "#EF4444", // Rejected
  "#8B5CF6", // Resolved
];

function StatusChart({ data }) {
  if (!data || Object.keys(data).length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-6 h-[420px] flex items-center justify-center">
        <p className="text-gray-500">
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
    rejected: "Rejected",
  };

  // Remove 0-value slices
  const chartData = Object.entries(data)
    .map(([key, value]) => ({
      name: labels[key] || key,
      value,
    }))
    .filter((item) => item.value > 0);

  if (chartData.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-6 h-[420px] flex items-center justify-center">
        <p className="text-gray-500">
          No complaints available yet.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[#2D3A2E]">
          Complaint Status
        </h2>

        <p className="text-gray-500 mt-1">
          Distribution of complaints based on their current status.
        </p>
      </div>

      <ResponsiveContainer width="100%" height={330}>
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            outerRadius={110}
            innerRadius={60}
            paddingAngle={4}
            label={({ name, percent }) =>
              percent > 0
                ? `${name} ${(percent * 100).toFixed(0)}%`
                : ""
            }
            labelLine={({ percent }) => percent > 0}
          >
            {chartData.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip
            formatter={(value) => [`${value} Complaints`, "Count"]}
          />

          <Legend
            verticalAlign="bottom"
            iconType="square"
            wrapperStyle={{
              paddingTop: "20px",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default StatusChart;