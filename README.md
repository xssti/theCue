# 🎬 The Cue

**The Cue** is a minimalist, disciplined cinema discovery app built with React Native and Expo. Unlike traditional movie apps that encourage infinite scrolling and decision fatigue, The Cue provides exactly **one** high-quality movie recommendation every 24 hours.

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![React Native](https://img.shields.io/badge/React_Native-61DAFB?logo=react&logoColor=black)
![Expo](https://img.shields.io/badge/Expo-000020?logo=expo&logoColor=white)

---

## ✨ Key Features

* **Gallery Aesthetic:** A focused, high-contrast UI designed to treat movie posters as pieces of art.
* **Deterministic Daily Selection:** Uses a date-based seeding algorithm to ensure a consistent, synchronized "Movie of the Day" across all users.
* **One-and-Done Philosophy:** Once a user marks a movie as "Already Watched," the app locks for the day, encouraging digital wellbeing with a "Take a break and read a book" reminder.
* **Persistent Memory:** Leverages `AsyncStorage` to track user history and prevent duplicate recommendations over time.
* **Curated Vault:** Connects to the TMDB API to discover high-rated classics and hidden gems from the last 50 years of cinema.

---

## 🛠️ Tech Stack

* **Frontend:** React Native (Expo Router)
* **Styling:** StyleSheet API with Linear Gradients
* **Data Fetching:** Fetch API / TMDB REST API
* **Storage:** @react-native-async-storage/async-storage
* **Deployment:** Configured for EAS (Expo Application Services) / TestFlight

---

## 🚀 Technical Deep Dive

### Deterministic Logic
To prevent random shuffling every time the app opens, I implemented a stable seed based on the current calendar date:
```javascript
const now = new Date();
const dateSeed = now.getDate() + now.getMonth() + now.getFullYear();
// This seed determines the page and index, ensuring 24-hour stability.