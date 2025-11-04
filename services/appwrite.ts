import { Client, Databases, ID, Query } from "react-native-appwrite";

// Load environment variables
const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const TABLE_ID = process.env.EXPO_PUBLIC_APPWRITE_TABLE_ID!;
const PROJECT_ID = process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!;

// Initialize Appwrite client
const client = new Client()
  .setEndpoint("https://nyc.cloud.appwrite.io/v1") // Your Appwrite endpoint
  .setProject(PROJECT_ID);

const database = new Databases(client);

// Type for a Movie
export type Movie = {
  id: number;
  title: string;
  poster_path: string;
};

// Type for Trending Movie stored in Appwrite
export type TrendingMovie = {
  $id: string;
  movie_ID: number;
  title: string;
  poster_url: string;
  count: number;
};

// Function to track searches in Appwrite
export default async function updateSearchCount(query: string, movie: Movie) {
  try {
    const result = await database.listDocuments(DATABASE_ID, TABLE_ID, [
      Query.equal("movie_ID", movie.id),
    ]);

    if (result.documents.length > 0) {
      const existingMovie = result.documents[0];
      // Increment count if movie already exists
      await database.updateDocument(DATABASE_ID, TABLE_ID, existingMovie.$id, {
        count: existingMovie.count + 1,
      });
    } else {
      // Create a new document if movie not found
      await database.createDocument(DATABASE_ID, TABLE_ID, ID.unique(), {
        searchTerm: query,
        movie_ID: movie.id,
        count: 1,
        title: movie.title,
        poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      });
    }
  } catch (error) {
    console.error("Appwrite updateSearchCount error:", error);
    throw error;
  }
}

// Function to fetch trending movies from Appwrite
export const getTrendingMovies = async (): Promise<TrendingMovie[] | undefined> => {
  try {
    const result = await database.listDocuments(DATABASE_ID, TABLE_ID, [
      Query.limit(5),
      Query.orderDesc("count"),
    ]);

    return result.documents as unknown as TrendingMovie[];
  } catch (error) {
    console.error("Appwrite getTrendingMovies error:", error);
    return undefined;
  }
};
