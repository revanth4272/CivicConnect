import { useEffect, useState, memo } from "react";
import Layout from "../components/Layout";
import api from "../services/api";
import AdminComplaintCard from "../components/AdminComplaintCard";

function AdminComplaintManagement() {
  const [complaints, setComplaints] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");

  const fetchComplaints = async () => {
    try {
      const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");
      const res = await api.get(
        "/complaints/all",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setComplaints(res.data);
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

  const approveComplaint = async (id) => {
    const token =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token");
    await api.put(
      `/complaints/${id}/approve`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    fetchComplaints();
  };

  const rejectComplaint = async (id) => {
    const token =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token");
    await api.put(
      `/complaints/${id}/reject`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
    fetchComplaints();
  };

  const updateStatus = async (id, status) => {
    const token =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token");
    await api.put(
      `/complaints/${id}/status`,
      {
        status
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    fetchComplaints();
  };

  const filteredComplaints =
    statusFilter === "all"
      ? complaints
      : complaints.filter(
          (c) => c.status === statusFilter
        );

  return (
    <Layout>
      <h1 className="text-xl
md:text-2xl
lg:text-3xl font-bold mb-8">
        Complaint Management
      </h1>

      <div className="mb-8">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border p-3 rounded-xl"
        >
          <option value="all">All Complaints</option>
          <option value="pending_verification">Pending</option>
          <option value="approved">Approved</option>
          <option value="in_progress">In Progress</option>
          <option value="resolved">Resolved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {filteredComplaints.map((complaint) => (
          <AdminComplaintCard
            key={complaint.id}
            complaint={complaint}
            onApprove={approveComplaint}
            onReject={rejectComplaint}
            onInProgress={(id) =>
              updateStatus(id, "in_progress")
            }
            onResolve={(id) =>
              updateStatus(id, "resolved")
            }
          />
        ))}
      </div>
    </Layout>
  );
}

export default AdminComplaintManagement;