import { supabase } from "./supabase";

export const getNotes = async () => {
  const { data, error } = await supabase
    .from("notes")
    .select("*")
    .order("created_at", { ascending: false });

  return { data, error };
};

export const createNote = async (title, content) => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return await supabase.from("notes").insert([
    {
      user_id: user.id,
      title,
      content,
    },
  ]);
};

export const updateNote = async (
  id,
  title,
  content
) => {
  return await supabase
    .from("notes")
    .update({
      title,
      content,
      updated_at: new Date(),
    })
    .eq("id", id);
};

export const deleteNote = async (id) => {
  return await supabase
    .from("notes")
    .delete()
    .eq("id", id);
};