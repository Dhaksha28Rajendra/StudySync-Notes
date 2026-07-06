const NoteCard = ({ note, onDelete, onEdit }) => {
  return (
    <div className="card shadow-sm mb-3">
      <div className="card-body">

        <h5>{note.title}</h5>

        <p>{note.content}</p>

        <small className="text-muted">
          {note.subject}
        </small>

        <div className="mt-3">
          <div className="mt-3">
  <button
    className="btn btn-warning me-2"
    onClick={() => onEdit(note)}
  >
    Edit
  </button>

  <button
    className="btn btn-danger"
    onClick={() => onDelete(note._id)}
  >
    Delete
  </button>
</div>
        </div>

      </div>
    </div>
  );
};

export default NoteCard;