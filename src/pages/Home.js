import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getNotes, deleteNote, updateNoteStrikeThrough } from '../services/notes';
import '../styles/NotesList.css';

const Home = () => {
  const [notes, setNotes] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => { fetchNotes(); }, []);

  const fetchNotes = async () => {
    try {
      const data = await getNotes();
      setNotes(Array.isArray(data) ? data : []);
      setError(null);
    } catch {
      setError('Error fetching notes. Please try again.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this entry?')) return;
    try {
      await deleteNote(id);
      fetchNotes();
    } catch {
      setError('Error deleting note. Please try again.');
    }
  };

  const handleStrikeThrough = async (id) => {
    try {
      const note = notes.find(n => n.noteId === id);
      const newStrikethrough = !note.strikethrough;
      setNotes(prev => prev.map(n => n.noteId === id ? { ...n, strikethrough: newStrikethrough } : n));
      await updateNoteStrikeThrough(id, newStrikethrough);
    } catch {
      setError('Error updating note. Please try again.');
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Logs</h1>
        <div>
          <button onClick={() => navigate('/create')} className="refresh-button" style={{ marginRight: 8 }}>+ New</button>
          <button onClick={fetchNotes} className="refresh-button">Refresh</button>
        </div>
      </header>
      {error && <p className="error">{error}</p>}
      <table className="notes-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Content</th>
            <th>Author</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {notes.length > 0 ? notes.map((note) => (
            <tr key={note.noteId} className={note.strikethrough ? 'strikethrough' : ''}>
              <td data-label="ID">{note.noteId}</td>
              <td data-label="Content">{note.content}</td>
              <td data-label="Author">{note.author}</td>
              <td data-label="Action">
                <button onClick={() => navigate(`/edit/${note.noteId}`)} className="edit-button">Edit</button>
                <button onClick={() => handleDelete(note.noteId)} className="delete-button">Delete</button>
                <button onClick={() => handleStrikeThrough(note.noteId)} className="strike-through-button">Strike</button>
              </td>
            </tr>
          )) : (
            <tr><td colSpan="4">No notes available.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Home;
