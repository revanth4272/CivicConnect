import { memo, useState } from "react";
import { useNavigate } from "react-router-dom";
import LogoutConfirmationModal from "./LogoutConfirmationModal";

function Navbar({ sidebarOpen, setSidebarOpen }) {
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const user = JSON.parse(
    localStorage.getItem("user") ||
      sessionStorage.getItem("user") ||
      "null"
  );

  // ===============================
  // LOGOUT HANDLERS
  // ===============================

  const logout = () => {
    setShowLogoutModal(true);
  };

  const confirmLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    setShowLogoutModal(false);
    navigate("/login", { replace: true });
  };

  return (
    <header
      className="
        h-20
        bg-white
        border-b
        border-[#E4ECE4]
        px-4
        md:px-6
        lg:px-8
        flex
        items-center
        justify-between
        sticky
        top-0
        z-50
      "
    >
      {/* ================= LEFT SIDE ================= */}

      <div className="flex items-center gap-4">
        {/* Mobile Menu */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="
            md:hidden
            text-xl
            text-[#243424]
            hover:text-[#4F8A5B]
            transition
          "
          aria-label="Open menu"
        >
          ☰
        </button>

        {/* CivicConnect Logo */}
        <div
          className="
            w-12
            h-12
            rounded-xl
            bg-[#4F8A5B]
            flex
            items-center
            justify-center
            text-white
            font-bold
            text-lg
            md:text-xl
            shadow-sm
          "
        >
          CC
        </div>

        {/* Brand Name */}
        <div>
          <h1
            className="
              text-lg
              md:text-xl
              font-bold
              text-[#243424]
            "
          >
            CivicConnect
          </h1>

          <p
            className="
              hidden
              md:block
              text-sm
              text-gray-500
            "
          >
            Smart Civic Complaint Platform
          </p>
        </div>
      </div>

      {/* ================= RIGHT SIDE ================= */}

      <div className="flex items-center gap-3 md:gap-4">
        {/* User Information - Desktop */}
        <div className="hidden md:block text-right">
          <h3 className="font-semibold text-[#243424]">
            {user?.full_name || "User"}
          </h3>

          <p
            className="
              text-sm
              text-gray-500
              capitalize
            "
          >
            {user?.role || "Citizen"} Portal
          </p>
        </div>

        {/* ================= PROFILE ICON ================= */}

        <button
          onClick={() => navigate("/profile")}
          className="
            w-11
            h-11
            md:w-12
            md:h-12
            rounded-full
            bg-[#EAF3EA]
            border
            border-[#D6E5D6]
            flex
            items-center
            justify-center
            text-[#4F8A5B]
            hover:bg-[#4F8A5B]
            hover:text-white
            hover:border-[#4F8A5B]
            transition-all
            duration-200
            shadow-sm
            hover:shadow-md
          "
          title="My Profile"
          aria-label="Open profile"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="
                M15.75 6
                a3.75 3.75 0 1 1-7.5 0
                3.75 3.75 0 0 1 7.5 0ZM4.5
                20.25a8.25 8.25 0 0 1
                15 0
              "
            />
          </svg>
        </button>

        {/* ================= LOGOUT ================= */}

        <button
          onClick={logout}
          className="
            px-4
            md:px-5
            py-2
            rounded-xl
            bg-[#4F8A5B]
            text-white
            hover:bg-[#42734B]
            transition
            font-medium
          "
        >
          Logout
        </button>
      </div>

      {/* Logout Modal */}
      <LogoutConfirmationModal
        isOpen={showLogoutModal}
        onCancel={() => setShowLogoutModal(false)}
        onConfirm={confirmLogout}
      />
    </header>
  );
}

export default memo(Navbar);