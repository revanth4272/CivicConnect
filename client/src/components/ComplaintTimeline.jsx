const steps = [
  "pending_verification",
  "approved",
  "assigned",
  "in_progress",
  "resolved"
];

function ComplaintTimeline({ status }) {
  const current = steps.indexOf(status);

  return (
    <div className="mt-8">
      <h2 className="text-lg
md:text-xl font-bold mb-6">
        Progress Timeline
      </h2>

      <div className="space-y-6">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center gap-4">
            <div
              className={`w-5 h-5 rounded-full
              ${index <= current ? "bg-green-600" : "bg-gray-300"}`}
            />
            <p
              className={`capitalize
              ${index <= current ? "text-green-700 font-semibold" : "text-sm md:text-base text-gray-500"}`}
            >
              {step.replaceAll("_", " ")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ComplaintTimeline;