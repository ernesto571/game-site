import { useEffect, useState } from "react";
import { getGamesByGenre } from "../services/Api";
import GameCard from "../components/GameCard.jsx";
import { useNavigate } from "react-router-dom";
import "../css/racing.css"


function Racing() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const navigate = useNavigate();
  const MAX_PAGES = 7;

  useEffect(() => {
    const fetchRacingGames = async () => {
      setLoading(true);
      try {
        const racingGames = await getGamesByGenre("racing", page);
        setGames(racingGames);
        setError(null);
      } catch (err) {
        console.error("❌ Error loading racing games:", err);
        setError("Failed to load Racing games.");
      } finally {
        setLoading(false);
      }
    };

    fetchRacingGames();
  }, [page]);

  const handlePrev = () => {
    if (page > 1) setPage((prev) => prev - 1);
  };

  const handleNext = () => {
    if (page < MAX_PAGES) setPage((prev) => prev + 1);
  };

  if (loading) return <p className="loading-msg">Loading Racing Games...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="cat-page">
      <button className="home-btn" onClick={() => navigate("/")}>← Home</button>
      <h2 className="category-title1">Racing Games (Page {page})</h2>

      {Array.isArray(games) && games.length > 0 ? (
        <>
          <div className="games-grid">
            {games.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>

          <div className="pagination">
            <button className="prev-button" onClick={handlePrev} disabled={page === 1}>
                Prev
            </button>
            <span className="page-text"> Page {page} of {MAX_PAGES} </span>
            <button className="next-button" onClick={handleNext} disabled={page === MAX_PAGES}>
                Next
            </button>
        </div>
        </>
      ) : (
        <p className="error-msg">No Racing games found. Check your internet connection and try again.</p>
      )}
    </div>
  );
}

export default Racing;
