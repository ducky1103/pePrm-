import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";

const { width } = Dimensions.get("window");
const cardWidth = (width - 32) / 2 - 8; // 2 cột với padding và margin

export const MovieCard = ({ movie, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={() => onPress(movie)}
    >
      <View style={styles.posterContainer}>
        <Image
          source={{ uri: movie.poster }}
          style={styles.poster}
          resizeMode="cover"
        />
        <View style={styles.posterOverlay}>
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>⭐ {movie.rating}</Text>
          </View>
        </View>
      </View>

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {movie.title}
        </Text>
        <Text style={styles.genre} numberOfLines={1}>
          {movie.genre.join(" • ")}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: cardWidth,
    backgroundColor: "#161b22",
    borderRadius: 16,
    marginHorizontal: 4,
    marginBottom: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  posterContainer: {
    width: "100%",
    height: cardWidth * 1.45,
    position: "relative",
    backgroundColor: "#0d1117",
  },
  poster: {
    width: "100%",
    height: "100%",
  },
  posterOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.1)",
    justifyContent: "flex-end",
    alignItems: "flex-start",
    padding: 8,
  },
  ratingBadge: {
    backgroundColor: "rgba(0, 0, 0, 0.75)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#facc15",
  },
  ratingText: {
    color: "#facc15",
    fontSize: 13,
    fontWeight: "bold",
  },
  info: {
    padding: 12,
    paddingTop: 10,
  },
  title: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 6,
    lineHeight: 20,
  },
  genre: {
    color: "#8b949e",
    fontSize: 12,
    fontWeight: "500",
  },
});
