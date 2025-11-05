import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  useEffect(() => {
    setLoading(true);
    fetch("https://pokeapi.co/api/v2/pokemon?limit=1328")
      .then((res) => {
        console.log("Respuesta cruda:", res);
        return res.json();
      })
      .then((data) => {
        console.log("Lista de pokémones:", data);
        
        const promises = data.results.map((p) =>
          fetch(p.url).then((r) => r.json())
        );
        return Promise.all(promises);
      })
      .then((allPokemons) => {
        console.log("Detalles completos:", allPokemons);
        setPokemons(allPokemons);
      })
      .catch((err) => {
        console.error("❌ Error:", err);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <h1>PokeAPI</h1>

      {loading && <p>Cargando pokémones...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="pokemon-grid">
        {pokemons.map((p) => (
          <div key={p.id} className="pokemon-card">
            <img
              src={
                p.sprites.other["official-artwork"].front_default ||
                p.sprites.front_default
              }
              alt={p.name}
            />
            <h3>{p.name.charAt(0).toUpperCase() + p.name.slice(1)}</h3>
            <div className="types">
              {p.types.map((t) => (
                <span key={t.slot} className="type">
                  {t.type.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
