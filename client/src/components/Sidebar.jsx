import { memo } from "react";
import { Link, useLocation } from "react-router-dom";

function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const location = useLocation();

  const storedUser =
    localStorage.getItem("user") ||
    sessionStorage.getItem("user");

  const user = storedUser ? JSON.parse(storedUser) : null;

  const isAdmin = user?.role === "admin";

  const Item = ({ to, label }) => (
    <Link
      to={to}
      onClick={() => setSidebarOpen(false)}
      className={`px-4 py-3 rounded-xl transition-all duration-300 font-medium ${
        location.pathname === to
          ? "bg-[#4F8A5B] text-white shadow-lg"
          : "text-[#243424] hover:bg-[#EAF5EC] hover:translate-x-1"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <>
      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:static top-20 left-0 z-40 w-64 bg-white border-r border-[#E4ECE4] h-[calc(100vh-80px)] overflow-y-auto p-5 md:p-6 transition-transform duration-300 ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full md:translate-x-0"
        }`}
      >
        <h2 className="text-lg font-bold text-[#243424] mb-8">
          Navigation
        </h2>

        <div className="flex flex-col gap-2">
          <Item to="/dashboard" label="Dashboard" />

          {isAdmin ? (
            <>
              <Item
                to="/admin/complaints"
                label="Manage Complaints"
              />

              <Item
                to="/admin/users"
                label="Users"
              />

              <Item
                to="/admin/campaigns"
                label="Campaigns"
              />

              <Item
                to="/admin/create-campaign"
                label="Create Campaign"
              />

              <Item
                to="/donation-history"
                label="Donation History"
              />

              <Item
                to="/profile"
                label="Profile"
              />
            </>
          ) : (
            <>
              <Item
                to="/complaints"
                label="My Complaints"
              />

              <Item
                to="/create-complaint"
                label="Raise Complaint"
              />

              <Item
                to="/community-issues"
                label="Community Issues"
              />

              <Item
                to="/donations"
                label="Donations"
              />

              <Item
                to="/donation-history"
                label="Donation History"
              />

              <Item
                to="/profile"
                label="Profile"
              />
            </>
          )}
        </div>
      </aside>
    </>
  );
}

export default memo(Sidebar);