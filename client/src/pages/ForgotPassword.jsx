import { useState,memo } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import toast from "react-hot-toast";
import { FaEnvelope } from "react-icons/fa";

function ForgotPassword() {

  const [email, setEmail] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      const res = await api.post(
        "/auth/forgot-password",
        { email }
      );

      toast.success(res.data.message);

      setEmail("");

    }

    catch (err) {

      toast.error(

        err.response?.data?.message ||

        "Something went wrong"

      );

    }

    setLoading(false);

  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-blue-50">

      <div className="bg-white w-full max-w-md rounded-3xl shadow-xl p-8">

        <div className="flex justify-center mb-6">

          <div className="bg-green-100 p-5 rounded-full">

            <FaEnvelope className="text-xl
md:text-2xl
lg:text-3xl text-green-700"/>

          </div>

        </div>

        <h1 className="text-xl
md:text-2xl
lg:text-3xl font-bold text-center">

          Forgot Password

        </h1>

        <p className="text-center text-sm
md:text-base
text-gray-500 mt-2">

          Enter your registered email

        </p>

        <form

          onSubmit={handleSubmit}

          className="mt-8 space-y-5"

        >

          <input

            type="email"

            required

            value={email}

            onChange={(e)=>setEmail(e.target.value)}

            placeholder="Email"

            className="w-full border rounded-xl p-4 outline-none focus:ring-2 focus:ring-green-500"

          />

          <button

            disabled={loading}

            className="w-full bg-green-600 hover:bg-green-700 text-white rounded-xl p-4 font-semibold transition"

          >

            {

              loading ?

              "Sending..." :

              "Send Reset Link"

            }

          </button>

        </form>

        <div className="text-center mt-6">

          <Link

            to="/login"

            className="text-green-700 font-semibold"

          >

            ← Back to Login

          </Link>

        </div>

      </div>

    </div>

  );

}

export default ForgotPassword;