import React from "react";
import { router } from "expo-router";
import { useMovies,  } from "../hooks/useMovies";
import { useDeleteMovie } from "@/hooks/useDeleteMovie";
import { useSearchParams } from "expo-router/build/hooks";

const MovieDetails: React.FC = () => {
  const { id } = useSearchParams();
  const { data: movies } = useMovies();
  const { mutate: deleteMovie } = useDeleteMovie();

  const movie = movies?.find((m) => m.id === id);

  if (!movie) return <p>Film bulunamadı</p>;

  const handleDelete = () => {
    if (confirm("Bu filmi silmek istediğine emin misin?")) {
      deleteMovie(movie.id!, { onSuccess: () => router.back() });
    }
  };

  return (
    <div style={{ width: 375, margin: "20px auto", background: "#fff", padding: 20 }}>
      <button onClick={() => router.back()}>&lt; Geri</button>
      <h2>{movie.name}</h2>
      <p>Tür: {movie.type}</p>
      <p>Puan: {movie.rating}</p>
      <p>Açıklama: {movie.description}</p>
      <button onClick={handleDelete} className="bg-red-500 color-white">
        Sil
      </button>
      <button>Düzenle</button>
    </div>
  );
};

export default MovieDetails;
