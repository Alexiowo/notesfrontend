import axios from "axios";
import type { Note } from "../types/note";

const API = "/notes";

export const getNotes = async (): Promise<Note[]> => {
  const response = await axios.get(API);
  return response.data.data;
};

export const createNote = async (title: string, content: string): Promise<Note> => {
  const response = await axios.post(API, {
    title,
    content,
  });

  return response.data.data;
};

export const deleteNote = async (id: string): Promise<void> => {
  await axios.delete(`${API}/${id}`);
};