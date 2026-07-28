import { useState , memo} from "react";
import { Link } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash
} from "react-icons/fa";
import toast from "react-hot-toast";
import api from "../services/api";

function Login() {

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [rememberMe, setRememberMe] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleLogin = async (e) => {

    e.preventDefault();

    if (!formData.email || !formData.password) {

      return toast.error("Please fill all fields");

    }

    try {

      setLoading(true);

      const res = await api.post(
        "/auth/login",
        formData
      );
    console.log(res.data);
      // Clear previous session
      localStorage.clear();
      sessionStorage.clear();

      if (rememberMe) {

        localStorage.setItem(
          "token",
          res.data.token
        );

        localStorage.setItem(
          "user",
          JSON.stringify(res.data.user)
        );

      }

      else {

        sessionStorage.setItem(
          "token",
          res.data.token
        );

        sessionStorage.setItem(
          "user",
          JSON.stringify(res.data.user)
        );

      }

      toast.success("Login Successful 🎉");

      // Temporary Fix
      // Proper AuthContext will replace this later
      window.location.href = "/dashboard";

    }

    catch (err) {

      toast.error(

        err.response?.data?.message ||

        "Login Failed"

      );

    }

    finally {

      setLoading(false);

    }

  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-100 flex justify-center items-center p-5
md:p-6">

      <div className="bg-white shadow-2xl rounded-3xl overflow-hidden w-full max-w-md">

        <div className="bg-gradient-to-r from-green-600 to-emerald-500 p-4
md:p-5
md:p-6
lg:p-8 text-center">

          <h1 className="text-2xl
md:text-xl
md:text-2xl
lg:text-3xl
lg:text-4xl font-bold text-white">
            CivicConnect
          </h1>

          <p className="text-green-100 mt-2">
            Welcome Back
          </p>

        </div>

        <form
          onSubmit={handleLogin}
          className="p-4
md:p-5
md:p-6
lg:p-8 space-y-5"
        >

          <div className="relative">

            <FaEnvelope className="absolute left-4 top-4 text-gray-400" />

            <input

              type="email"

              name="email"

              placeholder="Email"

              value={formData.email}

              onChange={handleChange}

              className="w-full border rounded-xl pl-12 p-3 focus:ring-2 focus:ring-green-500 outline-none"

            />

          </div>

          <div className="relative">

            <FaLock className="absolute left-4 top-4 text-gray-400" />

            <input

              type={
                showPassword
                  ? "text"
                  : "password"
              }

              name="password"

              placeholder="Password"

              value={formData.password}

              onChange={handleChange}

              className="w-full border rounded-xl pl-12 pr-12 p-3 focus:ring-2 focus:ring-green-500 outline-none"

            />

            <button

              type="button"

              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }

              className="absolute right-4 top-4"

            >

              {

                showPassword

                  ? <FaEyeSlash />

                  : <FaEye />

              }

            </button>

          </div>

          <div className="flex justify-between items-center text-sm">

            <label className="flex gap-2 items-center">

              <input

                type="checkbox"

                checked={rememberMe}

                onChange={(e) =>
                  setRememberMe(
                    e.target.checked
                  )
                }

              />

              Remember Me

            </label>

          </div>

          <button

            disabled={loading}

            className="w-full bg-green-600 hover:bg-green-700 text-white rounded-xl py-3 font-semibold"

          >

            {

              loading

                ? "Signing In..."

                : "Login"

            }

          </button>

          <div className="mt-4 text-center">

            <Link
              to="/forgot-password"
              className="text-green-700 hover:underline"
            >

              Forgot Password?

            </Link>

          </div>

          <p className="text-center text-gray-600">

            New User?

            <Link

              to="/register"

              className="text-green-600 ml-2 font-semibold"

            >

              Register

            </Link>

          </p>

        </form>

      </div>

    </div>

  );

}

export default Login;