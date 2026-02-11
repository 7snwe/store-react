import axios from "axios";

const API = axios.create({
  baseURL: "https://api.escuelajs.co/api/v1",
});

export const fetchProducts = async ({ page, limit, categoryId }) => {
  const offset = (page - 1) * limit;

  let url = `/products?offset=${offset}&limit=${limit}`;

  if (categoryId) {
    url += `&categoryId=${categoryId}`;
  }

  const { data } = await API.get(url);
  return data;
};
