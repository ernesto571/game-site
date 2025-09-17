import GameCard from "./components/GameCard.jsx"
import Home from "./pages/Home.jsx"
import Favorites from "./pages/Favorites.jsx"
import {Routes, Route} from "react-router-dom"
import NavBar from "./components/NavBar.jsx"
import Action from "./pages/Action.jsx"
import Puzzle from "./pages/puzzle.jsx"
import Shooter from "./pages/shooter.jsx"
import Adventure from "./pages/adventure.jsx"
import Sports from "./pages/sports.jsx"
import Racing from "./pages/rpg.jsx"
import GameResults from "./pages/GameResult.jsx"
import GameDetails from "./pages/GameDetails.jsx"



function App() {

  return (
    <div>
      <NavBar/>
    <main className="main-content">
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/games" element={<GameResults/>} />
        <Route path="/games/:id" element={<GameDetails/>} />
        <Route path="/favorites" element={<Favorites/>}/>
        <Route path="/action" element={<Action/>}/>
        <Route path="/adventure" element={<Adventure/>}/>
        <Route path="/racing" element={<Racing/>}/>
        <Route path="/puzzle" element={<Puzzle/>}/>
        <Route path="/shooter" element={<Shooter/>}/>
        <Route path="/sports" element={<Sports/>}/>
      </Routes>
   </main>
   </div>


  )
}

export default App
