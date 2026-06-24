import React from "react";
import { useStore } from "../store/useStore";

const NotesWidget = () => {
  const notes = useStore((state) => state.notes);
  const setNotes = useStore((state) => state.setNotes);

  const handleNotesChange = (e) => {
    setNotes(e.target.value);
  };

  return (
    <div className="widget-notes">
      <div className="notes-header">All notes</div>
      <textarea
        className="notes-textarea"
        placeholder="This is how I am going to learn MERN Stack in next 3 months..."
        value={notes}
        onChange={handleNotesChange}
      />
    </div>
  );
};

export default NotesWidget;
