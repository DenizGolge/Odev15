import { Stack } from "expo-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React from "react";

const queryClient = new QueryClient();

export default function Layout() {
  return (
    <QueryClientProvider client={queryClient}>
      <Stack>
        <Stack.Screen name="index" options={{ title: "Filmler" }} />
        <Stack.Screen name="add" options={{ title: "Film Ekle" }} />
        <Stack.Screen name="[id]" options={{ title: "Film Detayı" }} />
      </Stack>
    </QueryClientProvider>
  );
}
