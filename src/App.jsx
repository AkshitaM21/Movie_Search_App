import React, { useState } from "react";
import "./App.css";

const API_KEY = import.meta.env.VITE_OMDB_KEY;

export default function App() {
  const [query, setQuery] = useState("");
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchMovie = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError("");
    setMovie(null);

    try {
      const res = await fetch(
        `https://www.omdbapi.com/?t=${encodeURIComponent(query)}&apikey=${API_KEY}`
      );
      const data = await res.json();

      if (data.Response === "True") {
        setMovie(data);
      } else {
        setError(data.Error || "Movie not found");
      }
    } catch (err) {
      setError("Something went wrong!");
    }
    setLoading(false);
  };

  return (
    <div className="app">
      <h1>🎬 Movie Search</h1>

      <div className="search">
        <input
          type="text"
          placeholder="Enter movie title..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && fetchMovie()}
        />
        <button onClick={fetchMovie}>Search</button>
      </div>

      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">{error}</p>}

      {movie && (
        <div className="movie-card">
          <img
            src={
              movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/300x450?text=No+Image"
            }
            alt={movie.Title}
          />
          <div className="movie-info">
            <h2>{movie.Title}</h2>
            <p>Release Year: {movie.Year}</p>
          </div>
        </div>
      )}
    </div>
  );
}
