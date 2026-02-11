import { useQuery } from "@tanstack/react-query";
import { fetchCategories } from "../api/categories";

export const useCategories = (limit) => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
    select: (data) => (limit ? data.slice(0, limit) : data),
    staleTime: 1000 * 60 * 10,
  });
};
