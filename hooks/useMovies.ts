import { db } from "@/services/firebaseConfig";
import { useQuery } from "@tanstack/react-query";
import { collection, getDocs } from "firebase/firestore";


export const useMovies = () => {
  return useQuery({
    queryKey: ["movies"],
    queryFn: async () => {
      const snapshot = await getDocs(collection(db, "movies"));
      return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    },
  });
};
