import { useEffect, useState } from "react";
import "./All.css";
import Navbar from "./Navbar";
import PokemonCard from "./PokemonCard";

function All() {
  const [pokemonData, setPokemonData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    async function fetchPokemon() {
      try {
        // First API Call
        const response = await fetch(
          "https://pokeapi.co/api/v2/pokemon?limit=20"
        );

        const data = await response.json();

        // Fetch Details for Each Pokemon
        const detailedPokemon = await Promise.all(
          data.results.map(async (pokemon) => {
            const res = await fetch(pokemon.url);
            return await res.json();
          })
        );

        setPokemonData(detailedPokemon);
        setLoading(false);
      } catch (error) {
        console.log(error);
      }
    }

    fetchPokemon();
  }, []);

  // Search Filter
  const filteredPokemon = pokemonData.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">

      {/* Navbar Component */}
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      {/* Loading */}
      {loading ? (
        <h1 className="loading">Loading...</h1>
      ) : (
        <div className="pokemon-grid">
          {filteredPokemon.map((pokemon) => (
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

export default All;