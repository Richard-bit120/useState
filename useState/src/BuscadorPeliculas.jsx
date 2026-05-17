import { useState } from "react";

export default function BuscadorPeliculas() {
  const [busqueda, setBusqueda] = useState("");

  const peliculas = [
    "Batman",
    "Spider-Man",
    "Interstellar",
    "Avatar",
    "Titanic",
    "The Matrix",
    "Joker",
  ];

  const peliculasFiltradas = peliculas.filter((pelicula) =>
    pelicula.toLowerCase().includes(busqueda.toLowerCase()),
  );

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
      <h2> Buscador de Peliculas </h2>

      <input
        type="text"
        placeholder="Buscar pelicula..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        style={{ width: "100%", padding: "8px", marginBottom: "15px" }}
      />
      {peliculasFiltradas.length === 0 ? (
        <p style={{ color: "gray" }}> Sin Resultados </p>
      ) : (
        <ul>
          {peliculasFiltradas.map((pelicula, index) => (
            <li key={index} style={{ padding: "5px 0" }}>
              {pelicula}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
