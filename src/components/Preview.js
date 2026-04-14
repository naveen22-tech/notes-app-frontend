import React from "react";
import ReactMarkdown from "react-markdown";

function Preview({ content }) {
  return (
    <div className="preview">
      <h2>Preview</h2>
      <div className="markdown">
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
    </div>
  );
}

export default Preview;