import { useEffect, useState } from "react";
import { getGamesByGenre } from "../services/Api";
import GameCard from "../components/GameCard.jsx";
import { useNavigate } from "react-router-dom";

function Shooter(){
    const [games, setGames] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(1); // current page
    const navigate = useNavigate()
    const MAX_PAGES = 7;
  
    useEffect(() => {
      const fetchShooterGames = async () => {
        setLoading(true);
        try {
          const shooterGames = await getGamesByGenre("shooter", page);
          setGames(shooterGames);
          setError(null);
        } catch (err) {
          console.error("❌ Error loading shooter games:", err);
          setError("Failed to load Shooter games.");
        } finally {
          setLoading(false);
        }
      };
  
      fetchShooterGames();
    }, [page]);
  
    const handlePrev = () => {
      if (page > 1) setPage((prev) => prev - 1);
    };
  
    const handleNext = () => {
      if (page < MAX_PAGES) setPage((prev) => prev + 1);
    };
    if (loading) return <p className="loading-msg">Loading Shooter Games...</p>;
    if (error) return <p>{error}</p>;
  
    return (
      <div className="cat-page">
        <button className="home-btn" onClick={() => navigate("/")}>← Home</button>
        <h2 className="category-title1">Shooter Games (Page {page})</h2>
  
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
          <p className="error-msg">No Shooter games found. Check your internet connection and try again.</p>
        )}
      </div>
    );
}
export default Shooter