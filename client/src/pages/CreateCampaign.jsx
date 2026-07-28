import { useState , memo} from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Layout from "../components/Layout";
import api from "../services/api";
import supabase from "../config/supabase";
import {motion}from "framer-motion";
<Layout>

<motion.div
initial={{ opacity:0, y:15 }}
animate={{ opacity:1, y:0 }}
transition={{ duration:0.35 }}
>

{/* page */}

</motion.div>

</Layout>
function CreateCampaign() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    target_amount: "",
    upi_id: "",
    beneficiary_name: "",
    contact_number: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleImage = (file) => {
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files.length > 0) {
      handleImage(e.dataTransfer.files[0]);
    }
  };

  const uploadImage = async () => {
    if (!image) return null;
    const fileName = `${Date.now()}-${image.name}`;

    const { error } = await supabase.storage
      .from("donation-images")
      .upload(fileName, image);

    if (error) throw error;

    const { data } = supabase.storage
      .from("donation-images")
      .getPublicUrl(fileName);

    return data.publicUrl;
  };

  const createCampaign = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const imageUrl = await uploadImage();

      const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

      await api.post(
        "/donation-campaigns",
        {
          ...form,
          image_url: imageUrl
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      toast.success("Campaign Created Successfully 🎉");
      navigate("/admin/campaigns");
    }catch(err){

console.error(err);

toast.error(

err.response?.data?.message ||

"Something went wrong."

);

} finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-lg p-10">
        <div className="mb-8">
          <h1 className="text-2xl
md:text-xl
md:text-2xl
lg:text-3xl
lg:text-4xl font-bold text-[#2D3A2E]">
            Create Donation Campaign
          </h1>
          <p className="text-sm
md:text-base
text-gray-500 mt-2">
            Raise funds for verified civic causes.
          </p>
        </div>
        <form onSubmit={createCampaign} className="space-y-6">
          <div>
            <label className="block font-semibold mb-2">Campaign Title</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Campaign Title"
              required
              className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-green-500 outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Description</label>
            <textarea
              rows={5}
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe the campaign..."
              required
              className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-green-500 outline-none"
            />
          </div>

          {/* DRAG AND DROP BOX CONTAINER */}
          <div
            className={`border-2 border-dashed rounded-2xl p-8 transition ${
              dragActive ? "border-green-600 bg-green-50" : "border-gray-300"
            }`}
            onDragEnter={() => setDragActive(true)}
            onDragLeave={() => setDragActive(false)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
          >
            <div className="text-center">
              <h3 className="font-semibold text-lg">Drag & Drop Campaign Image</h3>
              <p className="text-sm
md:text-base
text-gray-500 my-2">or</p>
              <label className="cursor-pointer inline-block bg-green-600 text-white px-6 py-3 rounded-xl">
                Choose Image
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={(e) => handleImage(e.target.files[0])}
                />
              </label>
            </div>

            {preview && (
              <div className="mt-6">
                <img className="
w-full
object-cover
rounded-2xl
"
                  src={preview}
                  alt="Preview"
                  className="rounded-2xl border shadow-md w-full h-72 object-cover"
                  loading="lazy"
decoding="async"
                />
              </div>
            )}
          </div>

          {/* GRID FIELDS CONTAINER */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block font-semibold mb-2">Target Amount (₹)</label>
              <input
                type="number"
                name="target_amount"
                value={form.target_amount}
                onChange={handleChange}
                placeholder="50000"
                required
                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">Beneficiary Name</label>
              <input
                type="text"
                name="beneficiary_name"
                value={form.beneficiary_name}
                onChange={handleChange}
                placeholder="Beneficiary Name"
                required
                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block font-semibold mb-2">UPI ID</label>
              <input
                type="text"
                name="upi_id"
                value={form.upi_id}
                onChange={handleChange}
                placeholder="example@upi"
                required
                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">Contact Number</label>
              <input
                type="text"
                name="contact_number"
                value={form.contact_number}
                onChange={handleChange}
                placeholder="9876543210"
                required
                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>
          </div>

          <button
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-semibold text-lg transition disabled:bg-gray-400"
          >
            {loading ? "Creating Campaign..." : "Create Campaign"}
          </button>
        </form>
      </div>
    </Layout>
  );
}

export default CreateCampaign;