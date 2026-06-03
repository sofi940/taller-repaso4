import { useState } from "react";

function EmpleadoForm({ departamentos, onSave }: any) {

  const [nombre,setNombre] = useState("");
  const [puesto,setPuesto] = useState("");
  const [salario,setSalario] = useState("");
  const [departamento,setDepartamento] = useState("");

  const handleSubmit = (e:any)=>{
    e.preventDefault();

    onSave({
      nombre,
      puesto,
      salario:Number(salario),
      departamento_id:departamento
    });

    setNombre("");
    setPuesto("");
    setSalario("");
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        placeholder="Nombre"
        value={nombre}
        onChange={(e)=>setNombre(e.target.value)}
      />

      <input
        placeholder="Puesto"
        value={puesto}
        onChange={(e)=>setPuesto(e.target.value)}
      />

      <input
        type="number"
        placeholder="Salario"
        value={salario}
        onChange={(e)=>setSalario(e.target.value)}
      />

      <select
        value={departamento}
        onChange={(e)=>setDepartamento(e.target.value)}
      >
        <option value="">Seleccione</option>

        {departamentos.map((d:any)=>(
          <option key={d.id} value={d.id}>
            {d.nombre}
          </option>
        ))}
      </select>

      <button>Guardar</button>

    </form>
  );
}

export default EmpleadoForm;