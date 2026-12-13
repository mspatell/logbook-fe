import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createNote } from '../services/notes';
import '../styles/CreateNote.css';

const CreateNote = () => {
  const [form, setForm] = useState({ content: '', author: '' });
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createNote({ ...form, noteId: crypto.randomUUID() });
      navigate('/');
    } catch {
      setError('Failed to create note');
    }
  };

  return (
    <div className="form-container">
      <form className="create-note-form" onSubmit={handleSubmit}>
        <h1>New Log Entry</h1>
        <input name="content" type="text" value={form.content} onChange={handleChange} placeholder="Content" className="form-input" required />
        <input name="author" type="text" value={form.author} onChange={handleChange} placeholder="Author" className="form-input" required />
        <button type="submit" className="submit-button">Create</button>
        <button type="button" className="submit-button" style={{ backgroundColor: '#6c757d' }} onClick={() => navigate('/')}>Cancel</button>
        {error && <p className="error-message">{error}</p>}
      </form>
    </div>
  );
};

export default CreateNote;
