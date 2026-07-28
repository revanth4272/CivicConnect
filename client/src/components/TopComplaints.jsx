function TopComplaints({ complaints }) {
  if (!complaints || complaints.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10shadow-lg border border-[#E6ECE3] p-5
md:p-6 h-[420px] flex items-center justify-center">
        <p className="text-sm
md:text-base
text-gray-500 text-lg">
          No complaint data available.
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
          Top Voted Complaints
        </h2>
        <p className="text-sm
md:text-base
text-gray-500 mt-1">
          Most supported complaints from the community.
        </p>
      </div>

      <div className="space-y-4">
        {complaints.map((complaint, index) => (
          <div
            key={complaint.id}
            className="
              flex
              justify-between
              items-center
              border
              border-[#E6ECE3]
              rounded-2xl
              p-4
              hover:shadow-md
              transition
            "
          >
            <div>
              <div className="flex items-center gap-3">
                <span
                  className="
                    w-8
                    h-8
                    rounded-full
                    bg-[#4F8A5B]
                    text-white
                    flex
                    items-center
                    justify-center
                    font-bold
                  "
                >
                  {index + 1}
                </span>
                <h3 className="font-semibold text-[#2D3A2E]">
                  {complaint.title}
                </h3>
              </div>

              <div className="flex gap-3 mt-3">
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
                <span
                  className="
                    bg-[#EEF7F0]
                    text-[#2D3A2E]
                    px-3
                    py-1
                    rounded-full
                    text-xs
                    font-semibold
                  "
                >
                  👍 {complaint.vote_count || 0} Votes
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TopComplaints;