import { useEffect, useState, memo } from "react";
import { useParams } from "react-router-dom";

import api from "../services/api";
import Layout from "../components/Layout";
import TimelineCard from "../components/TimelineCard";

function ComplaintDetails() {
  const { id } = useParams();

  const [complaint, setComplaint] = useState(null);
  const [updates, setUpdates] = useState([]);

  useEffect(() => {
    fetchComplaint();
    fetchUpdates();
  }, []);

  const getToken = () =>
    localStorage.getItem("token") ||
    sessionStorage.getItem("token");

  const fetchComplaint = async () => {
    try {
      const res = await api.get(`/complaints/${id}`, {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      });
      setComplaint(res.data);
    } catch(err){

console.error(err);

toast.error(

err.response?.data?.message ||

"Something went wrong."

);

}
  };

  const fetchUpdates = async () => {
    try {
      const res = await api.get(`/issues/${id}/updates`, {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      });
      setUpdates(res.data);
    } catch(err){

console.error(err);

toast.error(

err.response?.data?.message ||

"Something went wrong."

);

}
  };

  if (!complaint) {
    return (
      <Layout>
        <div className="text-center py-20 text-2xl font-semibold">
          Loading Complaint...
        </div>
      </Layout>
    );
  }

  const steps = [
    "pending_verification",
    "approved",
    "in_progress",
    "resolved"
  ];

  const currentStep = steps.indexOf(complaint.status);

  return (
    <Layout>
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Complaint Card */}
        <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10shadow-lg p-8">
          <h1 className="text-2xl
md:text-xl
md:text-2xl
lg:text-3xl
lg:text-4xl font-bold text-[#2D3A2E]">{complaint.title}</h1>
          <p className="text-gray-600 mt-4 leading-7">{complaint.description}</p>
          {complaint.image_url && (
            <img className="
w-full
object-cover
rounded-2xl
"
              src={complaint.image_url}
              alt={complaint.title}
              className="w-full h-96 rounded-3xl object-cover mt-8"
              loading="lazy"
decoding="async"
            />
          )}
        </div>

        {/* Progress */}
        <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-8">Complaint Progress</h2>
          <div className="flex justify-between">
            {steps.map((step, index) => (
              <div key={step} className="flex flex-col items-center flex-1">
                <div
                  className={`
                    w-14
                    h-14
                    rounded-full
                    flex
                    items-center
                    justify-center
                    text-white
                    font-bold
                    text-lg
md:text-xl
                    ${index <= currentStep ? "bg-green-600" : "bg-gray-300"}
                  `}
                >
                  ✓
                </div>
                <p className="mt-4 text-center capitalize">
                  {step.replaceAll("_", " ")}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Complaint Information */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6">Complaint Information</h2>
            <div className="space-y-4">
              <p><strong>Category :</strong> {complaint.category}</p>
              <p><strong>Location :</strong> {complaint.location}</p>
              <p><strong>Ward :</strong> {complaint.ward}</p>
              <p>
                <strong>Status :</strong>{" "}
                <span className="capitalize">{complaint.status.replaceAll("_", " ")}</span>
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6">Engagement</h2>
            <div className="space-y-4">
              <p><strong>Votes :</strong> {complaint.vote_count || 0}</p>
              <p><strong>Created :</strong> {new Date(complaint.created_at).toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10shadow-lg p-8">
          <h2 className="text-xl
md:text-2xl
lg:text-3xl font-bold mb-8">Officer Timeline Updates</h2>
          {updates.length === 0 ? (
            <div className="text-center text-sm
md:text-base
text-gray-500 py-10">
              No updates have been posted yet.
            </div>
          ) : (
            <div className="space-y-8">
              {updates.map((update) => (
                <TimelineCard key={update.id} update={update} />
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default ComplaintDetails;