import React from "react";
import { useLocalSearchParams } from "expo-router";
import { useMovieById } from "../hooks/useMovieById";

export default function MovieDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: movie, isLoading, error } = useMovieById(id);

  if (isLoading) return <p>Yükleniyor...</p>;
  if (error) return <p>Hata: {(error as Error).message}</p>;
  if (!movie) return <p>Film bulunamadı.</p>;

  return (
    <div className="p-4 space-y-2">
      <h1 className="text-2xl font-bold">{movie.name}</h1>
      <p>Tür: {movie.type}</p>
      <p>Puan: ⭐ {movie.rating}/10</p>
      <p>Açıklama: {movie.description}</p>
       <button
        className="color-white bg-red-500 font-semibold"
      >
        Sil
      </button>
      <button>Düzenle</button>
    </div>
  );
}


