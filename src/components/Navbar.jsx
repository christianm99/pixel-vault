
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  function handleSearch(event) {
    event.preventDefault();

    const query = search.trim();

    if (!query) return;

    setSearch("");

    navigate(`/discover?search=${encodeURIComponent(query)}`);
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar__logo">
        PIXEL<span>VAULT</span>
      </Link>

      <div className="navbar__links">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? "navbar__link navbar__link--active" : "navbar__link"
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/discover"
          className={({ isActive }) =>
            isActive ? "navbar__link navbar__link--active" : "navbar__link"
          }
        >
          Discover
        </NavLink>

        <NavLink
          to="/popular"
          className={({ isActive }) =>
            isActive ? "navbar__link navbar__link--active" : "navbar__link"
          }
        >
          Popular
        </NavLink>

        <NavLink
          to="/favorites"
          className={({ isActive }) =>
            isActive ? "navbar__link navbar__link--active" : "navbar__link"
          }
        >
          Favorites
        </NavLink>
      </div>

      <form className="navbar__search" onSubmit={handleSearch}>
        <span aria-hidden="true">⌕</span>

        <input
          type="text"
          placeholder="Search games..."
          aria-label="Search games"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        {search && (
          <button
            type="button"
            className="navbar__search-clear"
            onClick={() => setSearch("")}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </form>
    </nav>
  );
}

export default Navbar;
