import { FaPlus } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

export default function Navbar({
  search,
  setSearch,
  onNewNote,
}) {
  const { logout } = useAuth();

  return (
    <div className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <h1 className="font-bold text-2xl">
        Notes App
      </h1>

      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        className="border p-2 rounded w-[300px]"
      />

      <div className="flex gap-3">
        <button
          onClick={onNewNote}
          className="bg-indigo-600 text-white px-4 py-2 rounded flex items-center gap-2"
        >
          <FaPlus />
          New
        </button>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
}