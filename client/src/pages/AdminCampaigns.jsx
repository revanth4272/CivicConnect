import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import Layout from "../components/Layout";
import api from "../services/api";

function AdminCampaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [filteredCampaigns, setFilteredCampaigns] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  // ===============================
  // FETCH CAMPAIGNS
  // ===============================

  useEffect(() => {
    fetchCampaigns();
  }, []);

  // ===============================
  // FILTER CAMPAIGNS
  // ===============================

  useEffect(() => {
    filterCampaigns();
  }, [campaigns, search, statusFilter]);

  const fetchCampaigns = async () => {
    try {
      const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

      const res = await api.get(
        "/donation-campaigns",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setCampaigns(res.data);
    } catch (err) {
      console.error(
        "Fetch campaigns error:",
        err
      );

      toast.error(
        err.response?.data?.message ||
          "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  const filterCampaigns = () => {
    let list = [...campaigns];

    // Status filter
    if (statusFilter !== "all") {
      list = list.filter(
        (campaign) =>
          campaign.funding_status === statusFilter
      );
    }

    // Search filter
    if (search.trim()) {
      list = list.filter((campaign) =>
        campaign.title
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    setFilteredCampaigns(list);
  };

  // ===============================
  // LOADING
  // ===============================

  if (loading) {
    return (
      <Layout>
        <div className="text-center py-20 text-lg md:text-xl">
          Loading Campaigns...
        </div>
      </Layout>
    );
  }

  // ===============================
  // UI
  // ===============================

  return (
    <Layout>
      {/* HEADER */}

      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-5 mb-10">
        <div>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#2D3A2E]">
            Donation Campaigns
          </h1>

          <p className="text-sm md:text-base text-gray-500 mt-2">
            Manage fundraising campaigns
          </p>
        </div>

        <Link
          to="/admin/create-campaign"
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl transition"
        >
          + Create Campaign
        </Link>
      </div>

      {/* SEARCH + FILTER */}

      <div className="grid lg:grid-cols-2 gap-5 mb-8">
        <input
          type="text"
          placeholder="Search Campaign..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="border rounded-xl p-3 w-full focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value)
          }
          className="border rounded-xl p-3 w-full focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option value="all">
            All Campaigns
          </option>

          <option value="active">
            Active
          </option>

          <option value="completed">
            Completed
          </option>
        </select>
      </div>

      {/* CAMPAIGNS */}

      <div className="grid lg:grid-cols-2 gap-8">
        {filteredCampaigns.map(
          (campaign) => {
            const progress =
              campaign.target_amount > 0
                ? Math.min(
                    (campaign.raised_amount /
                      campaign.target_amount) *
                      100,
                    100
                  )
                : 0;

            return (
              <div
                key={campaign.id}
                className="bg-white rounded-3xl shadow-lg overflow-hidden border border-[#E6ECE3]"
              >
                {/* IMAGE */}

                <img
                  src={
                    campaign.image_url ||
                    "https://placehold.co/800x400"
                  }
                  alt={campaign.title}
                  className="w-full h-56 object-cover"
                  loading="lazy"
                  decoding="async"
                />

                {/* CONTENT */}

                <div className="p-5 md:p-6">
                  {/* TITLE + STATUS */}

                  <div className="flex justify-between items-center gap-4">
                    <h2 className="text-xl md:text-2xl font-bold text-[#2D3A2E]">
                      {campaign.title}
                    </h2>

                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold whitespace-nowrap ${
                        campaign.funding_status ===
                        "completed"
                          ? "bg-green-600 text-white"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {campaign.funding_status}
                    </span>
                  </div>

                  {/* DESCRIPTION */}

                  <p className="text-sm md:text-base text-gray-500 mt-4 line-clamp-3">
                    {campaign.description}
                  </p>

                  {/* PROGRESS */}

                  <div className="mt-6">
                    <div className="flex justify-between mb-2">
                      <span>
                        ₹
                        {Number(
                          campaign.raised_amount || 0
                        ).toLocaleString("en-IN")}
                      </span>

                      <span>
                        ₹
                        {Number(
                          campaign.target_amount || 0
                        ).toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="bg-gray-200 rounded-full h-4 overflow-hidden">
                      <div
                        className="bg-green-600 h-4 transition-all duration-500"
                        style={{
                          width: `${progress}%`,
                        }}
                      />
                    </div>

                    <div className="text-right text-sm md:text-base text-gray-500 mt-2">
                      {progress.toFixed(1)}%
                    </div>
                  </div>

                  {/* ACTIONS */}

                  <div className="grid grid-cols-2 gap-3 mt-8">
                    <Link
                      to={`/campaign/${campaign.id}`}
                      className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl text-center transition"
                    >
                      View
                    </Link>

                    <Link
                      to={`/admin/edit-campaign/${campaign.id}`}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-xl text-center transition"
                    >
                      Edit
                    </Link>
                  </div>
                </div>
              </div>
            );
          }
        )}
      </div>

      {/* NO CAMPAIGNS */}

      {!filteredCampaigns.length && (
        <div className="text-center text-sm md:text-base text-gray-500 py-20">
          No Campaign Found
        </div>
      )}
    </Layout>
  );
}

export default AdminCampaigns;