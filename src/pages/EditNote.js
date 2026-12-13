import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getNote, updateNote } from '../services/notes';
import '../styles/CreateNote.css';

const EditNote = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ content: '', author: '' });
  const [error, setError] = useState(null);

  useEffect(() => {
    getNote(id)
      .then(note => setForm({ content: note.content || '', author: note.author || '' }))
      .catch(() => setError('Failed to fetch note details'));
  }, [id]);

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateNote(id, form);
      navigate('/');
    } catch {
      setError('Failed to update note');
    }
  };

  return (
    <div className="form-container">
      <form className="create-note-form" onSubmit={handleSubmit}>
        <h1>Edit Log Entry</h1>
        <input name="content" type="text" value={form.content} onChange={handleChange} placeholder="Content" className="form-input" required />
        <input name="author" type="text" value={form.author} onChange={handleChange} placeholder="Author" className="form-input" required />
        <button type="submit" className="submit-button">Update</button>
        <button type="button" className="submit-button" style={{ backgroundColor: '#6c757d' }} onClick={() => navigate('/')}>Cancel</button>
        {error && <p className="error-message">{error}</p>}
      </form>
    </div>
  );
};

export default EditNote;
