function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-[#F7FAF5] p-5 md:p-6 lg:p-8">
      <div className="space-y-6">

        <div className="h-14 w-72 rounded-2xl bg-gray-200 animate-pulse"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, index) => (
            <div
              key={index}
              className="h-40 rounded-3xl bg-gray-200 animate-pulse"
            />
          ))}
        </div>

      </div>
    </div>
  );
}

export default LoadingSkeleton;