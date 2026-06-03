import { supabase } from "../lib/supabase";

export const getEmpleados = async () => {
  const { data, error } = await supabase
    .from("empleados")
    .select(`
      *,
      departamentos(nombre)
    `);

  if (error) throw error;

  return data;
};

export const createEmpleado = async (empleado:any) => {
  const { error } = await supabase
    .from("empleados")
    .insert([empleado]);

  if (error) throw error;
};

export const deleteEmpleado = async (id:string) => {
  const { error } = await supabase
    .from("empleados")
    .delete()
    .eq("id", id);

  if (error) throw error;
};