import { useEffect, useState, memo } from "react";
import { Link } from "react-router-dom";
import {
  FaClipboardList,
  FaCheckCircle,
  FaVoteYea,
  FaDonate,
  FaArrowRight
} from "react-icons/fa";

import api from "../services/api";
import Layout from "../components/Layout";
import CitizenQuickActions from "../components/CitizenQuickActions";
import {motion} from "framer-motion";
<Layout>

<motion.div
initial={{ opacity:0, y:15 }}
animate={{ opacity:1, y:0 }}
transition={{ duration:0.35 }}
>

{/* page */}

</motion.div>

</Layout>
function CitizenDashboard() {
  const user = JSON.parse(
    localStorage.getItem("user") ||
    sessionStorage.getItem("user")
  );

  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
  let ignore = false;

  const load = async () => {
    if (!ignore) {
      await fetchDashboard();
    }
  };

  load();

  return () => {
    ignore = true;
  };
}, []);

  const fetchDashboard = async () => {
    try {
      const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

      const res = await api.get("/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setDashboard(res.data);
    } catch(err){

console.error(err);

toast.error(

err.response?.data?.message ||

"Something went wrong."

);

}
  };

  if (!dashboard) {
    return (
      <Layout>
        <div className="text-center py-24 text-lg
md:text-xl font-semibold text-[#2D3A2E]">
          Loading Dashboard...
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* HERO */}
      <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10shadow-sm border border-[#E6ECE3] p-10">
        <h1 className="text-2xl
md:text-xl
md:text-2xl
lg:text-3xl
lg:text-4xl font-bold text-[#2D3A2E]">
          Welcome Back,
          <span className="text-[#7A9B76]">
            {" "}
            {user?.full_name}
          </span>
          👋
        </h1>
        <p className="text-sm
md:text-base
text-gray-500 mt-3 text-lg">
          Here's a quick overview of your CivicConnect activity.
        </p>

        <div className="flex flex-wrap gap-4 mt-8">
          <Link
            to="/create-complaint"
            className="
              bg-[#7A9B76]
              text-white
              px-6
              py-3
              rounded-xl
              hover:bg-[#688862]
              transition
            "
          >
            Raise Complaint
          </Link>
          <Link
            to="/community-issues"
            className="
              border
              border-[#7A9B76]
              text-[#2D3A2E]
              px-6
              py-3
              rounded-xl
              hover:bg-[#EEF2E6]
              transition
            "
          >
            Browse Community Issues
          </Link>
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4   gap-6 mt-10">
        <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10border border-[#E6ECE3] shadow-sm p-5
md:p-6">
          <FaClipboardList className="text-[#7A9B76] text-xl
md:text-2xl
lg:text-3xl" />
          <p className="text-sm
md:text-base
text-gray-500 mt-5">Active Complaints</p>
          <h2 className="text-2xl
md:text-xl
md:text-2xl
lg:text-3xl
lg:text-4xl font-bold text-[#2D3A2E] mt-2">
            {dashboard.activeComplaints}
          </h2>
        </div>

        <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10border border-[#E6ECE3] shadow-sm p-5
md:p-6">
          <FaCheckCircle className="text-green-600 text-xl
md:text-2xl
lg:text-3xl" />
          <p className="text-sm
md:text-base
text-gray-500 mt-5">Resolved</p>
          <h2 className="text-2xl
md:text-xl
md:text-2xl
lg:text-3xl
lg:text-4xl font-bold text-[#2D3A2E] mt-2">
            {dashboard.resolvedComplaints}
          </h2>
        </div>

        <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10border border-[#E6ECE3] shadow-sm p-5
md:p-6">
          <FaVoteYea className="text-[#7A9B76] text-xl
md:text-2xl
lg:text-3xl" />
          <p className="text-sm
md:text-base
text-gray-500 mt-5">Votes Cast</p>
          <h2 className="text-2xl
md:text-xl
md:text-2xl
lg:text-3xl
lg:text-4xl font-bold text-[#2D3A2E] mt-2">
            {dashboard.totalVotes}
          </h2>
        </div>

        <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10border border-[#E6ECE3] shadow-sm p-5
md:p-6">
          <FaDonate className="text-[#7A9B76] text-xl
md:text-2xl
lg:text-3xl" />
          <p className="text-sm
md:text-base
text-gray-500 mt-5">Donations</p>
          <h2 className="text-2xl
md:text-xl
md:text-2xl
lg:text-3xl
lg:text-4xl font-bold text-[#2D3A2E] mt-2">
            ₹{dashboard.totalDonations}
          </h2>
        </div>
      </div>

      {/* RECENT */}
      <div className="grid lg:grid-cols-2 gap-8 mt-10">
        <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10shadow-sm border border-[#E6ECE3] p-4
md:p-5
md:p-6
lg:p-8">
          <h2 className="text-2xl font-bold text-[#2D3A2E] mb-6">
            Recent Complaints
          </h2>
          {dashboard.recentComplaints.length === 0 ? (
            <p className="text-sm
md:text-base
text-gray-500">No complaints available.</p>
          ) : (
            dashboard.recentComplaints.map(item => (
              <div
                key={item.id}
                className="
                  py-4
                  border-b
                  last:border-none
                "
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold text-[#2D3A2E]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-sm
md:text-base
text-gray-500 mt-1">
                      {item.status}
                    </p>
                  </div>
                  <FaArrowRight className="text-[#7A9B76]" />
                </div>
              </div>
            ))
          )}
        </div>

        <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10shadow-sm border border-[#E6ECE3] p-4
md:p-5
md:p-6
lg:p-8">
          <h2 className="text-2xl font-bold text-[#2D3A2E] mb-6">
            Recent Donations
          </h2>
          {dashboard.recentDonations.length === 0 ? (
            <p className="text-sm
md:text-base
text-gray-500">No donations made yet.</p>
          ) : (
            dashboard.recentDonations.map((item, index) => (
              <div
                key={index}
                className="
                  py-4
                  border-b
                  last:border-none
                "
              >
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold text-[#2D3A2E]">
                      ₹{item.amount}
                    </h3>
                    <p className="text-sm text-sm
md:text-base
text-gray-500 mt-1">
                      {new Date(item.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* QUICK ACTIONS */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-[#2D3A2E] mb-6">
          Quick Actions
        </h2>
        <CitizenQuickActions />
      </div>
    </Layout>
  );
}

export default CitizenDashboard;