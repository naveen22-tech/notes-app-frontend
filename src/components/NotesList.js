import React from "react";

function NotesList({ notes, onSelect, onDelete }) {
  return (
    <div className="notes-list">
      <h2>Notes</h2>

      {notes.length === 0 && <p>No notes found</p>}

      {notes.map((note) => (
        <div
          key={note.id}
          className="note-item"
          onClick={() => onSelect(note)}
        >
          <h3>{note.title}</h3>

          <button
            className="delete-btn"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(note.id);
            }}
          >
            ❌
          </button>
        </div>
      ))}
    </div>
  );
}

export default NotesList;