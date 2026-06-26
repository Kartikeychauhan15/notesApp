import { FaTrash, FaEdit } from "react-icons/fa";

export default function NoteCard({
  note,
  onEdit,
  onDelete,
}) {
  return (
    <div className="bg-white rounded-xl shadow-md p-5">
      <h2 className="font-bold text-xl">
        {note.title}
      </h2>

      <p className="mt-3 text-slate-600">
        {note.content}
      </p>

      <div className="flex gap-4 mt-4">
        <button
          onClick={() => onEdit(note)}
          className="text-blue-600"
        >
          <FaEdit />
        </button>

        <button
          onClick={() => onDelete(note.id)}
          className="text-red-600"
        >
          <FaTrash />
        </button>
      </div>
    </div>
  );
}