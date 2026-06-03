import { useEffect, useState } from "react";
import EmpleadoForm from "../components/EmpleadoForm";
import {
  getEmpleados,
  createEmpleado,
  deleteEmpleado
} from "../services/empleadoService";

import { getDepartamentos } from "../services/departamentoService";

function EmpleadosPage() {

  const [empleados,setEmpleados] = useState<any[]>([]);
  const [departamentos,setDepartamentos] = useState<any[]>([]);

  const cargar = async ()=>{

    const emp = await getEmpleados();
    const dep = await getDepartamentos();

    setEmpleados(emp || []);
    setDepartamentos(dep || []);
  };

  useEffect(()=>{
    cargar();
  },[]);

  const guardar = async(data:any)=>{
    await createEmpleado(data);
    cargar();
  };

  const eliminar = async(id:string)=>{
    await deleteEmpleado(id);
    cargar();
  };

  return (
    <>
      <h2>Empleados</h2>

      <EmpleadoForm
        departamentos={departamentos}
        onSave={guardar}
      />

      {empleados.map((e)=>(
        <div key={e.id} className="card">
          <p>{e.nombre}</p>
          <p>{e.puesto}</p>
          <p>${e.salario}</p>

          <button onClick={()=>eliminar(e.id)}>
            Eliminar
          </button>
        </div>
      ))}
    </>
  );
}

export default EmpleadosPage;