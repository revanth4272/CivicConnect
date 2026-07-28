import { useParams, useNavigate } from "react-router-dom";
import { useState,memo} from "react";
import api from "../services/api";
import toast from "react-hot-toast";

function ResetPassword() {
  const { token } = useParams();

  const navigate = useNavigate();

  const [form, setForm] = useState({
    password: "",
    confirm: "",
  });

  const [loading, setLoading] = useState(false);

  const resetPassword = async () => {
    if (form.password !== form.confirm) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/auth/reset-password", {
        token,
        newPassword: form.password,
      });

      toast.success(res.data.message);

      navigate("/login");

    } catch (err) {
      toast.error(
        err.response?.data?.message || "Reset failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#F7F8F3]">

      <div className="bg-white p-10 rounded-3xl shadow-lg w-[450px]">

        <h1 className="text-xl
md:text-2xl
lg:text-3xl font-bold text-center mb-8">
          Reset Password
        </h1>

        <input
          type="password"
          placeholder="New Password"
          className="w-full border rounded-xl p-3 mb-5"
          value={form.password}
          onChange={(e) =>
            setForm({
              ...form,
              password: e.target.value,
            })
          }
        />

        <input
          type="password"
          placeholder="Confirm Password"
          className="w-full border rounded-xl p-3"
          value={form.confirm}
          onChange={(e) =>
            setForm({
              ...form,
              confirm: e.target.value,
            })
          }
        />

        <button
          onClick={resetPassword}
          disabled={loading}
          className="mt-8 w-full bg-[#7A9B76] text-white rounded-xl py-3 disabled:opacity-50"
        >
          {loading ? "Updating..." : "Update Password"}
        </button>

      </div>

    </div>
  );
}

export default ResetPassword;