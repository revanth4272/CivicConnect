import { FaInbox } from "react-icons/fa";

function EmptyState({
  title,
  description
}) {
  return (
    <div className="text-center py-20">

      <FaInbox
        className="
          text-7xl
          mx-auto
          text-gray-300
        "
      />

      <h2 className="text-2xl font-bold mt-6">

        {title}

      </h2>

      <p className="text-sm
md:text-base
text-gray-500 mt-3">

        {description}

      </p>

    </div>
  );
}

export default EmptyState;