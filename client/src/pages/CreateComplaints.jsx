import { useState , memo} from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import api from "../services/api";
import Layout from "../components/Layout";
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
function CreateComplaint() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    ward: "",
    category: "",
    priority: "Medium"
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const uploadImage = async () => {
    if (!image) return null;

    const fileName = `${Date.now()}-${image.name}`;

    const { error } = await supabase.storage
      .from("issue-images")
      .upload(fileName, image);

    if (error) throw error;

    const { data } = supabase.storage
      .from("issue-images")
      .getPublicUrl(fileName);

    return data.publicUrl;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const imageUrl = await uploadImage();

      const token =
        localStorage.getItem("token") || sessionStorage.getItem("token");

      await api.post(
        "/complaints",
        {
          ...formData,
          image_url: imageUrl
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      toast.success("Complaint Submitted Successfully 🎉");
      navigate("/complaints");
    }catch(err){

console.error(err);

toast.error(

err.response?.data?.message ||

"Something went wrong."

);

}finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
        <div className="mb-8">
          <h1 className="text-xl
md:text-2xl
lg:text-3xl font-bold text-[#2D3A2E]">
            Raise a New Complaint
          </h1>
          <p className="text-sm
md:text-base
text-gray-500 mt-2">
            Help your community by reporting civic issues.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              placeholder="Provide a short, descriptive title"
              onChange={handleChange}
              className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-[#7A9B76] outline-none transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Description
            </label>
            <textarea
              rows="4"
              name="description"
              value={formData.description}
              placeholder="Describe the problem in detail (e.g., exact location landmarks, severity)"
              onChange={handleChange}
              className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-[#7A9B76] outline-none transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Location / Address
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              placeholder="Street name, neighborhood, or landmark"
              onChange={handleChange}
              className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-[#7A9B76] outline-none transition"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Ward Selection
              </label>
              <select
                name="ward"
                value={formData.ward}
                onChange={handleChange}
                className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-[#7A9B76] outline-none transition bg-white"
                required
              >
                <option value="">Select Ward</option>
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i} value={`Ward ${i + 1}`}>
                    Ward {i + 1}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Priority Level
              </label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-[#7A9B76] outline-none transition bg-white"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-[#7A9B76] outline-none transition bg-white"
              required
            >
              <option value="">Select Category</option>
              <option value="Road Damage">Road Damage</option>
              <option value="Garbage Collection">Garbage Collection</option>
              <option value="Water Leakage">Water Leakage</option>
              <option value="Street Light">Street Light</option>
              <option value="Drainage">Drainage</option>
              <option value="Electricity">Electricity</option>
              <option value="Public Transport">Public Transport</option>
              <option value="Illegal Construction">Illegal Construction</option>
              <option value="Traffic Issue">Traffic Issue</option>
              <option value="Others">Others</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Attach Reference Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              className="w-full border p-3 rounded-xl file:mr-4 file:py-1 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-[#7A9B76] hover:file:bg-green-100 cursor-pointer"
            />

            {image && (
              <div className="mt-4">
                <img className="
w-full
object-cover
rounded-2xl
"
                  src={URL.createObjectURL(image)}
                  alt="Preview"
                  className="rounded-2xl h-52 w-full md:w-auto object-cover border shadow-sm"
                  loading="lazy"
decoding="async"
                />
              </div>
            )}
          </div>

          <button
            disabled={loading}
            className="w-full bg-[#7A9B76] hover:bg-[#5f805c] disabled:bg-gray-400 text-white p-3.5 rounded-xl font-semibold shadow-md transition cursor-pointer mt-4"
          >
            {loading ? "Submitting..." : "Submit Complaint"}
          </button>
        </form>
      </div>
    </Layout>
  );
}

export default CreateComplaint;