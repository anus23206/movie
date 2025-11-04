import MovieCard from "@/assets/components/movieCard";
import SearchBar from "@/assets/components/SearchBar";
import TrendingCard from "@/assets/components/TrendingCard";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { fetchMovies } from "@/services/api";
import { getTrendingMovies } from "@/services/appwrite";
import useFetch from "@/services/useFetch";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { ActivityIndicator, FlatList, Image, ScrollView, Text, View } from "react-native";

export default function HomeScreen() {
  
  const router = useRouter();

  // Fetch trending movies from Appwrite, default to empty array to avoid TS errors
  const {
    data: trendingMovies = [],
    loading: trendingLoading,
    error: trendingError,
  } = useFetch(getTrendingMovies);

  // For search bar input
  const [searchText, setSearchText] = useState<string>("");

  // Fetch normal/latest movies
  const {
    data: movies = [],
    loading: moviesLoading,
    error: moviesError,
  } = useFetch(() => fetchMovies({ query: "" }), true);

  return (
    <View className="flex-1 bg-primary">
      {/* Background Image */}
      <Image source={images.bg} className="absolute w-full z-0" />

      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: "100%", paddingBottom: 20 }}
      >
        {/* Logo */}
        <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto" />

        {/* Search Bar */}
        <SearchBar
          placeholder="Search for a movie"
          value={searchText}
          onChangeText={setSearchText}
          onPress={() => router.push("/Search")}
        />

        {/* Loading / Error Handling */}
        {moviesLoading || trendingLoading ? (
          <ActivityIndicator
            size={"large"}
            color={"#0000ff"}
            className="mt-10 self-center"
          />
        ) : moviesError || trendingError ? (
          <Text className="text-red-500">
            Error: {moviesError?.message || trendingError?.message}
          </Text>
        ) : (
          <>
            {/* 🎬 Trending Movies Section */}
            {trendingMovies && (
              <View className="mt-10">
                <Text className="text-lg text-white font-bold mb-3">
                  Trending Movies
                </Text>

                {/* Horizontal FlatList for trending movies */}
                <FlatList
                  data={trendingMovies}
                  renderItem={({ item, index }) => (
                    <TrendingCard movie={item} index={index} />
                  )}
                  keyExtractor={(item, index) => item.movie_ID.toString() + index} 
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{ gap: 10, paddingRight: 10 }}
                  ItemSeparatorComponent={() => <View className="w-4" />}
                />
              </View>
            )}

            {/* 🍿 Latest Movies Section */}
            <View className="flex-1 mt-5">
              <Text className="text-lg text-white font-bold mt-5 mb-3">
                Latest Movies
              </Text>

              <FlatList
                data={movies}
                renderItem={({ item }) => <MovieCard {...item} />}
                keyExtractor={(item) => item.id.toString()}
                numColumns={3}
                columnWrapperStyle={{
                  justifyContent: "flex-start",
                  gap: 20,
                  paddingRight: 5,
                  marginBottom: 10,
                }}
                className="mt-2 pb-32"
                scrollEnabled={false}
              />
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}
