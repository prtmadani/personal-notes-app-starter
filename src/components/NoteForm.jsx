import React, { useState } from 'react';

function NoteForm({ onAddNote }) {
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');

    function handleSubmit(e) {
        e.preventDefault();

        onAddNote({
            title,
            body,
        });

        setTitle('');
        setBody('');
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Judul catatan..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
                placeholder="Isi catatan..."
                value={body}
                onChange={(e) => setBody(e.target.value)}
            />

            <button type="submit">Tambah Catatan</button>
        </form>
    );
}

export default NoteForm;