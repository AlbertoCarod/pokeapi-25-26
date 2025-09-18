const express = require('express');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;

// Helper to fetch list of Pokemon (paginated) and expand details
async function fetchPokemons(limit = 100, offset = 0) {
  const url = `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`;
  const res = await axios.get(url);
  const results = res.data.results || [];

  // Map to minimal objects with name and url
  return results.map(p => ({ name: p.name, url: p.url }));
}

// Endpoint: GET /pokemons?name=partialName&limit=100&offset=0
app.get('/pokemons', async (req, res) => {
  try {
    const { name = '', limit = '100', offset = '0' } = req.query;
    const limitNum = Math.min(1000, parseInt(limit, 10) || 100);
    const offsetNum = Math.max(0, parseInt(offset, 10) || 0);

    // For simplicity fetch up to `limit` records from API (PokeAPI supports up to ~100000 but we cap)
    const pokemons = await fetchPokemons(limitNum, offsetNum);

    const filtered = name
      ? pokemons.filter(p => p.name.toLowerCase().includes(String(name).toLowerCase()))
      : pokemons;

    res.json({ count: filtered.length, results: filtered });
  } catch (err) {
    console.error(err && err.message ? err.message : err);
    res.status(500).json({ error: 'Error fetching pokemons' });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
