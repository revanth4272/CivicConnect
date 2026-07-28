import { useEffect, useState, memo } from "react";
import Layout from "../components/Layout";
import api from "../services/api";
import toast from "react-hot-toast";

function DonationHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

      const res = await api.get(
        "/donations/history",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setHistory(res.data.donations);
    } catch(err){

console.error(err);

toast.error(

err.response?.data?.message ||

"Something went wrong."

);

} finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="text-center py-20 text-lg
md:text-xl">
          Loading Donation History...
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <h1 className="text-2xl
md:text-xl
md:text-2xl
lg:text-3xl
lg:text-4xl font-bold text-[#2D3A2E]">
            My Donations
          </h1>
          <p className="text-sm
md:text-base
text-gray-500 mt-2">
            Track all your contributions.
          </p>
        </div>

        {history.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10shadow-lg p-20 text-center">
            <h2 className="text-2xl font-semibold">
              No Donations Yet
            </h2>
            <p className="text-sm
md:text-base
text-gray-500 mt-3">
              Your donations will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {history.map((donation) => (
              <div
                key={donation.id}
                className="bg-white rounded-3xl shadow-lg p-5
md:p-6 flex flex-col md:flex-row gap-6"
              >
                <img className="
w-full
object-cover
rounded-2xl
"
                  src={
                    donation.donation_campaigns?.image_url ||
                    "https://placehold.co/250x180"
                  }
                  alt=""
                  className="w-full md:w-56 h-40 object-cover rounded-2xl"
                  loading="lazy"
decoding="async"
                />

                <div className="flex-1">
                  <h2 className="text-2xl font-bold">
                    {donation.donation_campaigns?.title}
                  </h2>

                  <p className="text-sm
md:text-base
text-gray-500 mt-2">
                    Beneficiary:{" "}
                    <strong>
                      {donation.donation_campaigns?.beneficiary_name}
                    </strong>
                  </p>

                  <div className="mt-5 flex flex-wrap gap-6">
                    <div>
                      <p className="text-sm
md:text-base
text-gray-500 text-sm">
                        Donation Amount
                      </p>
                      <h3 className="text-2xl font-bold text-green-600">
                        ₹{donation.amount}
                      </h3>
                    </div>

                    <div>
                      <p className="text-sm
md:text-base
text-gray-500 text-sm">
                        Date
                      </p>
                      <h3 className="font-semibold">
                        {new Date(donation.created_at).toLocaleDateString()}
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}

export default DonationHistory;