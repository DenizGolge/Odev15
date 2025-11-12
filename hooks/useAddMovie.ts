import { db } from "@/services/firebaseConfig";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { collection, addDoc } from "firebase/firestore";


export interface NewMovieData {
  name: string;
  type: string;
  rating: number;
  description?: string;
}

export const useAddMovie = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (movie: NewMovieData) => {
      await addDoc(collection(db, "movies"), movie);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["movies"] });
    },
    onError: (error) => {
      console.error("Film eklenirken hata oluştu:", error);
    },
  });
};
