import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addNote, deleteNote } from "../store/noteSlice"
import type { RootState } from "../store/store"

export default function CreateNote() {
  const dispatch = useDispatch()
  const notes = useSelector((state: RootState) => state.notes.notes)

  const [title, setTitle] = useState<string>("")
  const [description, setDescription] = useState<string>("")

  const handleAdd = () => {
    if (!title.trim() || !description.trim()) return

    dispatch(addNote({ title, description }))

    setTitle("")
    setDescription("")
  }

  return (
    <div>
      <h1>Notas</h1>
      <input
        type="text"
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Descripción"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button onClick={handleAdd}>Agregar nota</button>

      {notes.length === 0 ? (
        <p>No hay notas</p>
      ) : (
        notes.map(note => (
          <div key={note.id}>
            <h3>{note.title}</h3>
            <p>{note.description}</p>

            <button onClick={() => dispatch(deleteNote(note.id))}>
              Eliminar
            </button>
          </div>
        ))
      )}
    </div>
  )
}