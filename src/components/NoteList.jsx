import React from 'react';
import NoteItem from './NoteItem';

function NoteList({ notes, onDelete, onToggleArchive }) {
    return (
        <div>
            {notes.map(note => (
                <NoteItem
                    key={note.id}
                    {...note}
                    onDelete={onDelete}
                    onToggleArchive={onToggleArchive}
                />
            ))}
        </div>
    );
}

export default NoteList;