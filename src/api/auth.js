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

export const registerUser = async (formData) => {
  const { data } = await API.post("/users/", {
    name: formData.name,
    email: formData.email,
    password: formData.password,
    avatar: "https://i.pravatar.cc/300",
  });

  return data;
};
