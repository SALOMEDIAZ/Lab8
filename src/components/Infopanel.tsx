import { useSelector } from "react-redux"
import type { RootState } from "../store/store"

export default function InfoPanel() {
  const notes = useSelector((state: RootState) => state.notes.notes)

  const total = notes.length
  const lastNote = notes[notes.length - 1]

  return (
    <div>
      <h2>Resumen</h2>
      <p>Total de notas: {total}</p>
      <p>
        Última nota: {lastNote ? lastNote.title : "No hay notas"}
      </p>
    </div>
  )
}