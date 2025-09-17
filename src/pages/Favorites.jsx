import { useGameContext } from "../Contexts/GameContext";
import GameCard from "../components/GameCard";
import "../css/Favorites.css"; // optional styling
import { useNavigate } from "react-router-dom";


function Favorites() {
  const { favorites } = useGameContext();
  const navigate = useNavigate()

  return (
    <div className="favorites-page">
      <button className="back-btn2" onClick={() => navigate(-1)}>← Back</button>

      <h2 className="favourites-msg">My Favorite Games</h2>

      {favorites.length > 0 ? (
        <div className="games-grid">
          {favorites.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      ) : (
        <div className="no-favorites">
          <p>💔 You have no favorite games yet.</p>
          {/* Optional: Add an image or link back to home */}
          <img
            src="https://via.placeholder.com/300x200?text=No+Favorites"
            alt="No favorites"
            className="no-favorites-img"
          />
        </div>
      )}
    </div>
  );
}

export default Favorites;
