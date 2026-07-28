function TimelineCard({ update }) {
  return (
    <div className="flex gap-5">

      <div className="flex flex-col items-center">

        <div className="w-5 h-5 rounded-full bg-green-600"></div>

        <div className="flex-1 w-1 bg-green-300"></div>

      </div>

      <div className="bg-white rounded-2xl shadow-md p-5 flex-1 border">

        <h3 className="font-semibold text-lg text-[#2D3A2E]">
          {update.update_message}
        </h3>

        {update.expected_completion && (
          <p className="mt-2 text-sm text-blue-600">
            Expected Completion:
            {" "}
            {new Date(
              update.expected_completion
            ).toLocaleDateString()}
          </p>
        )}

        <p className="text-sm
md:text-base
text-gray-500 text-sm mt-3">
          Updated on
          {" "}
          {new Date(
            update.created_at
          ).toLocaleString()}
        </p>

      </div>

    </div>
  );
}

export default TimelineCard;