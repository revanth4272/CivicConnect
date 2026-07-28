import { useEffect, useState, lazy, Suspense } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast"; // Added missing import used in catch block
import Layout from "../components/Layout";
import DashboardCard from "../components/DashboardCard";
import LoadingSkeleton from "../components/LoadingSkeleton";
import {
  FaUsers,
  FaClipboardList,
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
  FaVoteYea,
  FaDonate,
  FaHandHoldingHeart,
} from "react-icons/fa";
import { motion } from "framer-motion";

// Lazy load heavy / non-critical components
const AnalyticsDashboard = lazy(() => import("../components/AnalyticsDashboard"));
const NotificationBell = lazy(() => import("../components/NotificationBell"));

function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

      const API_URL =
        import.meta.env.VITE_API_URL || "http://localhost:5000";

      const res = await axios.get(`${API_URL}/api/admin/stats`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setStats(res.data);
    } catch (err) {
      console.error(err);
      toast.error(
        err.response?.data?.message || "Something went wrong."
      );
    }
  };

  if (!stats) {
    return (
      <Layout>
        <LoadingSkeleton />
      </Layout>
    );
  }

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        {/* HEADER */}
        <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-4 md:p-6 lg:p-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#2D3A2E]">
                Welcome Back, Admin 👋
              </h1>
              <p className="text-sm md:text-base text-gray-500 mt-2">
                Manage complaints, users, campaigns and donations from one place.
              </p>
            </div>
            <Suspense fallback={null}>
              <NotificationBell />
            </Suspense>
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">
          <DashboardCard
            title="Users"
            value={stats.total_users}
            icon={<FaUsers />}
            color="bg-[#7A9B76]"
          />
          <DashboardCard
            title="Complaints"
            value={stats.total_complaints}
            icon={<FaClipboardList />}
            color="bg-[#7A9B76]"
          />
          <DashboardCard
            title="Approved"
            value={stats.approved_complaints}
            icon={<FaCheckCircle />}
            color="bg-[#7A9B76]"
          />
          <DashboardCard
            title="Pending"
            value={stats.pending_complaints}
            icon={<FaClock />}
            color="bg-[#7A9B76]"
          />
          <DashboardCard
            title="Rejected"
            value={stats.rejected_complaints}
            icon={<FaTimesCircle />}
            color="bg-[#7A9B76]"
          />
          <DashboardCard
            title="Votes"
            value={stats.total_votes}
            icon={<FaVoteYea />}
            color="bg-[#7A9B76]"
          />
          <DashboardCard
            title="Campaigns"
            value={stats.total_campaigns}
            icon={<FaHandHoldingHeart />}
            color="bg-[#7A9B76]"
          />
          <DashboardCard
            title="Donations"
            value={`₹${Number(stats.total_donations).toLocaleString("en-IN")}`}
            icon={<FaDonate />}
            color="bg-[#7A9B76]"
          />
        </div>

        {/* QUICK ACTIONS */}
        <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-4 md:p-6 lg:p-8 mt-10">
          <h2 className="text-2xl font-bold text-[#2D3A2E] mb-6">
            Quick Actions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            <Link
              to="/admin/complaints"
              className="group bg-white border border-[#E6ECE3] rounded-2xl p-5 md:p-6 shadow-md hover:bg-[#4F8A5B] hover:text-white transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="text-4xl md:text-5xl mb-4 transition-transform duration-300 group-hover:scale-110">
                📋
              </div>
              <h3 className="text-lg md:text-xl font-bold">
                Manage Complaints
              </h3>
              <p className="mt-2 text-sm md:text-base text-gray-500 group-hover:text-white/90 transition-colors duration-300">
                Review and update complaint status.
              </p>
            </Link>

            <Link
              to="/admin/users"
              className="group bg-white border border-[#E6ECE3] rounded-2xl p-5 md:p-6 shadow-md hover:bg-[#4F8A5B] hover:text-white transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="text-4xl md:text-5xl mb-4 transition-transform duration-300 group-hover:scale-110">
                👥
              </div>
              <h3 className="text-lg md:text-xl font-bold">Manage Users</h3>
              <p className="mt-2 text-sm md:text-base text-gray-500 group-hover:text-white/90 transition-colors duration-300">
                View and control user accounts.
              </p>
            </Link>

            <Link
              to="/admin/create-campaign"
              className="group bg-white border border-[#E6ECE3] rounded-2xl p-5 md:p-6 shadow-md hover:bg-[#4F8A5B] hover:text-white transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="text-4xl md:text-5xl mb-4 transition-transform duration-300 group-hover:scale-110">
                💰
              </div>
              <h3 className="text-lg md:text-xl font-bold">
                Create Campaign
              </h3>
              <p className="mt-2 text-sm md:text-base text-gray-500 group-hover:text-white/90 transition-colors duration-300">
                Launch a new donation campaign.
              </p>
            </Link>

            <Link
              to="/admin/campaigns"
              className="group bg-white border border-[#E6ECE3] rounded-2xl p-5 md:p-6 shadow-md hover:bg-[#4F8A5B] hover:text-white transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="text-4xl md:text-5xl mb-4 transition-transform duration-300 group-hover:scale-110">
                ❤️
              </div>
              <h3 className="text-lg md:text-xl font-bold">
                Donation Campaigns
              </h3>
              <p className="mt-2 text-sm md:text-base text-gray-500 group-hover:text-white/90 transition-colors duration-300">
                Monitor fundraising campaigns.
              </p>
            </Link>
          </div>
        </div>

        {/* ANALYTICS */}
        <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-4 md:p-6 lg:p-8 mt-10">
          <h2 className="text-2xl font-bold text-[#2D3A2E] mb-6">
            Platform Analytics
          </h2>
          <div className="overflow-x-auto">
            <Suspense fallback={<LoadingSkeleton />}>
              <AnalyticsDashboard />
            </Suspense>
          </div>
        </div>
      </motion.div>
    </Layout>
  );
}

export default AdminDashboard;