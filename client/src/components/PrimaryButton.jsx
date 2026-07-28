function PrimaryButton({
  children,
  onClick,
  type = "button",
  className = "",
  disabled = false
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        px-6
        py-3
        rounded-2xl
        bg-linear-to-r
        from-green-600
        to-emerald-500
        text-white
        font-semibold
        shadow-lg
        hover:shadow-xl
        hover:scale-105
        active:scale-95
        transition-all
        duration-300
        disabled:opacity-60
        disabled:cursor-not-allowed
        ${className}
      `}
    >
      {children}
    </button>
  );
}

export default PrimaryButton;