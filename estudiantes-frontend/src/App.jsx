import Estudiante from "./components/Estudiante";
import "./App.css";
import { useEffect, useState } from "react";
import { obtenerEstudiantes, agregarEstudiante, eliminarEstudiante } from "./services/estudiantesService";

export default function App() {
  const [estudiantes, setEstudiantes] = useState([]);
  const [error, setError] = useState("");
  const [nombre,setNombre] = useState("");
  const [carrera,setCarrera] = useState("");

  const cargaEstudiantes = async () => {
    try {
      const datos = await obtenerEstudiantes();
      setEstudiantes(datos);
    } catch (error) {
      console.error(error);
      setError("No se pudieron cargar los estudiantes.");
    }
  };

  useEffect(() => {
    cargaEstudiantes();
  }, []);

  //Manejador del envio al formulario 
  const handlerAgregar = async (e) => {
    e.preventDefault(); // le estamos diciendo que sera controlado como formulario de java Script
    if(!nombre.trim() || !carrera.trim()){
      alert("Completa nombre y carrera");
      return;
    }

    try{
      setError("");
      await agregarEstudiante(nombre,carrera)
      setNombre("")
      setCarrera("")
      await cargaEstudiantes();
    }catch(error){
      console.error(error)
      setError("No se pudo agregar el estudiante. Verifica los datos y que el backend esté disponible.");
    }

  }

  //Manejar eliminar
  const handlerEliminar = async(estudiante) => {
    const confirmar = window.confirm(`Estas seguro de eliminar a: ${estudiante.nombre}`)
    if(!confirmar) return;

    try{
      await eliminarEstudiante(estudiante.id);
      cargaEstudiantes();
    } catch(error){
      consola.error(error)
    }
  }

  return (
    <main className="contenedor">
      <h1>Listado de estudiantes</h1>
      <form onSubmit={handlerAgregar}>
        <input type="text" placeholder="Escribe nombre" value={nombre} onChange={(e) => setNombre(e.target.value)}/>
        <input type="text" placeholder="Escribe carrera" value={carrera} onChange={(e) => setCarrera(e.target.value)} />
        <button type="submit">Agregar</button>
      </form>

      <h2>Estudiantes resgistrados</h2>
      {error && <p role="alert">{error}</p>}
      <ul>
        {estudiantes.map((estudiante) => (
          <Estudiante
            key={estudiante.id}
            estudiante={estudiante}
            onEliminar={handlerEliminar}
          />
        ))}
      </ul>

      <p>Total de estudiantes: {estudiantes.length}</p>
    </main>
  );
}