import React, { useContext } from 'react'
import editIcon from '/public/images/edit.svg'
import delIcon from '/public/images/del.svg'
import TodoContext from "../context"

const NotesItem = ({ note,  toggle }) => {
    
    const { deleteNoteHandler,  editNoteHandler } = useContext(TodoContext)
    
  return (
    <>
        <div className="notes__item">
            <div className={`notes__item-info ${!toggle ? 'active' : ''}`}>
                <h2 className="notes__item-title">{note.title}</h2>
                <span className="notes__item-date">{note.date}</span>
            </div>
            <p className="notes__item-text">{note.text}</p>
            <div className="notes__item-buttons">
                <button className="notes__item-button color" onClick={() => editNoteHandler(note)}>
                    <img src={editIcon} alt="" />
                    <span>РЕДАКТИРОВАТЬ</span>
                </button>
                <button className="notes__item-button color2" onClick={() => deleteNoteHandler(note.id)}>
                    <img src={delIcon} alt="" />
                    <span>Удалить</span>
                </button>
            </div>
        </div>
    </>
  )
}

export default NotesItem