import { useParams , useNavigate} from "react-router-dom";
import { useEffect, useState } from "react";
import { getGameDetails } from "../services/Api";
import "../css/gameDetails.css"


function GameDetails() {
  const { id } = useParams();
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate()

  useEffect(() => {
    const fetchGame = async () => {
      try {
        const data = await getGameDetails(id);
        setGame(data);
      } catch (err) {
        setError("Failed to load game details.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchGame();
  }, [id]);

  if (loading) return <p className="loading-msg">Loading game details...</p>;
  if (error) return <p>{error}</p>;
  if (!game) return <p className="error-msg">No game data found.</p>;
  
  return (
    <div className="game-details-page">
      <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>

      <h2 className="game-details-name">{game.name}</h2>
      <img
        src={game.background_image}
        alt={game.name}
        onError={(e) => {
          e.target.src = "https://via.placeholder.com/300x200?text=No+Image";
        }}
        className="game-details-img"
      />
      <p  className="details"><strong className="details-key">Rating:</strong> {game.rating}</p>

      {game.ratings_count ? (<p  className="details"><strong className="details-key">Ratings Count:</strong> {game.ratings_count}</p>) : ''}

      <p className="details"><strong className="details-key">Released: </strong> {game.released}</p>

      <p className="details"><strong className="details-key">Description: </strong></p>
      <div className="description-content" dangerouslySetInnerHTML={{ __html: game.description }} />

      <p  className="details"> <strong className="details-key">Playtime: </strong> {game.playtime} hours</p>

      {game.website? (<p  className="details"> <strong className="details-key">Website: </strong> <a className="game-deatails-link" href= {game.website} target="_blank"> {game.website}</a></p>) : ''}

      {game.publishers ? (<p  className="details"> <strong className="details-key">Publishers: </strong> {game.publishers.map((p) => p.name).join(", ")}</p>) : ''}
      
      { game.tags? (<div>
            <h4 className="gd-title">Genres</h4>
            <ul className="gd-title-details"> {game.tags.map((t) => <li>{t.name}</li>)}</ul>
      </div>) : '' }

      { game.platforms? (<div>
            <h4 className="gd-title">Platforms</h4>
            <ul className="gd-title-details">{game.platforms.map((p) => <li>{p.platform.name}</li>)}</ul>
      </div>) : '' }

      { game.stores? (<div>
            <h4 className="gd-title">Stores</h4>
            <ol className="store-details"> {game.stores.map((s) => <li>{s.store.domain}</li>)}</ol>

      </div>) : '' }
      <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>


      
    </div>

  );
}

export default GameDetails;
