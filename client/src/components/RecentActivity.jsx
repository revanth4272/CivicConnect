function RecentActivity({ complaints }) {
  if (!complaints || complaints.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10shadow-lg border border-[#E6ECE3] p-5
md:p-6 h-[420px] flex items-center justify-center">
        <p className="text-sm
md:text-base
text-gray-500 text-lg">
          No recent activity available.
        </p>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-700";
      case "resolved":
        return "bg-blue-100 text-blue-700";
      case "in_progress":
        return "bg-yellow-100 text-yellow-700";
      case "pending_verification":
        return "bg-orange-100 text-orange-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10shadow-lg border border-[#E6ECE3] p-5
md:p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[#2D3A2E]">
          Recent Activity
        </h2>
        <p className="text-sm
md:text-base
text-gray-500 mt-1">
          Latest complaints submitted on the platform.
        </p>
      </div>

      <div className="space-y-4">
        {complaints.map((complaint) => (
          <div
            key={complaint.id}
            className="
              border
              border-[#E6ECE3]
              rounded-2xl
              p-4
              hover:shadow-md
              transition
            "
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-[#2D3A2E] text-lg">
                  {complaint.title}
                </h3>
                <p className="text-sm text-sm
md:text-base
text-gray-500 mt-2">
                  {new Date(complaint.created_at).toLocaleString("en-IN", {
                    dateStyle: "medium",
                    timeStyle: "short"
                  })}
                </p>
              </div>
              <span
                className={`
                  px-3
                  py-1
                  rounded-full
                  text-xs
                  font-semibold
                  ${getStatusColor(complaint.status)}
                `}
              >
                {complaint.status.replaceAll("_", " ")}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import { memo } from "react";

export default memo(RecentActivity);