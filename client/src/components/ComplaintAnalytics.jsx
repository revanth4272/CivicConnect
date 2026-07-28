import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  Bar,
  LineChart,
  Line
} from "recharts";

function ComplaintAnalytics({ stats }) {

  if (!stats) return null;

  const statusData = [
    {
      name: "Approved",
      value: stats.approved_complaints
    },
    {
      name: "Pending",
      value: stats.pending_complaints
    },
    {
      name: "Rejected",
      value: stats.rejected_complaints
    }
  ];

  const COLORS = [
    "#4CAF50",
    "#FFC107",
    "#F44336"
  ];

  const overviewData = [
    {
      name: "Users",
      value: stats.total_users
    },
    {
      name: "Complaints",
      value: stats.total_complaints
    },
    {
      name: "Votes",
      value: stats.total_votes
    },
    {
      name: "Campaigns",
      value: stats.total_campaigns
    }
  ];

  const trendData = [
    {
      month: "Jan",
      complaints: 18
    },
    {
      month: "Feb",
      complaints: 25
    },
    {
      month: "Mar",
      complaints: 31
    },
    {
      month: "Apr",
      complaints: 42
    },
    {
      month: "May",
      complaints: 55
    },
    {
      month: "Jun",
      complaints: stats.total_complaints
    }
  ];

  const resolutionRate =
    stats.total_complaints === 0
      ? 0
      : Math.round(
          (stats.approved_complaints /
            stats.total_complaints) *
            100
        );

  return (

    <div className="mt-12">

      <h2 className="text-xl
md:text-2xl
lg:text-3xl font-bold text-[#2D3A2E] mb-8">

        Analytics Dashboard

      </h2>

      <div className="grid lg:grid-cols-2 gap-8">

        {/* Pie Chart */}

        <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10shadow-md p-5
md:p-6">

          <h3 className="text-lg
md:text-xl font-semibold mb-5">

            Complaint Status

          </h3>

          <ResponsiveContainer
            width="100%"
            height={320}
          >

            <PieChart>

              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                outerRadius={110}
                label
              >

                {
                  statusData.map(
                    (_, index) => (

                      <Cell
                        key={index}
                        fill={
                          COLORS[index]
                        }
                      />

                    )
                  )
                }

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>

        {/* Bar Chart */}

        <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10shadow-md p-5
md:p-6">

          <h3 className="text-lg
md:text-xl font-semibold mb-5">

            Platform Overview

          </h3>

          <ResponsiveContainer
            width="100%"
            height={320}
          >

            <BarChart
              data={overviewData}
            >

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="name" />

              <YAxis />

              <Tooltip />

              <Legend />

              <Bar
                dataKey="value"
                fill="#7A9B76"
                radius={[8,8,0,0]}
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* Line Chart */}

      <div className="mt-8 bg-white rounded-3xl shadow-md p-5
md:p-6">

        <h3 className="text-lg
md:text-xl font-semibold mb-5">

          Complaint Trend

        </h3>

        <ResponsiveContainer
          width="100%"
          height={350}
        >

          <LineChart data={trendData}>

            <CartesianGrid strokeDasharray="3 3"/>

            <XAxis dataKey="month"/>

            <YAxis/>

            <Tooltip/>

            <Legend/>

            <Line
              type="monotone"
              dataKey="complaints"
              stroke="#7A9B76"
              strokeWidth={4}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

      {/* Resolution Card */}

      <div className="mt-8 bg-linear-to-r from-[#7A9B76] to-[#5E8060] text-white rounded-3xl p-4
md:p-5
md:p-6
lg:p-4
md:p-5
md:p-6
lg:p-8">

        <h3 className="text-2xl font-bold">

          Resolution Rate

        </h3>

        <p className="text-6xl font-bold mt-3">

          {resolutionRate}%

        </p>

        <p className="mt-2 opacity-90">

          Percentage of complaints approved successfully.

        </p>

      </div>

    </div>

  );

}

export default ComplaintAnalytics;