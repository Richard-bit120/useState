import { useState } from "react";
import BuscadorPeliculas from "./BuscadorPeliculas";
import TodoList from "./TodoList";

export default function App() {
  const [vista, setVista] = useState("peliculas");

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        textAlign: "center",
        marginTop: "20px",
      }}
    >
      <h1>Trabajo Practico - React useState</h1>

      <div style={{ marginBottom: "30px" }}>
        <button
          onClick={() => setVista("peliculas")}
          style={{
            padding: "10px 20px",
            marginRight: "10px",
            backgroundColor: vista === "peliculas" ? "#007bff" : "#ccc",
            color: "white",
            border: "none",
            cursor: "pointer",
            borderRadius: "4px",
          }}
        >
          Ver Buscador de Peliculas
        </button>
        <button
          onClick={() => setVista("todo")}
          style={{
            padding: "10px 20px",
            backgroundColor: vista === "todo" ? "#007bff" : "#ccc",
            color: "white",
            border: "none",
            cursor: "pointer",
            borderRadius: "4px",
          }}
        >
          Ver Lista de Tareas
        </button>
      </div>

      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "8px",
          display: "inline-block",
          minWidth: "450px",
        }}
      >
        {vista === "peliculas" ? <BuscadorPeliculas /> : <TodoList />}
      </div>
    </div>
  );
}
