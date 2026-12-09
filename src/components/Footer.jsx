
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top-line"></div>

      <div className="footer__container">
        <div className="footer__main">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              PIXEL<span>VAULT</span>
            </Link>

            <p>
              Your next adventure starts here. Discover new worlds,
              explore amazing games, and build your ultimate collection.
            </p>
          </div>

          <div className="footer__links">
            <div className="footer__column">
              <h3>EXPLORE</h3>
              <Link to="/discover">Discover Games</Link>
              <Link to="/popular">Popular Games</Link>
              <Link to="/discover">Browse Genres</Link>
            </div>

            <div className="footer__column">
              <h3>YOUR LIBRARY</h3>
              <Link to="/favorites">My Favorites</Link>
              <Link to="/favorites">My Collection</Link>
            </div>

            <div className="footer__column">
              <h3>PIXEL VAULT</h3>
              <Link to="/">Home</Link>
              <Link to="/discover">Explore</Link>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {new Date().getFullYear()} PIXEL VAULT. All rights reserved.
          </p>

          <p className="footer__credit">
            Game data provided by{" "}
            <a
              href="https://rawg.io/"
              target="_blank"
              rel="noreferrer"
            >
              RAWG
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
