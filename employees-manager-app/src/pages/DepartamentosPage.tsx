import { useEffect, useState } from "react";
import DepartamentoForm from "../components/DepartamentoForm";
import {
  getDepartamentos,
  createDepartamento,
  deleteDepartamento
} from "../services/departamentoService";

function DepartamentosPage() {

  const [departamentos,setDepartamentos] = useState<any[]>([]);

  const cargar = async ()=>{
    const data = await getDepartamentos();
    setDepartamentos(data || []);
  };

  useEffect(()=>{
    cargar();
  },[]);

  const guardar = async (dep:any)=>{
    await createDepartamento(dep);
    cargar();
  };

  const eliminar = async(id:string)=>{
    await deleteDepartamento(id);
    cargar();
  };

  return (
    <>
      <h2>Departamentos</h2>

      <DepartamentoForm onSave={guardar} />

      {departamentos.map((d)=>(
        <div key={d.id} className="card">
          <p>{d.nombre}</p>
          <p>{d.ubicacion}</p>

          <button onClick={()=>eliminar(d.id)}>
            Eliminar
          </button>
        </div>
      ))}
    </>
  );
}

export default DepartamentosPage;