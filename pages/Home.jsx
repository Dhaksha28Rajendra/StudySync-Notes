import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import NoteForm from "../components/NoteForm";
import NoteCard from "../components/NoteCard";
import API from "../services/api";

const Home = () => {
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);

  const fetchNotes = async () => {
    try {
      const res = await API.get("/");
      setNotes(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
  const loadNotes = async () => {
    await fetchNotes();
  };

  loadNotes();
}, []);

  const addNote = (note) => {
    setNotes([note, ...notes]);
  };

  const editNote = (note) => {
  setSelectedNote(note);
};

const updateFinished = async () => {
  setSelectedNote(null);
  await fetchNotes();
};

  const deleteNote = async (id) => {
    if (!window.confirm("Are you sure you want to delete this note?")) {
    return;
  }

  try {
    await API.delete(`/${id}`);

    setNotes(notes.filter((note) => note._id !== id));

  } catch (err) {
    console.log(err);
  }
};

  return (
    <>
      <Navbar />

      <div className="container mt-4">

        <NoteForm
  onNoteAdded={addNote}
  selectedNote={selectedNote}
  onNoteUpdated={updateFinished}
/>

        <hr />

        {notes.map((note) => (
          <NoteCard
            key={note._id}
            note={note}
            onDelete={deleteNote}
            onEdit={editNote}
          />
        ))}

      </div>
    </>
  );
};

export default Home;