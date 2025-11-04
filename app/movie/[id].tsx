import { icons } from "@/constants/icons";
import { fetchMovieDatails } from "@/services/api";
import useFetch from "@/services/useFetch";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";


interface MovieInfoProps {
  label: string;
  value?: string | number | null;
}

const MovieInfo: React.FC<MovieInfoProps> = ({ label, value }) => (
  <View style={{ marginTop: 15 }}>
    <Text style={{ color: "#ccc", fontSize: 14 }}>{label}</Text>
    <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 14, marginTop: 4 }}>
      {value || "N/A"}
    </Text>
  </View>
);

const MovieDetails: React.FC = () => {
  const { id } = useLocalSearchParams();
  const { data: movie, loading } = useFetch(() => fetchMovieDatails(id as string));

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator color="#E50914" size="large" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#000" }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
        {movie?.poster_path ? (
          <Image
            source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }}
            style={{ width: "100%", height: 550 }}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.noImageContainer}>
            <Text style={{ color: "#fff" }}>No Poster Available</Text>
          </View>
        )}

        <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
          <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 22 }}>
            {movie?.title || "No Title"}
          </Text>

          <View style={{ flexDirection: "row", marginTop: 6 }}>
            <Text style={{ color: "#aaa", fontSize: 13, marginRight: 8 }}>
              {movie?.release_date?.split("-")[0] || "Unknown Year"}
            </Text>
            <Text style={{ color: "#aaa", fontSize: 13 }}>
              {movie?.runtime ? `${movie.runtime}m` : "No Runtime"}
            </Text>
          </View>

          <View
            style={{
              flexDirection: "row",
              backgroundColor: "#222",
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: 6,
              alignItems: "center",
              marginTop: 8,
            }}
          >
            <Image source={icons.star} style={{ width: 16, height: 16, marginRight: 4 }} />
            <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 14 }}>
              {Math.round(movie?.vote_average ?? 0)}/10
            </Text>
            <Text style={{ color: "#aaa", fontSize: 12, marginLeft: 6 }}>
              ({movie?.vote_count || 0} votes)
            </Text>
          </View>

          <MovieInfo label="Overview" value={movie?.overview} />
          <MovieInfo
            label="Genres"
            value={movie?.genres?.map((g: { name: string }) => g.name).join(" - ")}
          />

          <View style={{ flexDirection: "row", justifyContent: "space-between", width: "70%" }}>
            <MovieInfo
              label="Budget"
              value={
                movie?.budget
                  ? `$${(movie.budget / 1_000_000).toFixed(1)} million`
                  : "N/A"
              }
            />
            <MovieInfo
              label="Revenue"
              value={
                movie?.revenue
                  ? `$${(movie.revenue / 1_000_000).toFixed(1)} million`
                  : "N/A"
              }
            />
          </View>

          <MovieInfo
            label="Production Companies"
            value={movie?.production_companies
              ?.map((c: { name: string }) => c.name)
              .join(" - ")}
          />
        </View>
      </ScrollView>

      <TouchableOpacity
        onPress={router.back}
        style={{
          position: "absolute",
          bottom: 20,
          left: 20,
          right: 20,
          backgroundColor: "#E50914",
          borderRadius: 10,
          paddingVertical: 14,
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Image
          source={icons.arrow}
          style={{ width: 20, height: 20, marginRight: 8, transform: [{ rotate: "180deg" }] }}
          tintColor="#fff"
        />
        <Text style={{ color: "#fff", fontSize: 16, fontWeight: "600" }}>Go back</Text>
      </TouchableOpacity>
    </View>
  );
};

export default MovieDetails;

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
  noImageContainer: {
    width: "100%",
    height: 550,
    backgroundColor: "#222",
    justifyContent: "center",
    alignItems: "center",
  },
});
