import React from 'react';
import { Link } from 'react-router-dom';
import { showFormattedDate } from '../utils';

function NoteItem({ id, title, body, createdAt, archived, onDelete, onToggleArchive }) {
    return (
        <div className="note-item">
            <h3>
                <Link to={`/notes/${id}`}>{title}</Link>
            </h3>
            <p>{showFormattedDate(createdAt)}</p>
            <p>{body}</p>

            <button onClick={() => onDelete(id)}>Hapus</button>
            <button onClick={() => onToggleArchive(id)}>
                {archived ? 'Batal Arsip' : 'Arsipkan'}
            </button>
        </div>
    );
}

export default NoteItem;