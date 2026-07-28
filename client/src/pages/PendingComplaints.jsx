import { useEffect, useState, memo } from "react";
import api from "../services/api";
import Layout from "../components/Layout";
import AdminComplaintCard from "../components/AdminComplaintCard";

function PendingComplaints() {

  const [complaints, setComplaints] =
    useState([]);
    const [statusFilter,
setStatusFilter] =
useState("");

  const fetchComplaints =
    async () => {

      try {

        const token =
  localStorage.getItem("token") ||
  sessionStorage.getItem("token");

        const res =
          await api.get(
            "/complaints/all",
            {
              headers: {
                Authorization:
                  `Bearer ${token}`
              }
            }
          );

        setComplaints(
          res.data
        );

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

  const approveComplaint =
    async (id) => {

      try {

        const token =
  localStorage.getItem("token") ||
  sessionStorage.getItem("token");

        await api.put(
          `/complaints/${id}/approve`,
          {},
          {
            headers: {
              Authorization:
                `Bearer ${token}`
            }
          }
        );

        fetchComplaints();

      } catch(err){

console.error(err);

toast.error(

err.response?.data?.message ||

"Something went wrong."

);

}

    };

  const rejectComplaint =
    async (id) => {

      try {

      const token =
  localStorage.getItem("token") ||
  sessionStorage.getItem("token");

        await api.put(
          `/complaints/${id}/reject`,
          {},
          {
            headers: {
              Authorization:
                `Bearer ${token}`
            }
          }
        );

        fetchComplaints();

      } catch(err){

console.error(err);

toast.error(

err.response?.data?.message ||

"Something went wrong."

);

}

    };
    const updateStatus =
  async (
    id,
    status
  ) => {

    try {

      const token =
        localStorage.getItem(
          "token"
        );

      await api.put(
        `/complaints/${id}/status`,
        {
          status
        },
        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      );

      fetchComplaints();

    } catch(err){

console.error(err);

toast.error(

err.response?.data?.message ||

"Something went wrong."

);

}

  };

  return (

    <Layout>

      <h1 className="text-xl
md:text-2xl
lg:text-3xl font-bold mb-8">
        Pending Complaints
      </h1>
     <div className="mb-6">

  <select
    value={statusFilter}
    onChange={(e)=>
      setStatusFilter(
        e.target.value
      )
    }
    className="
      border
      p-3
      rounded-xl
    "
  >

    <option value="">
      All Status
    </option>

    <option value="pending_verification">
      Pending Verification
    </option>

    <option value="approved">
      Approved
    </option>

    <option value="in_progress">
      In Progress
    </option>

    <option value="resolved">
      Resolved
    </option>

    <option value="rejected">
      Rejected
    </option>

  </select>

</div>
      <div className="grid md:grid-cols-2 gap-6">

        {complaints.filter(
    (complaint) =>
      !statusFilter ||
      complaint.status ===
      statusFilter
  ).map(
          (complaint) => (

        <AdminComplaintCard
  key={complaint.id}
  complaint={complaint}
  onApprove={approveComplaint}
  onReject={rejectComplaint}
  onInProgress={(id) =>
    updateStatus(
      id,
      "in_progress"
    )
  }
  onResolve={(id) =>
    updateStatus(
      id,
      "resolved"
    )
  }
/>

          )
        )}

      </div>

    </Layout>

  );

}

export default PendingComplaints;



