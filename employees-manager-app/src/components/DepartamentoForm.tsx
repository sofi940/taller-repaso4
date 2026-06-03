import { useState } from "react";

interface Props {
  onSave: (data:any)=>void;
}

function DepartamentoForm({ onSave }: Props) {

  const [nombre, setNombre] = useState("");
  const [ubicacion, setUbicacion] = useState("");

  const handleSubmit = (e:any) => {
    e.preventDefault();

    onSave({
      nombre,
      ubicacion
    });

    setNombre("");
    setUbicacion("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Nombre"
        value={nombre}
        onChange={(e)=>setNombre(e.target.value)}
      />

      <input
        placeholder="Ubicación"
        value={ubicacion}
        onChange={(e)=>setUbicacion(e.target.value)}
      />

      <button>Guardar</button>
    </form>
  );
}

export default DepartamentoForm;