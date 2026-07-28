import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

function WardChart({ data }) {
  if (!data || Object.keys(data).length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10shadow-lg border border-[#E6ECE3] p-5
md:p-6 h-[420px] flex items-center justify-center">
        <p className="text-sm
md:text-base
text-gray-500 text-lg">
          No ward analytics available.
        </p>
      </div>
    );
  }

  const chartData = Object.entries(data).map(([ward, complaints]) => ({
    ward,
    complaints
  }));

  return (
    <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10shadow-lg border border-[#E6ECE3] p-5
md:p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[#2D3A2E]">
          Ward-wise Complaints
        </h2>
        <p className="text-sm
md:text-base
text-gray-500 mt-1">
          Number of complaints received from each ward.
        </p>
      </div>

      <ResponsiveContainer width="100%" height={330}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis dataKey="ward" tick={{ fill: "#4B5563" }} />
          <YAxis allowDecimals={false} tick={{ fill: "#4B5563" }} />
          <Tooltip formatter={(value) => [`${value} Complaints`, "Count"]} />
          <Bar dataKey="complaints" fill="#4F8A5B" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default WardChart;