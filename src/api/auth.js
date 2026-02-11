import axios from "axios";

const API = axios.create({
  baseURL: "https://api.escuelajs.co/api/v1",
});

export const loginUser = async (formData) => {
  const { data } = await API.post("/auth/login", formData);
  return data;
};

export const getProfile = async (token) => {
  const { data } = await API.get("/auth/profile", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return data;
};
