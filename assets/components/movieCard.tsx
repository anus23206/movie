import { Link } from 'expo-router';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

const MovieCard = ({ id, poster_path, title }: any) => {
  return (
    <View style={{ marginBottom: 10, width: '30%' }}>
      <Link href={`/movie/${id}`} asChild>
        <TouchableOpacity>
          <Image
            source={{
              uri: poster_path
                ? `https://image.tmdb.org/t/p/original${poster_path}`
                : "https://placehold.co/600x400/1a1a1a/ffffff.png",
            }}
            style={{ width: '100%', height: 150, borderRadius: 10 }}
          />
          <Text style={{ color: 'white', fontWeight: 'bold', marginTop: 5, fontSize: 12 }}>
            {title}
          </Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
};

export default MovieCard;
