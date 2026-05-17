import { createContext, useContext, useReducer } from 'react'
import { initialState } from './editorStore'
import { reducer } from './editorReducer'

const EditorContext = createContext(null)

export function EditorProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  return (
    <EditorContext.Provider value={{ state, dispatch }}>
      {children}
    </EditorContext.Provider>
  )
}

export function useEditor() {
  return useContext(EditorContext)
}