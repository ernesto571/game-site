import { useNavigate } from "react-router-dom";
import { useGameContext } from "../Contexts/GameContext"

import "../css/GameCard.css"


function GameCard({ game }) {

  const navigate = useNavigate()

  const { favorites, addToFavorites, removeFromFavorites, isFavorite } = useGameContext();

  const favorite = isFavorite(game.id)
  function onFavoriteClick(e){
      e.preventDefault()
      if (favorite) removeFromFavorites(game.id)
      else addToFavorites(game)
  }

  const handleClick = () => {
    if (game.id) {
      navigate(`/games/${game.id}`);
    }
  };

  return (
    <div className="game-card">
      <img
       onClick={handleClick}
        src={game.background_image }
        alt={game.name}
        className="game-image"
        onError={(e) => {
            e.target.src = "https://via.placeholder.com/300x200?text=No+Image";
          }}
          
      />
      
      <div className="game-details">
        
        <div>
          <h3 className="game-name" onClick={handleClick} >{game.name}</h3>
         <button className={`favorite-btn${favorite ? "active":""}`} onClick={onFavoriteClick} >{favorite ? "❤️" : "🤍"}</button>

        </div>

        <p><strong>Rating:</strong>   {game.rating || "N/A"}</p>

        <p><strong>Released:</strong>   {game.released || "N/A"}</p>

        {game.genres ?  (<p><strong>Genres:</strong>   {game.genres.map((g) => g.name).join(", ")}</p>) : 'N/A'}
      </div>
    </div>
  );
}
export default GameCard