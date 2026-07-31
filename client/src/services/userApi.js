import api from "./api";

export const getUsers = async (search = "") => {
  const token =
    localStorage.getItem("token") ||
    sessionStorage.getItem("token");

  const res = await api.get(`/users?search=${search}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};

export const updateUserStatus = async (id, status) => {
  const token =
    localStorage.getItem("token") ||
    sessionStorage.getItem("token");

  const res = await api.put(
    `/users/${id}/status`,
    {
      status,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data;
};