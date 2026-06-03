import { supabase } from "../lib/supabase";

export const getDepartamentos = async () => {
  const { data, error } = await supabase
    .from("departamentos")
    .select("*");

  if (error) throw error;

  return data;
};

export const createDepartamento = async (departamento:any) => {
  const { error } = await supabase
    .from("departamentos")
    .insert([departamento]);

  if (error) throw error;
};

export const deleteDepartamento = async (id:string) => {
  const { error } = await supabase
    .from("departamentos")
    .delete()
    .eq("id", id);

  if (error) throw error;
};