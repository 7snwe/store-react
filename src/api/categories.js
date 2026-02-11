import { api } from "../lib/axios";

export const fetchCategories = async () => {
  const { data } = await api.get("/categories");
  return data;
};
