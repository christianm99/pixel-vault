
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getGames } from "../services/rawg";
import { useFavorites } from "../context/FavoritesContext";
import Loader from "../components/Loader";

function Discover() {
  const { toggleFavorite, isFavorite } = useFavorites();
  const [searchParams, setSearchParams] = useSearchParams();

  const [games, setGames] = useState([]);
  const [genres, setGenres] = useState([]);

  const [search, setSearch] = useState(
    () => searchParams.get("search") || ""
  );

  const [selectedGenre, setSelectedGenre] = useState("");
  const [sortBy, setSortBy] = useState("-rating");

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // Fetch games from RAWG
  async function fetchGames(pageNumber = 1, reset = false) {
    try {
      if (reset) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }

      setError("");

      const data = await getGames({
        page: pageNumber,
        page_size: 20,
        search: search.trim() || undefined,
        genres: selectedGenre || undefined,

        // Prioritize search relevance when searching
        ordering: search.trim() ? undefined : sortBy,
      });

      setGames((currentGames) =>
        reset
          ? data.results
          : [...currentGames, ...data.results]
      );

      setHasMore(Boolean(data.next));
      setPage(pageNumber);
    } catch (err) {
      console.error("Game loading error:", err);
      setError("Unable to load games. Please try again.");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }

  // Clear search and remove it from the URL
  function clearSearch() {
    setSearch("");

    setSearchParams(
      (params) => {
        params.delete("search");
        return params;
      },
      { replace: true }
    );
  }

  // Load available genres
  useEffect(() => {
    async function loadGenres() {
      try {
        const response = await fetch(
          `https://api.rawg.io/api/genres?key=${import.meta.env.VITE_RAWG_API_KEY}`
        );

        if (!response.ok) {
          throw new Error("Unable to load genres.");
        }

        const data = await response.json();
        setGenres(data.results || []);
      } catch (err) {
        console.error("Genre loading error:", err);
      }
    }

    loadGenres();
  }, []);

  // Sync searches coming from the Navbar
  useEffect(() => {
    setSearch(searchParams.get("search") || "");
  }, [searchParams]);

  // Fetch games whenever search, genre, or sorting changes
  useEffect(() => {
    fetchGames(1, true);
  }, [search, selectedGenre, sortBy]);

  return (
    <section className="discover-page">
      <div className="discover-header">
        <p className="eyebrow">EXPLORE THE LIBRARY</p>

        <h1>
          Discover <span>Games</span>
        </h1>

        <p>Find your next gaming obsession.</p>
      </div>

      {/* SEARCH AND FILTER CONTROLS */}
      <div className="discover-controls">
        <div className="discover-search-wrapper">
          <input
            type="text"
            placeholder="Search games..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="discover-search"
          />

          {search && (
            <button
              type="button"
              className="discover-search-clear"
              onClick={clearSearch}
              aria-label="Clear search"
              title="Clear search"
            >
              ×
            </button>
          )}
        </div>

        <select
          value={selectedGenre}
          onChange={(event) =>
            setSelectedGenre(event.target.value)
          }
          className="discover-select"
        >
          <option value="">All Genres</option>

          {genres.map((genre) => (
            <option key={genre.id} value={genre.slug}>
              {genre.name}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
          className="discover-select"
          disabled={Boolean(search.trim())}
          title={
            search.trim()
              ? "Search results use relevance sorting"
              : "Choose how to sort games"
          }
        >
          <option value="-rating">Top Rated</option>
          <option value="-added">Most Popular</option>
          <option value="-released">Newest Releases</option>
          <option value="released">Oldest Releases</option>
          <option value="name">A - Z</option>
        </select>
      </div>

      {search.trim() && (
        <p className="status-message">
          Showing search results for "{search}"
        </p>
      )}

      {/* LOADING */}
      {loading && <Loader text="LOADING GAMES" />}

      {/* ERROR */}
      {error && (
        <p className="error-message">{error}</p>
      )}

      {/* NO RESULTS */}
      {!loading && !error && games.length === 0 && (
        <div className="discover-empty">
          <div className="discover-empty__icon">⌕</div>

          <p className="discover-empty__eyebrow">
            NO MATCHES FOUND
          </p>

          <h2>
            {search.trim()
              ? "No games found."
              : "Nothing to show yet."}
          </h2>

          <p>
            {search.trim()
              ? `We couldn't find any games matching "${search}". Try another title or check your spelling.`
              : "Try changing your filters to discover more games."}
          </p>

          {search.trim() && (
            <button
              type="button"
              className="discover-empty__button"
              onClick={clearSearch}
            >
              Clear Search <span>→</span>
            </button>
          )}
        </div>
      )}

      {/* GAME GRID */}
      {!loading && !error && games.length > 0 && (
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
                className={`favorite-button ${
                  isFavorite(game.id)
                    ? "favorite-button--active"
                    : ""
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

      {/* LOAD MORE */}
      {hasMore && !loading && !error && games.length > 0 && (
        <div className="discover-load-more">
          {loadingMore ? (
            <Loader text="LOADING MORE GAMES" />
          ) : (
            <button
              type="button"
              onClick={() => fetchGames(page + 1)}
            >
              Load More Games
            </button>
          )}
        </div>
      )}
    </section>
  );
}

export default Discover;
