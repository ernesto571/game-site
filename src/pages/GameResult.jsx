import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import GameCard from "../components/GameCard.jsx";
import { searchGamesByKeyword } from "../services/Api"; // you'll define this function
import "../css/gameresult.css"


function GameResults() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate()

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const searchQuery = searchParams.get("search");

  useEffect(() => {
    const fetchSearchResults = async () => {
      try {
        const results = await searchGamesByKeyword(searchQuery);
        setGames(results);
        setError(null);
      } catch (err) {
        console.error("❌ Error fetching search results:", err);
        setError("Failed to fetch games.");
      } finally {
        setLoading(false);
      }
    };

    if (searchQuery) fetchSearchResults();
  }, [searchQuery]);

  if (loading) return <p className="loading-msg">Loading search results...</p>;
  if (error) return <p className="error-msg">Search failed. Check your internet conection and try again.</p>;

  return (
    <div className="game-results-page">
      <button className="home-btn" onClick={() => navigate(-1)}>← Back</button>
      <h2 className="category-title1">Search Results for: "{searchQuery}"</h2>
      <div className="games-grid">
        {games.length > 0 ? (
          games.map((game) => <GameCard key={game.id} game={game} />)
        ) : (
          <p className="error-msg">No games found for that search.</p>
        )}
      </div>
    </div>
  );
}

export default GameResults;
