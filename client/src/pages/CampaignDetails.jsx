import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import api from "../services/api";
import DonationCard from "../components/DonationCard";
import DeleteConfirmationModal from "../components/DeleteConfirmationModal";
import toast from "react-hot-toast";

function CampaignDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [campaign, setCampaign] = useState(null);
  const [showDeleteModal, setShowDeleteModal] =
    useState(false);
  const [selectedCampaign, setSelectedCampaign] =
    useState(null);
  const [deleting, setDeleting] = useState(false);

  // ===============================
  // FETCH CAMPAIGN
  // ===============================

  useEffect(() => {
    fetchCampaign();
  }, [id]);

  const fetchCampaign = async () => {
    try {
      const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

      const res = await api.get(
        `/donation-campaigns/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (Array.isArray(res.data)) {
        const found =
          res.data.find(
            (item) =>
              String(item.id) === String(id)
          ) || res.data[0];

        setCampaign(found);
      } else {
        setCampaign(res.data);
      }
    } catch (err) {
      console.error(
        "Fetch campaign error:",
        err
      );

      toast.error(
        err.response?.data?.message ||
          "Something went wrong."
      );
    }
  };

  // ===============================
  // OPEN DELETE MODAL
  // ===============================

  const openDeleteModal = (campaignData) => {
    setSelectedCampaign(campaignData);
    setShowDeleteModal(true);
  };

  // ===============================
  // CLOSE DELETE MODAL
  // ===============================

  const closeDeleteModal = () => {
    if (deleting) return;

    setShowDeleteModal(false);
    setSelectedCampaign(null);
  };

  // ===============================
  // DELETE CAMPAIGN
  // ===============================

  const confirmDelete = async () => {
    if (!selectedCampaign?.id) {
      toast.error(
        "No campaign selected."
      );

      return;
    }

    try {
      setDeleting(true);

      const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

      if (!token) {
        toast.error(
          "Authentication token not found. Please login again."
        );

        return;
      }

      console.log(
        "Deleting campaign:",
        selectedCampaign.id
      );

      await api.delete(
        `/donation-campaigns/${selectedCampaign.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(
        "Campaign deleted successfully."
      );

      setShowDeleteModal(false);
      setSelectedCampaign(null);

      // Go back to admin campaign list
      navigate("/admin/campaigns");
    } catch (err) {
      console.error(
        "Delete campaign error:",
        err
      );

      console.error(
        "Server response:",
        err.response?.data
      );

      toast.error(
        err.response?.data?.message ||
          "Unable to delete campaign."
      );
    } finally {
      setDeleting(false);
    }
  };

  // ===============================
  // LOADING
  // ===============================

  if (!campaign) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-64 text-sm md:text-base text-gray-500 font-medium">
          Loading campaign details...
        </div>
      </Layout>
    );
  }

  // ===============================
  // UI
  // ===============================

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* CAMPAIGN CARD */}

        <DonationCard
          campaign={campaign}
        />

        {/* ABOUT CAMPAIGN */}

        <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-lg p-5 md:p-8 lg:p-10 mt-10">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold mb-6 text-[#2D3A2E]">
            About this Campaign
          </h2>

          <p className="leading-8 text-gray-700 text-lg whitespace-pre-line">
            {campaign.description}
          </p>

          {/* DELETE BUTTON */}

          <div className="mt-8 flex justify-end">
            <button
              onClick={() =>
                openDeleteModal(campaign)
              }
              disabled={deleting}
              className="px-4 md:px-6 lg:px-8 py-3 rounded-xl bg-red-600 hover:bg-red-700 disabled:bg-red-300 disabled:cursor-not-allowed text-white font-semibold transition"
            >
              {deleting
                ? "Deleting..."
                : "Delete Campaign"}
            </button>
          </div>
        </div>
      </div>

      {/* DELETE CONFIRMATION MODAL */}

      <DeleteConfirmationModal
        isOpen={showDeleteModal}
        onCancel={closeDeleteModal}
        onConfirm={confirmDelete}
      />
    </Layout>
  );
}

export default CampaignDetails;