import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../api/products";

export const useProducts = ({ page, limit, categoryId }) => {
  return useQuery({
    queryKey: ["products", page, categoryId],
    queryFn: () => fetchProducts({ page, limit, categoryId }),
    keepPreviousData: true,
  });
};
