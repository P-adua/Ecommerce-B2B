import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "../store/useAuthStore";
import { fetchMe } from "../services/auth";

export function useSessionSync() {
  const token = useAuthStore((state) => state.token);
  const updateUser = useAuthStore((state) => state.updateUser);

  const { data } = useQuery({
    queryKey: ["me", token],
    queryFn: fetchMe,
    enabled: !!token,
    retry: false,
  });

  useEffect(() => {
    if (data) updateUser(data);
  }, [data, updateUser]);
}