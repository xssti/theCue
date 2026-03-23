import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');
const TMDB_API_KEY = '1c67d3e08b5bd0a85bb4277f1ba5cdfc'; 
const LAST_WATCHED_DATE_KEY = '@thecue_last_date';

export default function App() {
  const [movie, setMovie] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [hasFinishedToday, setHasFinishedToday] = useState(false);

  useEffect(() => {
    checkStatusAndFetch();
  }, []);

  const checkStatusAndFetch = async () => {
    setLoading(true);
    try {
      const now = new Date();
      const todayString = now.toDateString(); // e.g., "Fri Feb 20 2026"
      
      // 1. Check if the user already clicked "Watched" today
      const lastDate = await AsyncStorage.getItem(LAST_WATCHED_DATE_KEY);
      
      if (lastDate === todayString) {
        setHasFinishedToday(true);
        setLoading(false);
        return;
      }

      // 2. Otherwise, fetch the stable daily movie
      const dateSeed = now.getDate() + now.getMonth() + now.getFullYear();
      const stablePage = (dateSeed % 100) + 1;

      const response = await fetch(
        `https://api.themoviedb.org/3/discover/movie?api_key=${TMDB_API_KEY}&language=en-US&sort_by=popularity.desc&include_adult=false&vote_count.gte=500&vote_average.gte=7&page=${stablePage}`
      );
      const data = await response.json();

      if (data.results && data.results.length > 0) {
        const index = dateSeed % data.results.length;
        setMovie(data.results[index]);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAlreadyWatched = async () => {
    const todayString = new Date().toDateString();

    Alert.alert(
      "The Cue",
      "Take a break and read a book!",
      [{ 
        text: "OK", 
        onPress: async () => {
          // Save today's date so the app "closes" until tomorrow
          await AsyncStorage.setItem(LAST_WATCHED_DATE_KEY, todayString);
          setHasFinishedToday(true);
        }
      }]
    );
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#ffffff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <LinearGradient colors={['#162a3d', '#001324', '#000810']} style={StyleSheet.absoluteFill} />

      <View style={styles.centeredContent}>
        {hasFinishedToday ? (
          // The "Book Mode" screen
          <View style={styles.bookModeContainer}>
            <Text style={styles.bookModeText}>That's it for today.</Text>
            <Text style={styles.bookModeSubtext}>Go read a book and come back tomorrow.</Text>
          </View>
        ) : (
          // The Gallery Screen
          <>
            {movie && (
              <View style={styles.posterWrapper}>
                <Image 
                  source={{ uri: `https://image.tmdb.org/t/p/w780${movie?.poster_path}` }} 
                  style={styles.poster}
                  resizeMode="cover" 
                />
              </View>
            )}

            <TouchableOpacity style={styles.watchedButton} onPress={handleAlreadyWatched}>
              <Text style={styles.watchedButtonText}>ALREADY WATCHED IT</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000810' },
  centeredContent: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 40 },
  posterWrapper: {
    borderWidth: 0.5,
    borderColor: 'rgba(255,255,255,0.15)',
    borderRadius: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.7,
    shadowRadius: 30,
    elevation: 20,
    marginBottom: 50,
  },
  poster: { width: width * 0.65, height: (width * 0.65) * 1.5, borderRadius: 3 },
  watchedButton: { paddingVertical: 12, paddingHorizontal: 25, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)', borderRadius: 30 },
  watchedButtonText: { color: 'rgba(255,255,255,0.6)', fontSize: 11, fontWeight: '600', letterSpacing: 2 },
  // New Styles for the "Read a Book" state
  bookModeContainer: { alignItems: 'center' },
  bookModeText: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  bookModeSubtext: { color: 'rgba(255,255,255,0.5)', fontSize: 16, textAlign: 'center', lineHeight: 24 }
});