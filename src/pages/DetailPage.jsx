import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function DetailPage({ notes, onDelete, onToggleArchive }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const note = notes.find(n => n.id === id);

  if (!note) {
    return <p>Catatan tidak ditemukan</p>;
  }

  return (
    <div>
      <h2>{note.title}</h2>
      <p>{note.body}</p>

      <button onClick={() => {
        onDelete(id);
        navigate('/');
      }}>
        Hapus
      </button>

      <button onClick={() => onToggleArchive(id)}>
        {note.archived ? 'Batal Arsip' : 'Arsipkan'}
      </button>
    </div>
  );
}

export default DetailPage;