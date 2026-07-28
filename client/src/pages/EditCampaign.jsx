import { useEffect, useState, memo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import Layout from "../components/Layout";
import api from "../services/api";

function EditCampaign() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    target_amount: "",
    raised_amount: "",
    beneficiary_name: "",
    contact_number: "",
    upi_id: "",
    funding_status: ""
  });

  useEffect(() => {
    loadCampaign();
  }, []);

  const loadCampaign = async () => {

    try {

      const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

      const res = await api.get(
        `/donation-campaigns/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setForm(res.data);

    } catch(err){

console.error(err);

toast.error(

err.response?.data?.message ||

"Something went wrong."

);

}

  };

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  const saveCampaign = async () => {

    setLoading(true);

    try {

      const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

      await api.put(
        `/donation-campaigns/${id}`,
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      toast.success("Campaign Updated Successfully");

      navigate("/admin/campaigns");

    }

   catch(err){

console.error(err);

toast.error(

err.response?.data?.message ||

"Something went wrong."

);

}
    finally {

      setLoading(false);

    }

  };

  return (

    <Layout>

      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-lg p-10">

        <h1 className="text-2xl
md:text-xl
md:text-2xl
lg:text-3xl
lg:text-4xl font-bold text-[#2D3A2E] mb-8">

          Edit Campaign

        </h1>

        <div className="space-y-6">

          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Campaign Title"
            className="w-full border rounded-xl p-3"
          />

          <textarea
            rows={5}
            name="description"
            value={form.description}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          />

          <div className="grid md:grid-cols-2 gap-5">

            <input
              type="number"
              name="target_amount"
              value={form.target_amount}
              onChange={handleChange}
              placeholder="Target Amount"
              className="border rounded-xl p-3"
            />

            <input
              type="number"
              name="raised_amount"
              value={form.raised_amount}
              onChange={handleChange}
              placeholder="Raised Amount"
              className="border rounded-xl p-3"
            />

          </div>

          <div className="grid md:grid-cols-2 gap-5">

            <input
              name="beneficiary_name"
              value={form.beneficiary_name}
              onChange={handleChange}
              placeholder="Beneficiary Name"
              className="border rounded-xl p-3"
            />

            <input
              name="contact_number"
              value={form.contact_number}
              onChange={handleChange}
              placeholder="Contact Number"
              className="border rounded-xl p-3"
            />

          </div>

          <input
            name="upi_id"
            value={form.upi_id}
            onChange={handleChange}
            placeholder="UPI ID"
            className="w-full border rounded-xl p-3"
          />

          <select
            name="funding_status"
            value={form.funding_status}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          >

            <option value="active">

              Active

            </option>

            <option value="completed">

              Completed

            </option>

          </select>

          <button
            disabled={loading}
            onClick={saveCampaign}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl text-lg font-semibold"
          >

            {loading
              ? "Saving..."
              : "Save Changes"}

          </button>

        </div>

      </div>

    </Layout>

  );

}

export default EditCampaign;