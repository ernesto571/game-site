import GameCard from "../components/GameCard.jsx"
import { useEffect, useState} from "react"
import {FaSearch, FaGamepad} from 'react-icons/fa'
import "../css/Home.css"
import { getPopularGames, searchGamesByKeyword } from "../services/Api"
import { useNavigate } from "react-router-dom"
import Action from "./Action.jsx"




function Home(){

    const [searchQuery, setSearchQuery] = useState("")

    // const games = [
    //     {id: 1, name: "God Of War", rating: 3.5, genre:['RPG', "Action"], release_date: 2023},
    //     {id: 2, name: "FC 25", rating: 4.5, genre:['RPG', "Multiplayer"], release_date: 2024},
    //     {id: 3, name: "Mortal Kombat", rating: 3, genre:[ "Action"], release_date: 2025},
    // ]

    const navigate = useNavigate()
    const [games, setGames] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const loadPopularGames = async () => {
            try{
                const popularGames = await getPopularGames()
                setGames(popularGames)
            } catch(err){
                console.log(err)
                setError("Failed to load games...")
            }
            finally{
                setLoading(false)
            }
        }

        loadPopularGames()
        .then(games => {
            console.log('🎬 Popular Games:', games);
          })
          .catch(error => {
            console.error('❌ Error fetching games:', error);
          });
    }, [])



    const handleSearch = async(e) =>{
        e.preventDefault()

        if(!searchQuery.trim()) return
        navigate(`/games?search=${encodeURIComponent(searchQuery.trim())}`)
    }
    
    return(
        <div className="home">
            <div className="heading">
                <h2 className="site-name"><FaGamepad/> Game Site</h2>
                <form onSubmit={handleSearch} className="search-form">
                    <input type="text" placeholder="Search for games..." className="search-input" 
                    onChange={(e) => setSearchQuery(e.target.value)}/>
                    <button className="search-btn"><FaSearch/>  Search</button>
                </form>
            </div>
            <div>
                <h4 className="category">Browse By Category</h4>
                <div className="category-card">
                <div className="card">
                    <button onClick={() => navigate("/action")}>Action</button>
                </div>
                <div className="card">
                    <button onClick={() => navigate("/adventure")}>Adventure</button>
                </div>
                <div className="card">
                    <button onClick={() => navigate("/racing")}>Racing</button>
                </div>
                <div className="card">
                    <button onClick={() => navigate("/sports")}>Sports</button>
                </div>
                <div className="card">
                    <button onClick={() => navigate("/shooter")}>Shooter</button>
                </div>
                <div className="card">
                    <button onClick={() => navigate("/puzzle")}>Puzzle</button>
                </div>
                </div>
            </div>
            <h3 className="rated-title">Top Rated Games</h3>
            {error && <div className="error-message">{error}</div>}
            {loading ? (
                <div className="loading-msg">Loading...</div>
            ):
            (<div className="games-grid">
                {games.map((game) => (<GameCard game={game} key={game.id} />))}
            </div>)}
        </div>
    )
}
export default Home