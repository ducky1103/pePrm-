import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
  SafeAreaView,
  ActivityIndicator,
  StatusBar,
  Alert,
} from "react-native";
import YoutubePlayer from "react-native-youtube-iframe";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");
const videoHeight = (width - 40) * 0.56;

// ✅ Trailer Ghibli mapping
const ghibliTrailers = {
  "Castle in the Sky": "8ykEy-yPBFc",
  "Grave of the Fireflies": "4vPeTSRd580",
  "My Neighbor Totoro": "92a7Hj0ijLs",
  "Kiki's Delivery Service": "4bG17OYs-GA",
  "Only Yesterday": "OFpsewxK464",
  "Porco Rosso": "awEC-aLDzjs",
  "Pom Poko": "_7cowIHjCD4",
  "Whisper of the Heart": "0pVkiod6V0U",
  "Princess Mononoke": "4OiMOHRDs14",
  "My Neighbors the Yamadas": "1C9ujuCPlnY",
  "Spirited Away": "ByXuk9QqQkk",
  "The Cat Returns": "Gp-H_YOcYTM",
  "Howl's Moving Castle": "iwROgK94zcM",
  "Tales from Earthsea": "8hxYx3Jq3kI",
  Ponyo: "CsR3KVgBzSM",
  Arrietty: "9CtIXPhPo0g",
  "From Up on Poppy Hill": "9nzpk_Br6yo",
  "The Wind Rises": "RzSpDgiF4uo",
  "The Tale of the Princess Kaguya": "W71mtorCZDw",
  "When Marnie Was There": "jjmrxqcQdYg",
  "Earwig and the Witch": "RRpF3yP1K04",

  // Extra / spin-offs / collabs
  "Ocean Waves": "2gf54V1npXY",
  "The Red Turtle": "4GuJw2jpkqs",
  "Nausicaä of the Valley of the Wind": "6zh1B4L-BXs", // pre-Ghibli but commonly included
};

export const DetailScreen = ({ movie, onBack }) => {
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [videoId, setVideoId] = useState(null);

  // ✅ Lấy trailer dựa vào tên phim
  useEffect(() => {
    setLoading(true);
    const id = ghibliTrailers[movie.title] || null;
    setVideoId(id);
    setTimeout(() => setLoading(false), 500);
  }, [movie]);

  // ✅ Kiểm tra favorite
  useEffect(() => {
    const checkFavorite = async () => {
      const stored = await AsyncStorage.getItem("favorites");
      const list = stored ? JSON.parse(stored) : [];
      setIsFavorite(list.some((m) => m.id === movie.id));
    };
    checkFavorite();
  }, [movie]);

  // ✅ Toggle favorite
  const toggleFavorite = async () => {
    const stored = await AsyncStorage.getItem("favorites");
    let list = stored ? JSON.parse(stored) : [];

    if (isFavorite) {
      list = list.filter((m) => m.id !== movie.id);
      Alert.alert("💔 Xóa khỏi yêu thích", movie.title);
    } else {
      list.push(movie);
      Alert.alert("❤️ Đã thêm vào yêu thích", movie.title);
    }

    await AsyncStorage.setItem("favorites", JSON.stringify(list));
    setIsFavorite(!isFavorite);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>← Quay lại</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Chi tiết phim</Text>

        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={toggleFavorite}
        >
          <Ionicons
            name={isFavorite ? "heart" : "heart-outline"}
            size={28}
            color={isFavorite ? "#ef4444" : "#facc15"}
          />
        </TouchableOpacity>
      </View>

      {/* Nội dung */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
      >
        {/* Trailer */}
        <View style={styles.videoWrapper}>
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#facc15" />
              <Text style={styles.loadingText}>Đang tải trailer...</Text>
            </View>
          ) : videoId ? (
            <YoutubePlayer
              height={videoHeight}
              play={false}
              videoId={videoId}
            />
          ) : (
            <Image
              source={{ uri: movie.poster }}
              style={styles.fallbackPoster}
              resizeMode="cover"
            />
          )}
        </View>

        {/* Thông tin */}
        <Text style={styles.title}>{movie.title}</Text>
        <Text style={styles.rating}>⭐ {movie.rating}</Text>
        <Text style={styles.description}>{movie.description}</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0d1117" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#222",
  },
  backButtonText: { color: "#facc15", fontSize: 16 },
  headerTitle: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  content: { padding: 20 },
  videoWrapper: {
    width: "100%",
    height: videoHeight,
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 20,
    backgroundColor: "#000",
  },
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { color: "#facc15", marginTop: 10 },
  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },
  rating: { color: "#facc15", fontSize: 18, textAlign: "center", marginTop: 5 },
  description: { color: "#ccc", marginTop: 12, fontSize: 15, lineHeight: 22 },
  fallbackPoster: { width: "100%", height: "100%" },
});
