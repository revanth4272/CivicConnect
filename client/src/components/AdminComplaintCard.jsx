function AdminComplaintCard({
  complaint,
  onApprove,
  onReject,
  onInProgress,
  onResolve
}) {

  const getStatusColor = () => {

    switch (
      complaint.status
    ) {

      case "pending_verification":
        return "bg-yellow-100 text-yellow-700";

      case "approved":
        return "bg-green-100 text-green-700";

      case "in_progress":
        return "bg-blue-100 text-blue-700";

      case "resolved":
        return "bg-emerald-100 text-emerald-700";

      case "rejected":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (

    <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10p-5
md:p-6 shadow-sm border border-[#E6E9DF]">

      {complaint.image_url && (

        <img className="
w-full
object-cover
rounded-2xl
"           
          src={complaint.image_url}
          alt={complaint.title}
          className="
            w-full
            h-56
            object-cover
            rounded-2xl
            mb-4
          "
          loading="lazy"
decoding="async"
        />

      )}

      <h2 className="text-lg
md:text-xl font-bold text-[#2D3A2E]">
        {complaint.title}
      </h2>

      <p className="text-gray-600 mt-2">
        {complaint.description}
      </p>

      <div className="mt-4 text-sm text-sm
md:text-base
text-gray-500">

        <p>
          Category:
          {" "}
          {complaint.category}
        </p>

        <p>
          Ward:
          {" "}
          {complaint.ward}
        </p>

        <p>
          Location:
          {" "}
          {complaint.location}
        </p>

      </div>

      <div className="mt-4">

        <span
          className={`
            px-3
            py-1
            rounded-full
            text-sm
            font-semibold
            ${getStatusColor()}
          `}
        >
          {complaint.status}
        </span>

      </div>

      <div className="flex flex-wrap gap-3 mt-6">

        {complaint.status ===
          "pending_verification" && (
          <>
            <button
              onClick={() =>
                onApprove(
                  complaint.id
                )
              }
              className="
                bg-green-600
                text-white
                px-4
                py-2
                rounded-xl
              "
            >
              Approve
            </button>

            <button
              onClick={() =>
                onReject(
                  complaint.id
                )
              }
              className="
                bg-red-600
                text-white
                px-4
                py-2
                rounded-xl
              "
            >
              Reject
            </button>
          </>
        )}

        {complaint.status ===
          "approved" && (
          <button
            onClick={() =>
              onInProgress(
                complaint.id
              )
            }
            className="
              bg-blue-600
              text-white
              px-4
              py-2
              rounded-xl
            "
          >
            Move To In Progress
          </button>
        )}

        {complaint.status ===
          "in_progress" && (
          <button
            onClick={() =>
              onResolve(
                complaint.id
              )
            }
            className="
              bg-purple-600
              text-white
              px-4
              py-2
              rounded-xl
            "
          >
            Mark Resolved
          </button>
        )}

        {complaint.status ===
          "resolved" && (

          <div
            className="
              bg-emerald-100
              text-emerald-700
              px-4
              py-2
              rounded-xl
              font-semibold
            "
          >
            ✅ Complaint Resolved
          </div>

        )}

      </div>

    </div>

  );
}

export default AdminComplaintCard;