import React from "react";
import "./PokemonCard.css";

function PokemonCard({ pokemon }) {
  return (
    <div className="card">

      {/* Pokemon Image */}
      <img
        src={
          pokemon.sprites.other["official-artwork"]
            .front_default
        }
        alt={pokemon.name}
        className="pokemon-image"
      />

      {/* Pokemon Name */}
      <h2 className="pokemon-name">
        {pokemon.name.charAt(0).toUpperCase() +
          pokemon.name.slice(1)}
      </h2>

      {/* Pokemon Types */}
      <div className="types">
        {pokemon.types.map((type) => (
          <span
            className="type"
            key={type.type.name}
          >
            {type.type.name}
          </span>
        ))}
      </div>

      {/* Details */}
      <div className="details">

        <p>
          <span>Height:</span> {pokemon.height}
        </p>

        <p>
          <span>Weight:</span> {pokemon.weight}
        </p>

        <p>
          <span>Base Exp:</span>{" "}
          {pokemon.base_experience}
        </p>

      </div>

      {/* Stats */}
      <div className="stats">
        {pokemon.stats.map((stat) => (
          <div key={stat.stat.name}>

            <p className="stat-name">
              {stat.stat.name}:{" "}
              {stat.base_stat}
            </p>

            <div className="progress-bar">
              <div
                className="progress"
                style={{
                  width: `${stat.base_stat}%`,
                }}
              ></div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default PokemonCard;