// Manejador de peticiones
const URL = "http://127.0.0.1:6969"

// servicio 1: Peticion para consultar todo
export const obtenerEstudiantes= async() => {
    const respuesta = await fetch(`${URL}/consultatodo`);   //estamos diciendo que va a haber una respuesta que puede tardar un rato y en cuanto lo tenga lo manda
    if(!respuesta.ok){
        throw new Error("No se contesto la cosulta");
    }
    return await respuesta.json();
}

// servicio 2: Peticion para guardar al alumno
export const agregarEstudiante= async(nombre,carrera) => {
    const formData = new FormData();
    formData.append("txtNombre",nombre);
    formData.append("txtCarrera",carrera);

    const respuesta = await fetch(`${URL}/guardarAlumno`,{method:"POST", body:formData});  
    if(!respuesta.ok){
        throw new Error("No se contesto el INSERT");
    }
    return await respuesta.json();
}

// servicio 3: Peticion para eliminar al alumno
export const eliminarEstudiante= async(id) => {
    const respuesta = await fetch(`${URL}/eliminarAlumno/${id}`,{method:"PUT"});  
    if(!respuesta.ok){
        throw new Error("No se contesto el Delete");
    }
    return await respuesta.json();
}
