import api from "./api";

export const getNotifications = async () => {

  const token =
  localStorage.getItem("token") ||
  sessionStorage.getItem("token");

  const res = await api.get(
    "/notifications",
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return res.data;

};

export const markNotificationRead =
async (id) => {

  const token =
  localStorage.getItem("token") ||
  sessionStorage.getItem("token");

  await api.put(
    `/notifications/${id}/read`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

};