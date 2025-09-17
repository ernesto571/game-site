const BASE_URL = 'https://api.rawg.io/api/games';
const API_KEY = import.meta.env.VITE_RAWG_API_KEY;

export const searchGamesByKeyword = async (query) => {
  try {
    const response = await fetch(
      `${BASE_URL}?key=${API_KEY}&search=${encodeURIComponent(query)}&page_size=40`
    );
    const data = await response.json();
    console.log(data.results);
    return data.results || [];
  } catch (error) {
    console.error("🔍 Error searching games:", error);
    throw error;
  }
};

export const getPopularGames = async () => {
  try {
    const response = await fetch(`${BASE_URL}?key=${API_KEY}&ordering=-rating&page_size=25`);
    const data = await response.json();
    console.log(data.results); // still okay to keep for debugging
    return data.results; // ✅ FIXED: now it returns the actual game array
  } catch (error) {
    console.error("Error fetching popular games:", error);
    return []; // ✅ optional safe fallback so calling code doesn't crash
  }
};

export const getGamesByGenre = async (genre, page = 1) => {
  try {
    const response = await fetch(
      `${BASE_URL}?key=${API_KEY}&genres=${genre}&page=${page}&page_size=15`
    );
    const data = await response.json();
    console.log(data.results);
    return data.results;
  } catch (error) {
    console.error(`Error fetching ${genre} games:`, error);
    return [];
  }
};

export const getGameDetails = async (gameId) => {
  try {
    const url = `${BASE_URL}/${gameId}?key=${API_KEY}`;
    const res = await fetch(url);
    console.log("🔗 Request URL:", url);
    console.log("📄 Status:", res.status);
    
    if (!res.ok) {
      throw new Error("Failed to fetch game details");
    }
    
    const data = await res.json();
    console.log("✅ Game Details Response:", data);
    return data;
  } catch (error) {
    console.error("❌ Error fetching game details:", error);
    return null;
  }
};