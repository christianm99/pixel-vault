
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import Loader from "../components/Loader";

function Favorites() {
  const { favorites, toggleFavorite } = useFavorites();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
  }, []);

  if (loading) {
    return <Loader text="LOADING YOUR FAVORITES" />;
  }

  return (
    <section className="favorites-page">
      <div className="favorites-header">
        <p className="eyebrow">YOUR PERSONAL COLLECTION</p>

        <h1>
          Your <span>Favorites</span>
        </h1>

        <p>All your saved games in one place.</p>
      </div>

      {favorites.length === 0 ? (
        <div className="favorites-empty">
          <div className="favorites-empty__icon">
            ♡
          </div>

          <p className="favorites-empty__eyebrow">
            YOUR COLLECTION STARTS HERE
          </p>

          <h2>Nothing saved. Yet.</h2>

          <p>
            Your next favorite game is waiting to be discovered.
            Explore the library and save the games you don't want
            to forget.
          </p>

          <Link
            to="/discover"
            className="favorites-empty__button"
          >
            Explore Games <span>→</span>
          </Link>
        </div>
      ) : (
        <>
          <div className="favorites-count">
            <h2>Saved Games</h2>
            <span>
              {favorites.length}{" "}
              {favorites.length === 1 ? "game" : "games"}
            </span>
          </div>

          <div className="games-grid">
            {favorites.map((game) => (
              <div className="game-card" key={game.id}>
                <Link
                  to={`/game/${game.id}`}
                  className="game-card__link"
                >
                  <img
                    src={game.background_image}
                    alt={game.name}
                    className="game-card__image"
                    loading="lazy"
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
                  className="favorite-button favorite-button--active"
                  aria-label={`Remove ${game.name} from favorites`}
                  onClick={() => toggleFavorite(game)}
                >
                  ♥
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default Favorites;
