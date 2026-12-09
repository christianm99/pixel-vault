
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getGames } from "../services/rawg";
import { useFavorites } from "../context/FavoritesContext";
import Loader from "../components/Loader";

function Popular() {
  const { toggleFavorite, isFavorite } = useFavorites();

  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchPopularGames() {
      try {
        setLoading(true);
        setError("");

        const data = await getGames({
          page_size: 24,
          ordering: "-added",
        });

        setGames(data.results || []);
      } catch (err) {
        console.error(err);
        setError("Unable to load popular games. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchPopularGames();
  }, []);

  return (
    <section className="page popular-page">
      <div className="discover-header">
        <p className="eyebrow">PLAYER FAVORITES</p>

        <h1>
          Popular <span>Games</span>
        </h1>

        <p>Check out games everyone is playing.</p>
      </div>

      {loading && <Loader text="LOADING POPULAR GAMES" />}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && games.length === 0 && (
        <p className="status-message">
          No popular games found.
        </p>
      )}

      {!loading && (
        <div className="games-grid">
          {games.map((game) => (
            <div className="game-card" key={game.id}>
              <Link
                to={`/game/${game.id}`}
                className="game-card__link"
              >
                <img
                  src={game.background_image}
                  alt={game.name}
                  className="game-card__image"
                />

                <div className="game-card__info">
                  <h3>{game.name}</h3>

                  <div className="game-card__meta">
                    <span>⭐ {game.rating || "N/A"}</span>
                    <span>
                      {game.released || "Release date unknown"}
                    </span>
                  </div>
                </div>
              </Link>

              <button
                type="button"
                className={`favorite-button ${
                  isFavorite(game.id) ? "favorite-button--active" : ""
                }`}
                aria-label={
                  isFavorite(game.id)
                    ? `Remove ${game.name} from favorites`
                    : `Add ${game.name} to favorites`
                }
                onClick={() => toggleFavorite(game)}
              >
                {isFavorite(game.id) ? "♥" : "♡"}
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Popular;
