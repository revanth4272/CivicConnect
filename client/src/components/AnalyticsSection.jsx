function AnalyticsSection({ title, subtitle, children }) {
  return (
    <div
      className="
        bg-white
        rounded-3xl
        shadow-lg
        p-5
md:p-6
        mb-8
      "
    >
      <div className="mb-6">
        <h2
          className="
            text-2xl
            font-bold
            text-[#2D3A2E]
          "
        >
          {title}
        </h2>
        <p
          className="
            text-sm
md:text-base
text-gray-500
            mt-1
          "
        >
          {subtitle}
        </p>
      </div>

      {children}
    </div>
  );
}

export default AnalyticsSection;