import React from "react";

function Editor({ title, content, setTitle, setContent, onSave }) {
  return (
    <div className="editor">
      <input
        type="text"
        placeholder="Note Title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="title-input"
      />

      <textarea
        placeholder="Write your markdown here..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      ></textarea>

      <button className="save-btn" onClick={onSave}>
        Save
      </button>
    </div>
  );
}

export default Editor;