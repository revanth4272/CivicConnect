import { useEffect, useState, memo } from "react";
import Layout from "../components/Layout";
import { getUsers, updateUserStatus } from "../services/userApi";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadUsers();
  }, [search]);

  const loadUsers = async () => {
    try {
      const data = await getUsers(search);
      setUsers(data);
    } catch(err){

console.error(err);

toast.error(

err.response?.data?.message ||

"Something went wrong."

);

}
  };

  const toggleStatus = async (user) => {
    const newStatus = user.status === "active" ? "blocked" : "active";
    await updateUserStatus(user.id, newStatus);
    loadUsers();
  };

  return (
    <Layout>
      {/* HEADER */}
      <div className="bg-white border border-[#E6ECE3] rounded-3xl shadow-sm p-8">
        <h1 className="text-2xl
md:text-xl
md:text-2xl
lg:text-3xl
lg:text-4xl font-bold text-[#2D3A2E]">
          User Management
        </h1>
        <p className="text-sm
md:text-base
text-gray-500 mt-2">
          View, search and manage registered users.
        </p>
      </div>

      {/* SEARCH */}
      <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10border border-[#E6ECE3] shadow-sm p-5
md:p-6 mt-8">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
            w-full
            md:w-96
            px-5
            py-3
            rounded-xl
            border
            border-[#D7E1D2]
            focus:outline-none
            focus:ring-2
            focus:ring-[#7A9B76]
          "
        />
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10border border-[#E6ECE3] shadow-sm mt-8 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-[#F6F8F4]">
              <th className="text-left p-5 font-semibold text-[#2D3A2E]">Name</th>
              <th className="text-left p-5 font-semibold text-[#2D3A2E]">Email</th>
              <th className="text-center p-5 font-semibold text-[#2D3A2E]">Role</th>
              <th className="text-center p-5 font-semibold text-[#2D3A2E]">Status</th>
              <th className="text-center p-5 font-semibold text-[#2D3A2E]">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-10 text-sm
md:text-base
text-gray-500">
                  No Users Found
                </td>
              </tr>
            ) : (
              users.map(user => (
                <tr key={user.id} className="border-t border-[#EEF2E6] hover:bg-[#FAFBF9]">
                  <td className="p-5 font-medium text-[#2D3A2E]">{user.name}</td>
                  <td className="p-5 text-gray-600">{user.email}</td>
                  <td className="text-center">
                    {user.role === "admin" ? (
                      <span className="bg-[#EAF5E8] text-[#2D3A2E] px-4 py-2 rounded-full text-sm font-medium">
                        Admin
                      </span>
                    ) : (
                      <span className="bg-[#F4F5F2] text-gray-700 px-4 py-2 rounded-full text-sm">
                        Citizen
                      </span>
                    )}
                  </td>
                  <td className="text-center">
                    {user.status === "active" ? (
                      <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm">
                        🟢 Active
                      </span>
                    ) : (
                      <span className="bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm">
                        🔴 Blocked
                      </span>
                    )}
                  </td>
                  <td className="text-center">
                    <button
                      onClick={() => toggleStatus(user)}
                      className="px-5 py-2 rounded-xl border border-[#7A9B76] text-[#2D3A2E] hover:bg-[#EEF2E6] transition"
                    >
                      {user.status === "active" ? "Block" : "Unblock"}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default AdminUsers;