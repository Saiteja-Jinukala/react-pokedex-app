import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import PokemonCard from "../components/PokemonCard";
import "./Fire.css";

function Fire() {
  const [pokemonData, setPokemonData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFirePokemon() {
      try {
        const response = await fetch(
          "https://pokeapi.co/api/v2/type/electric"
        );

        const data = await response.json();

        const firstTwenty = data.pokemon.slice(0, 20);

        const detailedPokemon = await Promise.all(
          firstTwenty.map(async (p) => {
            const res = await fetch(p.pokemon.url);
            return await res.json();
          })
        );

        setPokemonData(detailedPokemon);
        setLoading(false);

      } catch (error) {
        console.log(error);
      }
    }

    fetchFirePokemon();
  }, []);

  return (
    <div className="fire-container">

      <Navbar />

      <h1 className="type-heading">
        ⚡ Electric Pokémon
      </h1>

      {loading ? (
        <h1 className="loading">Loading...</h1>
      ) : (
        <div className="pokemon-grid">
          {pokemonData.map((pokemon) => (
            <PokemonCard
              key={pokemon.id}
              pokemon={pokemon}
            />
          ))}
        </div>
      )}

    </div>
  );
}

export default Fire;