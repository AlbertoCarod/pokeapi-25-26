# PokeAPI proxy

Pequeño servidor Express que consulta la PokeAPI y permite filtrar por nombre.

Instalación:

```powershell
npm install
```

Ejecutar:

```powershell
npm start
# o en desarrollo
npm run dev
```

Endpoints:

- `GET /pokemons` - devuelve lista de pokemons (por defecto `limit=100`, `offset=0`).
- `GET /pokemons?name=pika` - filtra por nombre que contenga `pika` (case-insensitive).
- `GET /pokemons?limit=200&offset=100` - paginación.

Ejemplo:

```powershell
curl "http://localhost:3000/pokemons?name=pikachu"
```
