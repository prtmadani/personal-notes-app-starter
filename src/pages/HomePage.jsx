import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import NoteList from '../components/NoteList';

function HomePage({ notes, onDelete, onToggleArchive }) {
    const [searchParams, setSearchParams] = useSearchParams();
    const keyword = searchParams.get('q') || '';

    const activeNotes = notes.filter(note => !note.archived);

    const filteredNotes = activeNotes.filter(note =>
        note.title.toLowerCase().includes(keyword.toLowerCase())
    );

    function handleSearch(e) {
        setSearchParams({ q: e.target.value });
    }

    return (
        <div>
            <h2>Daftar Catatan</h2>

            <Link to="/notes/new">Tambah Catatan</Link> |{' '}
            <Link to="/archives">Lihat Arsip</Link>

            <br /><br />

            <input
                type="text"
                placeholder="Cari catatan..."
                value={keyword}
                onChange={handleSearch}
            />

            {filteredNotes.length === 0 ? (
                <p>Tidak ada catatan</p>
            ) : (
                <NoteList
                    notes={filteredNotes}
                    onDelete={onDelete}
                    onToggleArchive={onToggleArchive}
                />
            )}
        </div>
    );
}

export default HomePage;