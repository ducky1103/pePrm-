import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MovieCard } from "./MovieCard"; // ⚡ import component bạn đã tạo

export const FavoriteScreen = ({ onSelectMovie, onBack }) => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const loadFavorites = async () => {
      const stored = await AsyncStorage.getItem("favorites");
      setFavorites(stored ? JSON.parse(stored) : []);
    };

    loadFavorites(); // Gọi hàm, KHÔNG return nó
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.back}>← Quay lại</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Phim yêu thích ❤️</Text>
        <View style={{ width: 60 }} />
      </View>

      {favorites.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>Chưa có phim yêu thích nào 😢</Text>
        </View>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.title}
          numColumns={2}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <MovieCard movie={item} onPress={onSelectMovie} />
          )}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0d1117" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#21262d",
  },
  back: { color: "#facc15", fontSize: 16, fontWeight: "600" },
  title: { color: "#fff", fontSize: 20, fontWeight: "700" },
  list: { padding: 8 },
  empty: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyText: { color: "#8b949e", fontSize: 16 },
});
