import React, { useState } from "react";
import { useAddMovie } from "../hooks/useAddMovie";
import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { TextInput } from "react-native";
import { Alert } from "react-native";

export default function AddMovie() {
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [rating, setRating] = useState<number>(0);
  const [description, setDescription] = useState("");

  const { mutate: addMovie, isPending } = useAddMovie();

    const handleAdd = async () => {
    if (!name || !rating) {
      Alert.alert("Hata", "Lütfen tüm alanları doldurun!");
      return;
    }

    await addMovie({ name, type, rating: Number(rating), description });
    Alert.alert("Başarılı", "Film başarıyla eklendi!");
    setName("");
    setRating("");
    setDescription("");
  };


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addMovie(
      { name, type, rating, description },
      {
        onSuccess: () => {
          alert("Film başarıyla eklendi!");
          router.back();
        },
      }
    );
  };

 return (
    <View className="flex-1 bg-black p-6">
      <Text className="text-white text-2xl font-bold mb-4">🎬 Yeni Film Ekle</Text>

      <TextInput
        placeholder="Film Adı"
        placeholderTextColor="#aaa"
        className="bg-zinc-900 text-white p-3 rounded-xl mb-3"
        value={name}
        onChangeText={setName}
      />

      <View className="bg-zinc-900 rounded-xl mb-3">
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="bg-zinc-900 text-white p-3 w-full rounded-xl"
        >
          <option value="Aksiyon">Aksiyon</option>
          <option value="Komedi">Komedi</option>
          <option value="Dram">Dram</option>
          <option value="Bilim Kurgu">Bilim Kurgu</option>
          <option value="Animasyon">Animasyon</option>
        </select>
      </View>

      <TextInput
        placeholder="Puan (1-10)"
        placeholderTextColor="#aaa"
        className="bg-zinc-900 text-white p-3 rounded-xl mb-3"
        keyboardType="numeric"
        value={rating}
        onChangeText={setRating}
      />

      <TextInput
        placeholder="Açıklama"
        placeholderTextColor="#aaa"
        className="bg-zinc-900 text-white p-3 rounded-xl mb-4"
        multiline
        value={description}
        onChangeText={setDescription}
      />

      <TouchableOpacity
        onPress={handleAdd}
        className="bg-red-600 p-3 rounded-xl mt-2"
      >
        <Text className="text-white text-center font-semibold text-lg">Ekle</Text>
      </TouchableOpacity>
    </View>
  );
}
