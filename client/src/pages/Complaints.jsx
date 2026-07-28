import { useEffect, useState, memo } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import ComplaintCard from "../components/ComplaintCard";
import api from "../services/api";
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
function Complaints() {
  const [complaints, setComplaints] = useState([]);

  const fetchComplaints = async () => {
    try {
      const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");
      const response = await api.get(
        "/complaints/my",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setComplaints(response.data);
    } catch(err){

console.error(err);

toast.error(

err.response?.data?.message ||

"Something went wrong."

);

}
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  return (
    <Layout>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-xl
md:text-2xl
lg:text-3xl font-bold text-[#2D3A2E]">
          My Complaints
        </h1>
        <Link
          to="/create-complaint"
          className="bg-[#7A9B76] text-white px-5 py-3 rounded-xl"
        >
          + Report Issue
        </Link>
      </div>

      <div className="space-y-5">
        {complaints.map((complaint) => (
          <ComplaintCard
            key={complaint.id}
            complaint={complaint}
          />
        ))}
      </div>
    </Layout>
  );
}

export default Complaints;