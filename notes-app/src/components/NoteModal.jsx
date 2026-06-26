import { useState, useEffect } from "react";

export default function NoteModal({
  open,
  onClose,
  onSave,
  note,
}) {
  const [title, setTitle] = useState("");
  const [content, setContent] =
    useState("");

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    } else {
      setTitle("");
      setContent("");
    }
  }, [note]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
      <div className="bg-white p-6 rounded-xl w-[500px]">
        <h2 className="text-xl font-bold mb-4">
          {note ? "Edit Note" : "New Note"}
        </h2>

        <input
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          placeholder="Title"
          className="w-full border p-3 rounded mb-4"
        />

        <textarea
          value={content}
          onChange={(e) =>
            setContent(e.target.value)
          }
          rows="6"
          placeholder="Content"
          className="w-full border p-3 rounded"
        />

        <div className="flex justify-end gap-3 mt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded"
          >
            Cancel
          </button>

          <button
            onClick={() =>
              onSave(title, content)
            }
            className="px-4 py-2 bg-indigo-600 text-white rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}