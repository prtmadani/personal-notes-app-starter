import React from 'react';
import { useNavigate } from 'react-router-dom';
import NoteForm from '../components/NoteForm';

function AddPage({ setNotes }) {
    const navigate = useNavigate();

    function addNoteHandler({ title, body }) {
        setNotes(prev => [
            ...prev,
            {
                id: `notes-${+new Date()}`,
                title,
                body,
                createdAt: new Date().toISOString(),
                archived: false,
            }
        ]);

        navigate('/');
    }

    return (
        <div>
            <h2>Tambah Catatan</h2>
            <NoteForm onAddNote={addNoteHandler} />
        </div>
    );
}

export default AddPage;