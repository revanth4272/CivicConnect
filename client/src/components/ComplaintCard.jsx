function ComplaintCard({ complaint }) {
  return (
    <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10p-5
md:p-6 shadow-sm border border-[#E6E9DF] overflow-hidden">
      {complaint.image_url && (
        <img className="
w-full
object-cover
rounded-2xl
"
          src={complaint.image_url}
          alt={complaint.title}
          className="w-full h-56 object-cover rounded-2xl mb-4"
          loading="lazy"
decoding="async"
        />
      )}

      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-lg
md:text-xl font-bold text-[#2D3A2E]">
            {complaint.title}
          </h2>
          <p className="text-gray-600 mt-2">
            {complaint.description}
          </p>
        </div>

        <span className="bg-[#E8F1E5] text-[#2D3A2E] px-3 py-1 rounded-full text-sm font-medium">
          {complaint.status}
        </span>
      </div>

      <div className="mt-4 text-sm text-sm
md:text-base
text-gray-500">
        <p>Category: {complaint.category}</p>
        <p>Ward: {complaint.ward}</p>
        <p>Location: {complaint.location}</p>
      </div>
    </div>
  );
}

import { memo } from "react";

export default memo(ComplaintCard);