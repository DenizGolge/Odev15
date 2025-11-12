import React from "react";
import { useRouter } from "expo-router";


interface MovieCardProps {
  id: string;
  name: string;
  type: string;
  rating: number;
}

export const MovieCard: React.FC<MovieCardProps> = ({ id, name, type, rating }) => {
  const router = useRouter();
 
  return (
    <div className="p-4 border rounded-lg  bg-slate-600 shadow-md flex justify-between items-center">
      <div onClick={() => router.push(`/${id}`)} className="cursor-pointer">
        <h3 className="text-lg font-bold">{name}</h3>
        <p>{type}</p>
        <p className="text-gray-500 text-sm">⭐ {rating}/10</p>
      </div>
    </div>
  );
};
