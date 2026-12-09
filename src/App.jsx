
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Discover from "./pages/Discover";
import Popular from "./pages/Popular";
import Favorites from "./pages/Favorites";
import GameDetails from "./pages/GameDetails";

import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/popular" element={<Popular />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/game/:id" element={<GameDetails />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
