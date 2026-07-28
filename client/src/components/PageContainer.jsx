function PageContainer({ title, subtitle, children }) {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-green-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-6 py-8">

        {(title || subtitle) && (
          <div className="mb-8">
            <h1 className="text-2xl
md:text-xl
md:text-2xl
lg:text-3xl
lg:text-4xl font-bold text-slate-800">
              {title}
            </h1>

            {subtitle && (
              <p className="text-sm
md:text-base
text-gray-500 mt-2">
                {subtitle}
              </p>
            )}
          </div>
        )}

        {children}

      </div>
    </div>
  );
}

export default PageContainer;