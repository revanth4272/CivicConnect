import { useEffect, useState, memo } from "react";
import api from "../services/api";
import Layout from "../components/Layout";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

function Profile() {
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  // Change Password States
  const [passwordForm, setPasswordForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showPasswordSection, setShowPasswordSection] = useState(false);
  const [loadingPassword, setLoadingPassword] = useState(false);
  const [deactivatePassword, setDeactivatePassword] = useState("");
  const [showDeactivate, setShowDeactivate] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token =
        localStorage.getItem("token") || sessionStorage.getItem("token");
      const res = await api.get("/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProfile(res.data);
      setForm(res.data);
    } catch (err) {
      console.error(err);
      toast.error(
        err.response?.data?.message || "Something went wrong."
      );
    }
  };

  const saveProfile = async () => {
    try {
      const token =
        localStorage.getItem("token") || sessionStorage.getItem("token");
      await api.put("/profile", form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Profile Updated");
      setEditing(false);
      fetchProfile();
    } catch (err) {
      toast.error("Update Failed");
    }
  };

  const uploadAvatar = async (e) => {
    try {
      const file = e.target.files[0];
      if (!file) return;

      const formData = new FormData();
      formData.append("avatar", file);

      const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

      setUploadingAvatar(true);

      const res = await api.post(
        "/profile/avatar",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setForm({
        ...form,
        avatar_url: res.data.avatar_url,
      });

      setProfile({
        ...profile,
        avatar_url: res.data.avatar_url,
      });

      toast.success("Profile picture updated");
    } catch (err) {
      console.log(err);
      toast.error("Avatar upload failed");
    } finally {
      setUploadingAvatar(false);
    }
  };

  const updatePassword = async () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    try {
      setLoadingPassword(true);
      const token =
        localStorage.getItem("token") || sessionStorage.getItem("token");

      const res = await api.put(
        "/change-password",
        {
          oldPassword: passwordForm.oldPassword,
          newPassword: passwordForm.newPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(res.data.message || "Password updated successfully");
      setPasswordForm({
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      setShowPasswordSection(false);
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Password update failed"
      );
    } finally {
      setLoadingPassword(false);
    }
  };

  if (!profile) {
    return (
      <Layout>
        <div className="text-center py-20">Loading...</div>
      </Layout>
    );
  }

  const completedFields = [
    profile.phone,
    profile.address,
    profile.ward,
    profile.avatar_url,
  ].filter(Boolean).length;

  const percentage = Math.round((completedFields / 4) * 100);
  const isAdmin = profile.role === "admin";
  const isCitizen = profile.role === "citizen";

  const passwordChecks = {
    minLength: passwordForm.newPassword.length >= 8,
    upperCase: /[A-Z]/.test(passwordForm.newPassword),
    lowerCase: /[a-z]/.test(passwordForm.newPassword),
    number: /\d/.test(passwordForm.newPassword),
    special: /[@$!%*?&.#]/.test(passwordForm.newPassword),
  };

  const deactivateAccount = async () => {
    try {
      const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

      const res = await api.put(
        "/users/deactivate",
        {
          password: deactivatePassword,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(res.data.message);
      localStorage.clear();
      sessionStorage.clear();
      window.location.href = "/login";
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed"
      );
    }
  };

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Profile Header & Banner */}
          <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm overflow-hidden">
            <div className="h-40 bg-gradient-to-r from-[#DDE8D8] via-[#EEF5EA] to-[#F7FAF5]" />
            <div className="px-10 pb-10">
              <div className="flex flex-col lg:flex-row justify-between lg:items-end -mt-16">
                <div className="flex flex-col lg:flex-row items-center lg:items-end gap-6">
                  <div className="relative group">
                    <img
                      src={
                        profile.avatar_url ||
                        `https://ui-avatars.com/api/?background=7A9B76&color=fff&size=256&name=${encodeURIComponent(
                          profile.full_name || "User"
                        )}`
                      }
                      className="w-36 h-36 rounded-full border-4 border-white object-cover shadow-lg"
                      alt="Profile"
                      loading="lazy"
                      decoding="async"
                    />
                    <label className="absolute inset-0 rounded-full bg-black/45 opacity-0 group-hover:opacity-100 transition cursor-pointer flex flex-col justify-center items-center text-white font-medium">
                      {uploadingAvatar ? (
                        <span>Uploading...</span>
                      ) : (
                        <>
                          <span className="text-xl md:text-2xl lg:text-3xl">
                            📷
                          </span>
                          <span className="text-sm mt-2">Change Photo</span>
                        </>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={uploadAvatar}
                      />
                    </label>
                  </div>

                  <div className="text-center lg:text-left">
                    <h1 className="text-2xl md:text-2xl lg:text-3xl font-bold text-[#2D3A2E]">
                      {profile.full_name}
                    </h1>
                    <div className="flex flex-wrap justify-center lg:justify-start gap-3 mt-3">
                      <span className="bg-[#EEF2E6] text-[#2D3A2E] px-4 py-2 rounded-full text-sm font-medium">
                        {profile.role
                          ? profile.role
                              .replace("_", " ")
                              .charAt(0)
                              .toUpperCase() +
                            profile.role.replace("_", " ").slice(1)
                          : ""}
                      </span>
                      <span className="bg-[#F4F5F2] text-gray-600 px-4 py-2 rounded-full text-sm">
                        Joined{" "}
                        {new Date(profile.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() =>
                    editing ? saveProfile() : setEditing(true)
                  }
                  className="mt-8 lg:mt-0 px-4 md:px-6 lg:px-8 py-3 rounded-xl border border-[#7A9B76] text-[#2D3A2E] hover:bg-[#EEF2E6] transition font-medium"
                >
                  {editing ? "✔ Save Changes" : "✏ Edit Profile"}
                </button>
              </div>
            </div>
          </div>

          {/* Profile Completion */}
          <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-[#2D3A2E]">
                  Profile Completion
                </h2>
                <p className="text-sm md:text-base text-gray-500 mt-2">
                  Complete your profile to enjoy all CivicConnect features.
                </p>
              </div>
              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[#7A9B76]">
                {percentage}%
              </h2>
            </div>
            <div className="w-full h-4 bg-[#EEF2E6] rounded-full mt-8 overflow-hidden">
              <div
                className="h-full bg-[#7A9B76] rounded-full transition-all duration-500"
                style={{ width: `${percentage}%` }}
              />
            </div>
            <div className="grid md:grid-cols-4 gap-4 mt-8">
              {[
                { title: "Phone", value: profile.phone },
                { title: "Address", value: profile.address },
                { title: "Ward", value: profile.ward },
                { title: "Avatar", value: profile.avatar_url },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-[#F8FAF7] rounded-2xl p-5 border border-[#E6ECE3]"
                >
                  <p className="text-sm md:text-base text-gray-500">
                    {item.title}
                  </p>
                  <p className="mt-2 font-semibold">
                    {item.value ? "Completed" : "Missing"}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Statistics Grid */}
          <div className="grid md:grid-cols-4 gap-6 mt-8">
            <div className="bg-white border border-[#E6ECE3] rounded-3xl p-5 md:p-6 shadow-sm">
              <p className="text-sm md:text-base text-gray-500">
                Complaints Raised
              </p>
              <h2 className="text-2xl md:text-2xl lg:text-3xl font-bold text-[#2D3A2E] mt-3">
                {profile.complaints_count}
              </h2>
            </div>
            <div className="bg-white border border-[#E6ECE3] rounded-3xl p-5 md:p-6 shadow-sm">
              <p className="text-sm md:text-base text-gray-500">Votes Given</p>
              <h2 className="text-2xl md:text-2xl lg:text-3xl font-bold text-[#2D3A2E] mt-3">
                {profile.votes_count}
              </h2>
            </div>
            <div className="bg-white border border-[#E6ECE3] rounded-3xl p-5 md:p-6 shadow-sm">
              <p className="text-sm md:text-base text-gray-500">
                Total Donations
              </p>
              <h2 className="text-2xl md:text-2xl lg:text-3xl font-bold text-[#2D3A2E] mt-3">
                ₹{profile.donations_total}
              </h2>
            </div>
            <div className="bg-white border border-[#E6ECE3] rounded-3xl p-5 md:p-6 shadow-sm">
              <p className="text-sm md:text-base text-gray-500">
                Account Status
              </p>
              <h2 className="text-2xl md:text-2xl lg:text-3xl font-bold text-green-600 mt-4">
                Active
              </h2>
            </div>
          </div>

          {/* Personal Information Section */}
          <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[#2D3A2E]">
                  Personal Information
                </h2>
                <p className="text-sm md:text-base text-gray-500 mt-2">
                  Keep your account information up to date.
                </p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-600">
                  Full Name
                </label>
                <input
                  value={form.full_name || ""}
                  disabled={!editing}
                  onChange={(e) =>
                    setForm({ ...form, full_name: e.target.value })
                  }
                  className="w-full border border-[#DDE5D5] rounded-xl p-3"
                />
              </div>
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-600">
                  Email Address
                </label>
                <input
                  value={form.email || ""}
                  disabled
                  className="w-full bg-[#F5F6F4] border border-[#E6ECE3] rounded-xl p-3"
                />
              </div>
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-600">
                  Phone Number
                </label>
                <input
                  value={form.phone || ""}
                  disabled={!editing}
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value })
                  }
                  className="w-full border border-[#DDE5D5] rounded-xl p-3"
                />
              </div>
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-600">
                  Ward
                </label>
                <input
                  value={form.ward || ""}
                  disabled={!editing}
                  onChange={(e) =>
                    setForm({ ...form, ward: e.target.value })
                  }
                  className="w-full border border-[#DDE5D5] rounded-xl p-3"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block mb-2 text-sm font-medium text-gray-600">
                  Address
                </label>
                <textarea
                  rows="4"
                  value={form.address || ""}
                  disabled={!editing}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                  className="w-full border border-[#DDE5D5] rounded-xl p-3 resize-none"
                />
              </div>
            </div>
          </div>

          {/* Security Settings */}
          <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10">
            <h2 className="text-2xl font-bold text-[#2D3A2E]">Security</h2>
            <p className="text-sm md:text-base text-gray-500 mt-2">
              Manage your account security and password.
            </p>

            <div className="mt-8 flex flex-col gap-5">
              {/* Password Status */}
              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                <div>
                  <h3 className="font-semibold text-[#2D3A2E]">Password</h3>
                  <p className="text-sm md:text-base text-gray-500 mt-1">
                    Change your password to keep your CivicConnect account secure.
                  </p>
                </div>

                <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium w-fit">
                  Protected
                </span>
              </div>

              {/* Change Password Button */}
              <div className="mt-4">
                <button
                  onClick={() =>
                    setShowPasswordSection(!showPasswordSection)
                  }
                  className="px-6 py-3 rounded-xl border border-[#7A9B76] hover:bg-[#EEF2E6] transition font-medium text-[#2D3A2E]"
                >
                  {showPasswordSection ? "Cancel" : "Change Password"}
                </button>
              </div>

              {/* Change Password Form */}
              {showPasswordSection && (
                <div className="mt-6 space-y-5 border-t border-[#E6ECE3] pt-8">
                  {/* Current Password */}
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-600">
                      Current Password
                    </label>

                    <input
                      type="password"
                      placeholder="Enter current password"
                      value={passwordForm.oldPassword}
                      onChange={(e) =>
                        setPasswordForm({
                          ...passwordForm,
                          oldPassword: e.target.value,
                        })
                      }
                      className="w-full border border-[#DDE5D5] rounded-xl p-3 outline-none focus:ring-2 focus:ring-[#7A9B76]"
                    />
                  </div>

                  {/* New Password */}
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-600">
                      New Password
                    </label>

                    <input
                      type="password"
                      placeholder="Enter new password"
                      value={passwordForm.newPassword}
                      onChange={(e) =>
                        setPasswordForm({
                          ...passwordForm,
                          newPassword: e.target.value,
                        })
                      }
                      className="w-full border border-[#DDE5D5] rounded-xl p-3 outline-none focus:ring-2 focus:ring-[#7A9B76]"
                    />
                  </div>

                  {/* Password Requirements */}
                  <div className="bg-[#F8FAF7] p-5 rounded-2xl border border-[#E6ECE3]">
                    <p className="font-medium mb-3 text-[#2D3A2E]">
                      Password Requirements
                    </p>

                    <div className="space-y-2 text-sm text-gray-600">
                      <p>
                        {passwordChecks.minLength ? "✅" : "❌"} Minimum 8 Characters
                      </p>
                      <p>
                        {passwordChecks.upperCase ? "✅" : "❌"} One Uppercase Letter
                      </p>
                      <p>
                        {passwordChecks.lowerCase ? "✅" : "❌"} One Lowercase Letter
                      </p>
                      <p>
                        {passwordChecks.number ? "✅" : "❌"} One Number
                      </p>
                      <p>
                        {passwordChecks.special ? "✅" : "❌"} One Special Character
                      </p>
                    </div>
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-600">
                      Confirm New Password
                    </label>

                    <input
                      type="password"
                      placeholder="Confirm new password"
                      value={passwordForm.confirmPassword}
                      onChange={(e) =>
                        setPasswordForm({
                          ...passwordForm,
                          confirmPassword: e.target.value,
                        })
                      }
                      className="w-full border border-[#DDE5D5] rounded-xl p-3 outline-none focus:ring-2 focus:ring-[#7A9B76]"
                    />
                  </div>

                  {/* Update Button */}
                  <button
                    onClick={updatePassword}
                    disabled={loadingPassword}
                    className="px-6 py-3 bg-[#7A9B76] text-white rounded-xl hover:opacity-90 transition disabled:opacity-50"
                  >
                    {loadingPassword ? "Updating..." : "Update Password"}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Account Information */}
          <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10">
            <h2 className="text-2xl font-bold text-[#2D3A2E]">
              Account Information
            </h2>
            <div className="grid md:grid-cols-2 gap-8 mt-8">
              <div>
                <p className="text-sm md:text-base text-gray-500">User ID</p>
                <p className="font-semibold mt-2">{profile.id}</p>
              </div>
              <div>
                <p className="text-sm md:text-base text-gray-500">Role</p>
                <p className="font-semibold mt-2 capitalize">{profile.role}</p>
              </div>
              <div>
                <p className="text-sm md:text-base text-gray-500">Joined On</p>
                <p className="font-semibold mt-2">
                  {new Date(profile.created_at).toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-sm md:text-base text-gray-500">
                  Verification Status
                </p>
                <p className="font-semibold mt-2">
                  XXXX XXXX {profile.aadhaar_last4 || "Omitted"}
                </p>
              </div>
            </div>
          </div>

          {/* Danger Zone Conditional Gate */}
          {isCitizen && (
            <div className="bg-red-50 border border-red-200 rounded-3xl p-8 mt-8">
              <h2 className="text-2xl font-bold text-red-700">Danger Zone</h2>
              <p className="text-red-600 mt-2">Need to leave CivicConnect?</p>
              <button
                onClick={() => setShowDeactivate(!showDeactivate)}
                className="mt-8 px-6 py-3 rounded-xl bg-red-600 text-white hover:bg-red-700 transition"
              >
                Deactivate Account
              </button>
              {showDeactivate && (
                <div className="mt-6">
                  <input
                    type="password"
                    placeholder="Enter your password"
                    value={deactivatePassword}
                    onChange={(e) => setDeactivatePassword(e.target.value)}
                    className="w-full border rounded-xl p-3"
                  />
                  <button
                    onClick={deactivateAccount}
                    className="mt-4 bg-red-600 text-white px-6 py-3 rounded-xl hover:bg-red-700 transition"
                  >
                    Confirm Deactivate
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </Layout>
  );
}

export default memo(Profile);