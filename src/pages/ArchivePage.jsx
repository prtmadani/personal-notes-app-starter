import React from 'react';
import NoteList from '../components/NoteList';
import { Link } from 'react-router-dom';

function ArchivePage({ notes, onDelete, onToggleArchive }) {
    const archivedNotes = notes.filter(note => note.archived);

    return (
        <div>
            <h2>Arsip Catatan</h2>

            <Link to="/">Kembali</Link>

            {archivedNotes.length === 0 ? (
                <p>Arsip kosong</p>
            ) : (
                <NoteList
                    notes={archivedNotes}
                    onDelete={onDelete}
                    onToggleArchive={onToggleArchive}
                />
            )}
        </div>
    );
}

export default ArchivePage;