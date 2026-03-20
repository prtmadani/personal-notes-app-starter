import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import HomePage from './pages/HomePage';
import DetailPage from './pages/DetailPage';
import AddPage from './pages/AddPage';
import ArchivePage from './pages/ArchivePage';
import NotFoundPage from './pages/NotFoundPage';

import { getAllNotes } from './utils/local-data';

function App() {
  const [notes, setNotes] = useState(getAllNotes());

  function deleteNote(id) {
    setNotes(prev => prev.filter(note => note.id !== id));
  }

  function toggleArchive(id) {
    setNotes(prev =>
      prev.map(note =>
        note.id === id
          ? { ...note, archived: !note.archived }
          : note
      )
    );
  }

  return (
    <BrowserRouter>
      <div className="app-container">
        <h1>Aplikasi Catatan</h1>

        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                notes={notes}
                onDelete={deleteNote}
                onToggleArchive={toggleArchive}
              />
            }
          />

          <Route
            path="/notes/new"
            element={<AddPage setNotes={setNotes} />}
          />

          <Route
            path="/notes/:id"
            element={
              <DetailPage
                notes={notes}
                onDelete={deleteNote}
                onToggleArchive={toggleArchive}
              />
            }
          />

          <Route
            path="/archives"
            element={
              <ArchivePage
                notes={notes}
                onDelete={deleteNote}
                onToggleArchive={toggleArchive}
              />
            }
          />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;