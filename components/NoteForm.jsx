import { useState, useEffect } from "react";
import API from "../services/api";

const NoteForm = ({
  onNoteAdded,
  selectedNote,
  onNoteUpdated,
}) => {
  const [note, setNote] = useState({
    title: "",
    subject: "",
    content: "",
  });

  useEffect(() => {
  if (selectedNote) {
    setNote(selectedNote);
  }
}, [selectedNote]);

  const handleChange = (e) => {
    setNote({
      ...note,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    if (selectedNote) {
      await API.put(`/${selectedNote._id}`, note);

      onNoteUpdated();

    } else {
      const res = await API.post("/", note);

      onNoteAdded(res.data);
    }

    setNote({
      title: "",
      subject: "",
      content: "",
    });

  } catch (err) {
    console.log(err);
    alert("Failed to save note");
  }
};

  return (
    <form
      className="card shadow p-4"
      onSubmit={handleSubmit}
    >
      <h2 className="text-center mb-4">
  {selectedNote ? "Edit Note" : "Add New Note"}
</h2>

      <input
        className="form-control mb-3"
        placeholder="Title"
        name="title"
        value={note.title}
        onChange={handleChange}
      />

      <input
        className="form-control mb-3"
        placeholder="Subject"
        name="subject"
        value={note.subject}
        onChange={handleChange}
      />

      <textarea
        className="form-control mb-3"
        rows="5"
        placeholder="Content"
        name="content"
        value={note.content}
        onChange={handleChange}
      ></textarea>

      <button className="btn btn-primary">
  {selectedNote ? "Update Note" : "Save Note"}
</button>
    </form>
  );
};

export default NoteForm;