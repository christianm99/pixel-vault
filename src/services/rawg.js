
const API_KEY = import.meta.env.VITE_RAWG_API_KEY;

const BASE_URL = "https://api.rawg.io/api";

// Games we don't want appearing in Pixel Vault
const BLOCKED_TERMS = [
  "hentai",
  "waifu",
  "adult",
  "erotic",
  "porn",
];

// Check whether a game is appropriate for Pixel Vault
function isSchoolFriendly(game) {
  const gameName = (game.name || "").toLowerCase();

  const gameTags = (game.tags || []).map((tag) =>
    (tag.name || "").toLowerCase()
  );

  const searchableContent = [gameName, ...gameTags];

  return !BLOCKED_TERMS.some((term) =>
    searchableContent.some((content) => content.includes(term))
  );
}

// Reusable function for making RAWG API requests
async function rawgFetch(endpoint, params = {}) {
  if (!API_KEY) {
    throw new Error("RAWG API key is missing. Check your .env file.");
  }

  // Remove empty or undefined parameters
  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(
      ([, value]) =>
        value !== undefined &&
        value !== null &&
        value !== ""
    )
  );

  const queryParams = new URLSearchParams({
    key: API_KEY,
    ...cleanParams,
  });

  const response = await fetch(
    `${BASE_URL}${endpoint}?${queryParams}`
  );

  if (!response.ok) {
    throw new Error(`RAWG API error: ${response.status}`);
  }

  return response.json();
}

// Get a list of games
export async function getGames(params = {}) {
  const data = await rawgFetch("/games", {
    page_size: 20,
    ordering: "-rating",
    ...params,
  });

  return {
    ...data,
    results: (data.results || []).filter(isSchoolFriendly),
  };
}

// Get individual game information
export function getGameDetails(id) {
  return rawgFetch(`/games/${id}`);
}

// Get game screenshots
export function getGameScreenshots(id) {
  return rawgFetch(`/games/${id}/screenshots`);
}

// Get game trailers
export function getGameTrailers(id) {
  return rawgFetch(`/games/${id}/movies`);
}

// Search for games
export async function searchGames(query) {
  const data = await rawgFetch("/games", {
    search: query,
    page_size: 20,
  });

  return {
    ...data,
    results: (data.results || []).filter(isSchoolFriendly),
  };
}

// Get our hand-picked featured games
export async function getFeaturedGames() {
  const featuredTitles = [
    "Cyberpunk 2077",
    "Elden Ring",
    "Forza Horizon 5",
    "Red Dead Redemption 2",
    "Hades",
    "Stardew Valley",
  ];

  const results = await Promise.all(
    featuredTitles.map(async (title) => {
      const data = await rawgFetch("/games", {
        search: title,
        search_precise: true,
        page_size: 5,
      });

      const normalize = (name) =>
        name.toLowerCase().replace(/[^a-z0-9]/g, "");

      return (
        data.results.find(
          (game) => normalize(game.name) === normalize(title)
        ) || null
      );
    })
  );

  return results.filter(Boolean);
}

/* ==============================
   CURATED GAME COLLECTIONS
============================== */

export async function getGamesByTitles(titles) {
  const results = await Promise.all(
    titles.map(async (title) => {
      try {
        const data = await rawgFetch("/games", {
          search: title,
          search_precise: true,
          page_size: 5,
        });

        const normalize = (name) =>
          name.toLowerCase().replace(/[^a-z0-9]/g, "");

        const matchingGame = data.results.find(
          (game) =>
            normalize(game.name) === normalize(title)
        );

        return matchingGame && isSchoolFriendly(matchingGame)
          ? matchingGame
          : null;
      } catch (error) {
        console.error(`Could not load ${title}:`, error);
        return null;
      }
    })
  );

  return results.filter(Boolean);
}
