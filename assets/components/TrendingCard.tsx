import { Link } from "expo-router";
import React from "react";
import { Image, TouchableOpacity } from "react-native";

// Props type for trending movie card
type TrendingCardProps = {
  movie: {
    movie_ID: number;
    title: string;
    poster_url: string;
  };
  index: number;
};

const TrendingCard = ({ movie: { movie_ID, title, poster_url }, index }: TrendingCardProps) => {
  return (
    

    <Link href={`/movies/${movie_ID}` as any} asChild>
      <TouchableOpacity>
       <Image
  source={{ uri: `https://image.tmdb.org/t/p/w500${poster_url}` }}
  style={{ width: 128, height: 192, borderRadius: 12 }}
  resizeMode="cover"
/>

      </TouchableOpacity>
    </Link>
  );
};

export default TrendingCard;
