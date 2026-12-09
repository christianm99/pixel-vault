
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  getGameDetails,
  getGameScreenshots,
  getGameTrailers,
} from "../services/rawg";
import Loader from "../components/Loader";

function GameDetails() {
  const { id } = useParams();

  const [game, setGame] = useState(null);
  const [screenshots, setScreenshots] = useState([]);
  const [trailers, setTrailers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadGame() {
      try {
        setLoading(true);
        setError("");

        const [gameData, screenshotData, trailerData] =
          await Promise.all([
            getGameDetails(id),
            getGameScreenshots(id),
            getGameTrailers(id),
          ]);

        setGame(gameData);
        setScreenshots(screenshotData.results || []);
        setTrailers(trailerData.results || []);
      } catch (error) {
        console.error("Failed to load game:", error);
        setError("Unable to load this game. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadGame();
  }, [id]);

  if (loading) {
    return <Loader text="LOADING GAME DETAILS" />;
  }

  if (error || !game) {
    return (
      <section className="page">
        <p className="error">{error || "Game not found."}</p>
        <Link to="/discover">Back to Discover</Link>
      </section>
    );
  }

  const trailer = trailers.find((item) => item.data?.max);

  return (
    <section className="game-details">
      <Link to="/discover" className="game-details__back">
        ← Back to Discover
      </Link>

      <div
        className="game-details__hero"
        style={{
          backgroundImage: `linear-gradient(to top, #0b0d0f, rgba(11, 13, 15, 0.25)), url(${game.background_image})`,
        }}
      >
        <div className="game-details__hero-content">
          <p className="eyebrow">PIXEL VAULT GAME PROFILE</p>
          <h1>{game.name}</h1>
          <p>
            ⭐ {game.rating || "N/A"} / 5
            {" • "}
            {game.released || "Release date unavailable"}
          </p>
        </div>
      </div>

      <div className="game-details__content">
        <div className="game-details__description">
          <h2>About This Game</h2>
          <p>
            {game.description_raw || "No description available."}
          </p>
        </div>

        <div className="game-details__info">
          <h2>Game Information</h2>

          <p>
            <strong>Genres:</strong>{" "}
            {game.genres?.map((genre) => genre.name).join(", ") || "N/A"}
          </p>

          <p>
            <strong>Developers:</strong>{" "}
            {game.developers?.map((dev) => dev.name).join(", ") || "N/A"}
          </p>

          <p>
            <strong>Publishers:</strong>{" "}
            {game.publishers?.map((publisher) => publisher.name).join(", ") || "N/A"}
          </p>

          <p>
            <strong>Platforms:</strong>{" "}
            {game.platforms
              ?.map((platform) => platform.platform.name)
              .join(", ") || "N/A"}
          </p>

          <p>
            <strong>Metacritic:</strong> {game.metacritic || "N/A"}
          </p>
        </div>

        {trailer && (
          <div className="game-details__trailers">
            <h2>Official Trailer</h2>
            <video controls poster={game.background_image}>
              <source src={trailer.data.max} type="video/mp4" />
              Your browser does not support video playback.
            </video>
          </div>
        )}

        {screenshots.length > 0 && (
          <div className="game-details__screenshots">
            <h2>Screenshots</h2>
            <div className="screenshots-grid">
              {screenshots.map((screenshot) => (
                <img
                  key={screenshot.id}
                  src={screenshot.image}
                  alt={`${game.name} screenshot`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default GameDetails;
