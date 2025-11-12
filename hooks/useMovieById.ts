import { useQuery } from "@tanstack/react-query";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../services/firebaseConfig"; // senin dizinine göre ayarla

export interface Movie {
  id: string;
  name: string;
  type: string;
  rating: number;
  description?: string;
}

export const useMovieById = (id?: string) => {
  return useQuery<Movie>({
    queryKey: ["movie", id],
    queryFn: async () => {
      if (!id) throw new Error("Geçersiz film ID'si");
      const ref = doc(db, "movies", id);
      const snapshot = await getDoc(ref);
      if (!snapshot.exists()) throw new Error("Film bulunamadı");

      // Tip: Firestore verisi Movie tipine uygun hale getiriliyor
      return { id: snapshot.id, ...(snapshot.data() as Omit<Movie, "id">) };
    },
    enabled: !!id,
  });
};
