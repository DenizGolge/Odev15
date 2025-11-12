import React from "react";
import { useMovies } from "../hooks/useMovies";
import { MovieCard } from "../components/MovieCard";
import { Link } from "expo-router";

export default function MoviesPage() {
  const { data: movies, isLoading, error } = useMovies();

  if (isLoading) return <p>Yükleniyor...</p>;
  if (error) return <p>Hata oluştu: {String(error)}</p>;

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-2xl font-bold mb-4">🎬 Film Listesi</h1>
      <Link href="/add" className="bg-blue-600 text-white p-2 rounded-md border-black border-solid ">
        + Yeni Film Ekle
      </Link>
      <div className="space-y-3">
        {movies?.map((m: any) => (
          <MovieCard
            key={m.id}
            id={m.id}
            name={m.name}
            type={m.type}
            rating={m.rating}
          />
        ))}
      </div>
    </div>
  );
}
