import client from './client';

export const createNote = async (note) => {
  const { data } = await client.post('/note', note);
  return data;
};

export const getNotes = async () => {
  const { data } = await client.get('/notes');
  return data.data;
};

export const getNote = async (id) => {
  const { data } = await client.get(`/note/${id}`);
  return data;
};

export const updateNote = async (id, note) => {
  const { data } = await client.put(`/note/${id}`, note);
  return data;
};

export const deleteNote = async (id) => {
  const { data } = await client.delete(`/note/${id}`);
  return data;
};

export const updateNoteStrikeThrough = async (id, strikethrough) => {
  const { data } = await client.put(`/note/${id}`, { strikethrough });
  return data;
};
