import { useEffect, useState, memo } from "react";
import axios from "axios";
import { motion } from "framer-motion";

import StatusChart from "./StatusChart";
import MonthlyChart from "./MonthlyChart";
import CategoryChart from "./CategoryChart";
import WardChart from "./WardChart";
import RecentActivity from "./RecentActivity";
import TopComplaints from "./TopComplaints";

function AnalyticsDashboard() {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/admin/analytics",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setAnalytics(res.data);
    } catch(err){

console.error(err);

toast.error(

err.response?.data?.message ||

"Something went wrong."

);

}
  };

  if (!analytics) {
    return (
      <div className="text-center py-10 text-lg font-semibold">
        Loading Analytics...
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8 mt-10"
    >
      <div className="grid lg:grid-cols-2 gap-8">
        <StatusChart data={analytics.statusCounts} />
        <MonthlyChart data={analytics.monthlyCounts} />
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <CategoryChart data={analytics.categoryCounts} />
        <WardChart data={analytics.wardCounts} />
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <TopComplaints complaints={analytics.topComplaints} />
        <RecentActivity complaints={analytics.recentComplaints} />
      </div>
    </motion.div>
  );
}

export default AnalyticsDashboard;