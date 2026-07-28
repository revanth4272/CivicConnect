import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

function MonthlyChart({ data }) {
  if (!data || Object.keys(data).length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10shadow-lg border border-[#E6ECE3] p-5
md:p-6 h-[420px] flex items-center justify-center">
        <p className="text-sm
md:text-base
text-gray-500 text-lg">
          No monthly complaint data available.
        </p>
      </div>
    );
  }

  const chartData = Object.entries(data).map(([month, complaints]) => ({
    month,
    complaints
  }));

  return (
    <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10shadow-lg border border-[#E6ECE3] p-5
md:p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[#2D3A2E]">
          Monthly Complaint Trend
        </h2>
        <p className="text-sm
md:text-base
text-gray-500 mt-1">
          Complaints registered throughout the year.
        </p>
      </div>

      <ResponsiveContainer width="100%" height={330}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis dataKey="month" tick={{ fill: "#4B5563" }} />
          <YAxis allowDecimals={false} tick={{ fill: "#4B5563" }} />
          <Tooltip formatter={(value) => [`${value} Complaints`, "Registered"]} />
          <Line
            type="monotone"
            dataKey="complaints"
            stroke="#4F8A5B"
            strokeWidth={4}
            dot={{ r: 5, fill: "#4F8A5B" }}
            activeDot={{ r: 8 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default MonthlyChart;