import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Modal,
  TouchableOpacity,
  TouchableWithoutFeedback,
  ScrollView,
  Animated,
  Dimensions,
  ActivityIndicator,
} from "react-native";
import { WebView } from "react-native-webview";

const { width } = Dimensions.get("window");
const videoHeight = (width - 40) * 0.56; // 16:9 aspect ratio

export const MovieModal = ({ visible, movie, onClose }) => {
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    if (visible) {
      setLoading(true);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      fadeAnim.setValue(0);
      setLoading(true);
    }
  }, [visible]);

  if (!movie) return null;

  const trailerUrl = movie.trailer?.includes("watch?v=")
    ? movie.trailer.replace("watch?v=", "embed/")
    : movie.trailer;
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <Animated.View
          style={[
            styles.overlay,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          <View style={styles.modalContentWrapper}>
            <ScrollView
              contentContainerStyle={styles.modalContainer}
              showsVerticalScrollIndicator={false}
            >
              <View style={styles.videoWrapper}>
                {movie.trailer ? (
                  <>
                    {loading && (
                      <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color="#facc15" />
                        <Text style={styles.loadingText}>
                          Đang tải trailer...
                        </Text>
                      </View>
                    )}
                    <WebView
                      source={{
                        html: `
                          <!DOCTYPE html>
                          <html>
                            <head>
                              <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
                              <style>
                                * { margin: 0; padding: 0; box-sizing: border-box; }
                                html, body { width: 100%; height: 100%; background: #000; overflow: hidden; }
                                .video-container { position: relative; width: 100%; height: 100%; padding-bottom: 0; }
                                iframe { 
                                  position: absolute; 
                                  top: 0; 
                                  left: 0; 
                                  width: 100%; 
                                  height: 100%; 
                                  border: none; 
                                }
                              </style>
                            </head>
                            <body>
                              <div class="video-container">
                                <iframe 
                                  src="${movie.trailer}?autoplay=0&rel=0&controls=1&modestbranding=1&playsinline=1" 
                                  frameborder="0" 
                                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                                  allowfullscreen
                                  allowtransparency="true">
                                </iframe>
                              </div>
                            </body>
                          </html>
                        `,
                      }}
                      style={styles.videoPlayer}
                      onLoadStart={() => setLoading(true)}
                      onLoadEnd={() => {
                        setLoading(false);
                      }}
                      onError={(syntheticEvent) => {
                        const { nativeEvent } = syntheticEvent;
                        console.warn("WebView error: ", nativeEvent);
                        setLoading(false);
                      }}
                      javaScriptEnabled={true}
                      domStorageEnabled={true}
                      allowsFullscreenVideo={true}
                      mediaPlaybackRequiresUserAction={false}
                      mixedContentMode="always"
                      originWhitelist={["*"]}
                      scalesPageToFit={true}
                      startInLoadingState={true}
                    />
                  </>
                ) : (
                  <Image
                    source={{ uri: movie.poster }}
                    style={styles.fallbackPoster}
                    resizeMode="cover"
                    onLoad={() => setLoading(false)}
                  />
                )}
              </View>

              <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>{movie.title}</Text>

                <View style={styles.modalMeta}>
                  <View style={styles.modalRatingRow}>
                    <Text style={styles.modalRating}>⭐ {movie.rating}</Text>
                  </View>
                  <View style={styles.genreChips}>
                    {movie.genre.map((g, index) => (
                      <View key={index} style={styles.genreChip}>
                        <Text style={styles.genreChipText}>{g}</Text>
                      </View>
                    ))}
                  </View>
                </View>

                <View style={styles.descriptionSection}>
                  <Text style={styles.descriptionLabel}>Mô tả</Text>
                  <Text style={styles.modalDescription}>
                    {movie.description}
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.closeButton}
                onPress={onClose}
                activeOpacity={0.8}
              >
                <Text style={styles.closeButtonText}>Đóng</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </Animated.View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContentWrapper: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContainer: {
    backgroundColor: "#1e293b",
    borderRadius: 16,
    padding: 16,
    width: "100%",
    maxWidth: 500,
    maxHeight: "90%",
    alignItems: "center",
  },
  videoWrapper: {
    width: "100%",
    height: videoHeight,
    minHeight: 200,
    borderRadius: 16,
    marginBottom: 20,
    overflow: "hidden",
    backgroundColor: "#000000",
    position: "relative",
  },
  videoPlayer: {
    width: "100%",
    height: "100%",
    backgroundColor: "#000000",
  },
  loadingContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0d1117",
    zIndex: 10,
    borderRadius: 16,
  },
  loadingText: {
    color: "#facc15",
    marginTop: 12,
    fontSize: 14,
    fontWeight: "600",
  },
  fallbackPoster: {
    width: "100%",
    height: "100%",
  },
  modalContent: {
    width: "100%",
    marginBottom: 20,
  },
  modalTitle: {
    color: "#ffffff",
    fontSize: 26,
    fontWeight: "800",
    marginBottom: 16,
    textAlign: "center",
    letterSpacing: 0.5,
  },
  modalMeta: {
    marginBottom: 20,
    alignItems: "center",
  },
  modalRatingRow: {
    marginBottom: 12,
  },
  modalRating: {
    color: "#facc15",
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
  genreChips: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
  },
  genreChip: {
    backgroundColor: "rgba(250, 204, 21, 0.15)",
    borderWidth: 1,
    borderColor: "#facc15",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginHorizontal: 4,
    marginVertical: 4,
  },
  genreChipText: {
    color: "#facc15",
    fontSize: 13,
    fontWeight: "600",
  },
  descriptionSection: {
    marginTop: 8,
  },
  descriptionLabel: {
    color: "#8b949e",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 10,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  modalDescription: {
    color: "#cbd5e1",
    fontSize: 16,
    lineHeight: 24,
    textAlign: "justify",
  },
  closeButton: {
    backgroundColor: "#facc15",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
  },
  closeButtonText: {
    color: "#000000",
    fontSize: 16,
    fontWeight: "bold",
  },
});
