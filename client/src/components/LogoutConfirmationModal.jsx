function LogoutConfirmationModal({
  isOpen,
  onCancel,
  onConfirm,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="
        fixed
        inset-0
        z-[100]
        flex
        items-center
        justify-center
        bg-black/40
        backdrop-blur-sm
        px-4
      "
    >
      <div
        className="
          w-full
          max-w-md
          bg-white
          rounded-3xl
          shadow-2xl
          p-6
          md:p-8
          animate-[fadeIn_0.2s_ease-out]
        "
      >

        {/* ICON */}
        <div className="flex justify-center mb-5">

          <div
            className="
              w-14
              h-14
              rounded-full
              bg-red-50
              text-red-600
              flex
              items-center
              justify-center
            "
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              className="w-7 h-7"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6A2.25 2.25 0 0 0 5.25 5.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15"
              />

              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M18 12H9m0 0 3-3m-3 3 3 3"
              />
            </svg>
          </div>

        </div>

        {/* TITLE */}
        <h2 className="text-xl md:text-2xl font-bold text-center text-[#2D3A2E]">
          Logout Confirmation
        </h2>

        {/* MESSAGE */}
        <p className="text-gray-500 text-center mt-3 leading-6">
          Are you sure you want to logout from your CivicConnect account?
        </p>

        {/* BUTTONS */}
        <div className="flex gap-3 mt-7">

          <button
            onClick={onCancel}
            className="
              flex-1
              px-4
              py-3
              rounded-xl
              border
              border-gray-200
              text-gray-700
              font-semibold
              hover:bg-gray-50
              transition
            "
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="
              flex-1
              px-4
              py-3
              rounded-xl
              bg-red-600
              hover:bg-red-700
              text-white
              font-semibold
              transition
            "
          >
            Logout
          </button>

        </div>

      </div>
    </div>
  );
}

export default LogoutConfirmationModal;