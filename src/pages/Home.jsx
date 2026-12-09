
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getGamesByTitles } from "../services/rawg";
import { useFavorites } from "../context/FavoritesContext";
import Loader from "../components/Loader";

// Hand-picked game collections
const featuredTitles = [
  "Cyberpunk 2077",
  "Elden Ring",
  "Forza Horizon 5",
  "Red Dead Redemption 2",
  "Hades",
  "Ghost of Tsushima",
];

const trendingTitles = [
  "Grand Theft Auto V",
  "Baldur's Gate 3",
  "Black Myth: Wukong",
  "HELLDIVERS 2",
  "Marvel's Spider-Man 2",
  "Hogwarts Legacy",
];

const hiddenGemTitles = [
  "Dave the Diver",
  "Sea of Stars",
  "Sifu",
  "Hi-Fi RUSH",
  "DREDGE",
  "Cocoon",
];

// Browse by genre
const genres = [
  { name: "Action", icon: "⚔", value: "action" },
  { name: "Shooter", icon: "⊕", value: "shooter" },
  { name: "RPG", icon: "♜", value: "role-playing-games-rpg" },
  { name: "Racing", icon: "🏁", value: "racing" },
  { name: "Puzzle", icon: "♧", value: "puzzle" },
  { name: "Strategy", icon: "♙", value: "strategy" },
  { name: "Indie", icon: "🎮", value: "indie" },
  { name: "More", icon: "•••", value: "" },
];

function GameSection({ title, eyebrow, games }) {
  const { toggleFavorite, isFavorite } = useFavorites();

  if (!games.length) return null;

  return (
    <section className="games-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </div>

        <Link to="/discover" className="section-heading__link">
          Explore All <span>→</span>
        </Link>
      </div>

      <div className="games-grid">
        {games.map((game) => (
          <Link
            to={`/game/${game.id}`}
            className="game-card"
            key={game.id}
          >
            <img
              src={game.background_image}
              alt={game.name}
              className="game-card__image"
              loading="lazy"
            />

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
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                toggleFavorite(game);
              }}
            >
              {isFavorite(game.id) ? "♥" : "♡"}
            </button>

            <div className="game-card__info">
              <h3>{game.name}</h3>

              <div className="game-card__meta">
                <span>⭐ {game.rating || "N/A"}</span>
                <span>{game.released || "Release date unknown"}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Home() {
  const [featuredGames, setFeaturedGames] = useState([]);
  const [trendingGames, setTrendingGames] = useState([]);
  const [hiddenGems, setHiddenGems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchHomepageGames() {
      try {
        const [featured, trending, gems] = await Promise.all([
          getGamesByTitles(featuredTitles),
          getGamesByTitles(trendingTitles),
          getGamesByTitles(hiddenGemTitles),
        ]);

        setFeaturedGames(featured);
        setTrendingGames(trending);
        setHiddenGems(gems);
      } catch (err) {
        console.error(err);
        setError("Unable to load the gaming library. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchHomepageGames();
  }, []);

  const heroGame = featuredGames[0];

  return (
    <main className="home">
      {/* HERO SECTION */}
      <section
        className="home-hero"
        style={
          heroGame?.background_image
            ? {
                backgroundImage: `linear-gradient(90deg, rgba(11, 13, 15, 0.98) 0%, rgba(11, 13, 15, 0.82) 45%, rgba(11, 13, 15, 0.25) 100%), linear-gradient(0deg, #0b0d0f 0%, transparent 35%), url("${heroGame.background_image}")`,
              }
            : undefined
        }
      >
        <div className="home-hero__content">
          <p className="eyebrow">
            <span className="home-hero__indicator"></span>
            YOUR NEXT ADVENTURE STARTS HERE
          </p>

          <h1>
            DISCOVER YOUR
            <br />
            NEXT <span>LEVEL.</span>
          </h1>

          <p className="home-hero__description">
            Explore thousands of games, uncover hidden gems,
            and build your ultimate gaming collection.
          </p>

          <div className="home-hero__actions">
            <Link to="/discover" className="home-hero__button">
              Explore Games <span>→</span>
            </Link>

            <Link to="/favorites" className="home-hero__secondary-button">
              My Collection
            </Link>
          </div>

          {heroGame && (
            <Link
              to={`/game/${heroGame.id}`}
              className="home-hero__featured"
            >
              <span>FEATURED GAME</span>
              <strong>{heroGame.name}</strong>
              <span className="home-hero__featured-arrow">↗</span>
            </Link>
          )}
        </div>
      </section>

      {/* BROWSE BY GENRE */}
      <section className="genre-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">FIND YOUR PLAYSTYLE</p>
            <h2>Browse by Genre</h2>
          </div>

          <Link to="/discover" className="section-heading__link">
            View All <span>→</span>
          </Link>
        </div>

        <div className="genre-grid">
          {genres.map((genre) => (
            <Link
              to={
                genre.value
                  ? `/discover?genre=${genre.value}`
                  : "/discover"
              }
              className={`genre-card genre-card--${genre.name.toLowerCase()}`}
              key={genre.name}
            >
              <span className="genre-card__icon">{genre.icon}</span>

              <h3>{genre.name}</h3>

              <span className="genre-card__arrow">↗</span>
            </Link>
          ))}
        </div>
      </section>

      {/* GAME COLLECTIONS */}
      {loading && <Loader text="LOADING YOUR GAMING LIBRARY" />}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && (
        <>
          <GameSection
            eyebrow="HAND-PICKED FOR YOU"
            title="Featured Games"
            games={featuredGames}
          />

          <GameSection
            eyebrow="WHAT'S HOT RIGHT NOW"
            title="Trending Games"
            games={trendingGames}
          />

          <GameSection
            eyebrow="THE GAMES YOU MIGHT HAVE MISSED"
            title="Hidden Gems"
            games={hiddenGems}
          />
        </>
      )}
    </main>
  );
}

export default Home;
