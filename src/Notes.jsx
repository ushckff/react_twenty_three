import React, { useId, useState } from "react";

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [note, setNote] = useState("");
  const noteId = useId();
  function handleSubmit(e) {
    e.preventDefault();
    setNotes([...notes, note]);
    setNote("");
  }
  function handleChange(e) {
    setNote(e.target.value);
  }
  function handleRemove(i) {
    setNotes(notes.filter((note, index) => index !== i));
  }
  return (
    <div>
      <form type="submit" onSubmit={handleSubmit}>
        <label htmlFor={noteId}>Введите заметку</label>
        <input type="text" id={noteId} onChange={handleChange} value={note} />
      </form>
      <ul>
        {notes.map((note, index) => (
          <li key={index}>
            {note}
            <button onClick={() => handleRemove(index)}>Удалить</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Notes;
