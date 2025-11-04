import React, { useState, useMemo, useEffect } from "react";
import {
  StyleSheet,
  View,
  FlatList,
  SafeAreaView,
  Text,
  Platform,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  StatusBar as RNStatusBar,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { MovieCard } from "./src/components/MovieCard";
import { CategoryFilter } from "./src/components/CategoryFilter";
import { DetailScreen } from "./src/screens/DetailScreen";
import { FavoriteScreen } from "./src/components/FavoriteScreen";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentScreen, setCurrentScreen] = useState("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  // ✅ Fetch API Ghibli
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await fetch("https://ghibliapi.vercel.app/films");
        const data = await res.json();

        // ✅ Convert format để dùng lại UI cũ
        const formatted = data.map((item) => ({
          id: item.id,
          title: item.title,
          poster: item.image,
          rating: item.rt_score ? (item.rt_score / 20).toFixed(1) : "N/A",
          // dùng director làm category để phân loại
          genre: [item.director],
          description: item.description,
          trailer: item.movie_banner, // ko có trailer => dùng banner
        }));

        setMovies(formatted);
      } catch (err) {
        console.log("API error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  // ✅ Lấy unique categories
  const categories = useMemo(() => {
    const allGenres = new Set();
    movies.forEach((m) => m.genre.forEach((g) => allGenres.add(g)));
    return Array.from(allGenres);
  }, [movies]);

  // ✅ Filter movies
  const filteredMovies = useMemo(() => {
    let list = movies;

    if (selectedCategory !== "All") {
      list = list.filter((m) => m.genre.includes(selectedCategory));
    }

    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      list = list.filter((m) => m.title.toLowerCase().includes(q));
    }

    return list;
  }, [selectedCategory, searchQuery, movies]);

  const handleMoviePress = (movie) => setSelectedMovie(movie);
  const handleBack = () => setSelectedMovie(null);

  // ✅ UI switching
  if (selectedMovie) {
    return <DetailScreen movie={selectedMovie} onBack={handleBack} />;
  }

  if (currentScreen === "favorites") {
    return (
      <FavoriteScreen
        onBack={() => setCurrentScreen("home")}
        onSelectMovie={setSelectedMovie}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>🎬 Ghibli Movies</Text>
        <Text style={styles.headerSubtitle}>Studio Ghibli Collection</Text>
      </View>

      <TouchableOpacity
        onPress={() => setCurrentScreen("favorites")}
        style={{ alignSelf: "flex-end", marginRight: 20, marginTop: 10 }}
      >
        <Text style={{ color: "#facc15", fontWeight: "600" }}>
          ❤️ Yêu thích
        </Text>
      </TouchableOpacity>

      {/* Search bar */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchLabel}>🔍 Tìm phim:</Text>
        <View style={styles.searchBox}>
          <TextInput
            style={styles.searchInput}
            placeholder="Nhập tên phim..."
            placeholderTextColor="#8b949e"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Loading */}
      {loading ? (
        <View style={{ marginTop: 40 }}>
          <ActivityIndicator size="large" color="#facc15" />
        </View>
      ) : (
        <>
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />

          <FlatList
            data={filteredMovies}
            renderItem={({ item }) => (
              <MovieCard movie={item} onPress={handleMoviePress} />
            )}
            keyExtractor={(item) => item.id}
            numColumns={2}
            contentContainerStyle={styles.listContent}
            columnWrapperStyle={styles.row}
          />
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0d1117" },
  header: {
    paddingHorizontal: 20,
    paddingTop:
      Platform.OS === "android" ? (RNStatusBar.currentHeight || 0) + 18 : 24,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#21262d",
    backgroundColor: "#0d1117",
  },
  headerTitle: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  headerSubtitle: { color: "#8b949e", fontSize: 12, fontWeight: "500" },
  searchContainer: { paddingHorizontal: 16, paddingTop: 12 },
  searchLabel: { color: "#fff", fontWeight: "600", marginBottom: 6 },
  searchBox: {
    backgroundColor: "#161b22",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: "#30363d",
  },
  searchInput: { color: "#fff", fontSize: 15 },
  listContent: { paddingHorizontal: 12, paddingTop: 16, paddingBottom: 20 },
  row: { justifyContent: "space-between" },
});
