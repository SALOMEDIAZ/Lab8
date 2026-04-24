import { createSlice } from "@reduxjs/toolkit"
import type { Notes, Note } from "../types/note"

const initialState: Notes = {
  notes: []
}

const notesSlice = createSlice({
  name: "notas",
  initialState,
  reducers: {
    addNote: (state, action) => {
      const newNote: Note = {
        id: Date.now(),
        ...action.payload
      }
      state.notes.push(newNote)
    },

    deleteNote: (state, action) => {
      state.notes = state.notes.filter(note => note.id !== action.payload)
    }
  }
})

export const { addNote, deleteNote } = notesSlice.actions
export default notesSlice.reducer