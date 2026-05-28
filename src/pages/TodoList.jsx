import { useState } from "react";

export default function TodoList() {
  const [tareas, setTareas] = useState([]);
  const [nuevaTarea, setNuevaTarea] = useState([]);

  const agregarTarea = (e) => {
    e.preventDefault();
    if (!nuevaTarea.trim()) return;

    const tarea = {
      id: Date.now(),
      texto: nuevaTarea,
      completada: false,
    };
    setTareas([...tareas, tarea]);
    setNuevaTarea("");
  };

  const toggleCompletada = (id) => {
    setTareas(
      tareas.map((t) =>
        t.id === id ? { ...t, completada: !t.completada } : t,
      ),
    );
  };
  const eliminarTarea = (id) => {
    setTareas(tareas.filter((t) => t.id !== id));
  };
  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
      <h2>Lista de Tareas</h2>
      <form
        onSubmit={agregarTarea}
        style={{ display: "flex", gap: "10px", marginBottom: "20px" }}
      >
        <input
          type="text"
          placeholder="Nueva Tarea..."
          value={nuevaTarea}
          onChange={(e) => setNuevaTarea(e.target.value)}
          style={{ flex: 1, padding: "8px" }}
        />
        <button
          type="submit"
          style={{ padding: "8px 12px", cursor: "pointer" }}
        >
          Agregar
        </button>
      </form>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {tareas.map((tarea) => (
          <li
            key={tarea.id}
            style={{
              display: "flex",
              justifyContent: "between",
              alignItems: "center",
              padding: "8px",
              borderBottom: "1px solid #eee",
              gap: "10px",
            }}
          >
            <span
              onClick={() => toggleCompletada(tarea.id)}
              style={{
                flex: 1,
                cursor: "pointer",
                textDecoration: tarea.completada ? "line-through" : "none",
                color: tarea.completada ? "gray" : "black",
              }}
            >
              {tarea.texto}
            </span>
            <button
              onClick={() => eliminarTarea(tarea.id)}
              style={{
                backgroundColor: "#ff4d4d",
                color: "white",
                border: "none",
                padding: "4px 8px",
                cursor: "pointer",
                borderRadius: "4px",
              }}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
