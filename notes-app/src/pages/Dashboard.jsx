import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import NoteCard from "../components/NoteCard";
import NoteModal from "../components/NoteModal";

import {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
} from "../services/notesService";

import toast from "react-hot-toast";

export default function Dashboard() {
  const [notes, setNotes] = useState([]);

  const [search, setSearch] =
    useState("");

  const [open, setOpen] =
    useState(false);

  const [selectedNote, setSelectedNote] =
    useState(null);

  useEffect(() => {
    fetchNotes();
  }, []);

  async function fetchNotes() {
    const { data } = await getNotes();

    if (data) setNotes(data);
  }

  async function handleSave(
    title,
    content
  ) {
    if (!title) {
      toast.error("Title required");
      return;
    }

    if (selectedNote) {
      await updateNote(
        selectedNote.id,
        title,
        content
      );

      toast.success(
        "Note updated"
      );
    } else {
      await createNote(
        title,
        content
      );

      toast.success(
        "Note created"
      );
    }

    fetchNotes();

    setOpen(false);
    setSelectedNote(null);
  }

  async function handleDelete(id) {
    const confirmDelete =
      window.confirm(
        "Delete this note?"
      );

    if (!confirmDelete) return;

    await deleteNote(id);

    toast.success(
      "Note deleted"
    );

    fetchNotes();
  }

  const filteredNotes =
    notes.filter(
      (note) =>
        note.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        note.content
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar
        search={search}
        setSearch={setSearch}
        onNewNote={() => {
          setSelectedNote(null);
          setOpen(true);
        }}
      />

      <div className="grid md:grid-cols-3 gap-6 p-6">
        {filteredNotes.map(
          (note) => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={(note) => {
                setSelectedNote(
                  note
                );
                setOpen(true);
              }}
              onDelete={
                handleDelete
              }
            />
          )
        )}
      </div>

      <NoteModal
        open={open}
        note={selectedNote}
        onClose={() =>
          setOpen(false)
        }
        onSave={handleSave}
      />
    </div>
  );
}