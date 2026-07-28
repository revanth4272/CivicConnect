function DeleteConfirmationModal({
  isOpen,
  title = "Delete Campaign?",
  message = "This action cannot be undone.",
  onCancel,
  onConfirm,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 px-4">
      <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10shadow-2xl p-8 w-full max-w-md animate-fadeIn">

        <h2 className="text-2xl font-bold text-red-600 mb-4">
          {title}
        </h2>

        <p className="text-gray-600 mb-8">
          {message}
        </p>

        <div className="flex justify-end gap-4">

          <button
            onClick={onCancel}
            className="px-6 py-2 rounded-xl border hover:bg-gray-100 transition"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="px-6 py-2 rounded-xl bg-red-600 text-white hover:bg-red-700 transition"
          >
            Delete
          </button>

        </div>

      </div>
    </div>
  );
}

export default DeleteConfirmationModal;