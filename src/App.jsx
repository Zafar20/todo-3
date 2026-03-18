import { useEffect, useState } from "react"
import Navbar from "./components/Navbar"
import Notes from "./components/Notes"
import editIcon from '/public/images/edit.svg'
import Modal from "./components/Modal"
import { ToastContainer } from "react-toastify"
import TodoContext from "./context"


function App() {
  
  
  const setLocalStorage = () => localStorage.notes = JSON.stringify(notes)
  const getLocalStorage = () => localStorage.notes ? JSON.parse(localStorage.notes) : []
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [notes, setNotes] = useState(getLocalStorage)
  const [isEdit, setIsEdit] = useState(false)
  const [currentNote, setCurrentNote] = useState(null)
  const [searchValue, setSearchValue] = useState('')
  
  const notesBySearchValue = notes.filter((note) => note.title.toLowerCase().includes(searchValue.toLowerCase()))
  

  
  const openModal = () => {
    setIsModalOpen(true)
  }
  
  const closeModal = () => {
    setIsModalOpen(false)
    setCurrentNote(null)
    setIsEdit(false)
  }
  
  const addOrChangeNoteHandler = (note) => {
    if(currentNote) {
        const updatedNotes = notes.map((item) => {
          if(item.id == note.id) {
            return note
          }
          return item
        })
        setNotes(updatedNotes)
    }else {
      setNotes([...notes, note])
    }
    
  }
  
  const deleteNoteHandler = (id) => {
    setNotes(notes.filter((note) => note.id != id))
  }
  
  const editNoteHandler = (note) => {
    setCurrentNote(note)
    setIsEdit(true)
    openModal()
  }
  

  useEffect(() => {
    setLocalStorage()
  }, [notes])
  
  
  return (
    <TodoContext.Provider value={{
      deleteNoteHandler,
      editNoteHandler
    }}>
      <ToastContainer/>
      <Navbar  searchValue={searchValue} setSearchValue={setSearchValue} />
      <Notes  notes={notesBySearchValue}/>
      {isModalOpen &&   
      <Modal 
        currentNote={currentNote}
        isEdit={isEdit} 
        addOrChangeNoteHandler={addOrChangeNoteHandler} 
        closeModal={closeModal}
      />}
      <button className="add" onClick={() => openModal()}>
        <img src={editIcon} alt="" />
      </button>
    </TodoContext.Provider>
  )
}

export default App
