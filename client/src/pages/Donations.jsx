import { useEffect, useState, memo } from "react";
import Layout from "../components/Layout";
import DonationCard from "../components/DonationCard";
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
function Donations() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const fetchCampaigns = async () => {
    try {
      const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

      const response = await api.get(
        "/donation-campaigns",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setCampaigns(response.data);
    } catch(err){

console.error(err);

toast.error(

err.response?.data?.message ||

"Something went wrong."

);

}  finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="text-center py-20 text-xl font-semibold">
          Loading Donation Campaigns...
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-[#2D3A2E]">
            Donation Campaigns
          </h1>
          <p className="text-sm
md:text-base
text-sm
md:text-base
text-gray-500 mt-3">
            Support verified civic causes and make a real impact in your community.
          </p>
        </div>

        {campaigns.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10shadow-lg p-16 text-center">
            <h2 className="text-2xl font-bold">
              No Active Campaigns
            </h2>
            <p className="text-sm
md:text-base
text-sm
md:text-base
text-gray-500 mt-3">
              There are currently no donation campaigns available.
            </p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-8">
            {campaigns.map((campaign) => (
              <DonationCard
                key={campaign.id}
                campaign={campaign}
              />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Donations;