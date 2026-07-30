import axios from "axios";

const API =
`${import.meta.env.VITE_API_URL}/users`;

export const getUsers = async (search = "") => {

  const token =
  localStorage.getItem("token") ||
  sessionStorage.getItem("token");

  const res = await axios.get(

    `${API}?search=${search}`,

    {

      headers: {

        Authorization:
        `Bearer ${token}`

      }

    }

  );

  return res.data;

};

export const updateUserStatus = async (

  id,

  status

) => {

  const token =
  localStorage.getItem("token") ||
  sessionStorage.getItem("token");

  await axios.put(

    `${API}/${id}/status`,

    {

      status

    },

    {

      headers:{

        Authorization:
        `Bearer ${token}`

      }

    }

  );

};