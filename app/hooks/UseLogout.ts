import { useMutation } from "@tanstack/react-query";
import { deleteData } from "../services/Axios";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setApiData } from "../store/apiReducer";

export const UseLogout = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const mutation = useMutation({
    mutationFn: async () => {
      const userId = localStorage.getItem("activeUserId");

      if (!userId) {
        throw new Error("Sesi tidak ditemukan");
      }
      return await deleteData(`/${userId}`);
    },
    onSuccess: () => {
      dispatch(setApiData([]));
      localStorage.removeItem("activeUserId");
      alert("Berhasil keluar dan menghapus data.");
      router.push("/login");
    },
    onError: (error: any) => {
      alert(error.message || "Gagal keluar akun");
    },
  });

  return {
    handleLogout: () => mutation.mutate(),
    isLoading: mutation.isPending,
  };
};
