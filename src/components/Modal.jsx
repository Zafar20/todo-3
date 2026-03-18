import React, { useState } from 'react'
import { toast } from "react-toastify"
import { v4 } from 'uuid'

const Modal = ({ closeModal, addOrChangeNoteHandler, isEdit, currentNote }) => {

  let [title, setTitle] = useState(currentNote?.title ?? '')
  let [text, setText] = useState(currentNote?.text ?? '')

  const addNoteOrChange = () => {
    title = title.trim()
    text = text.trim()
    if (title.length > 0 && text.length > 0) {
      const note = {
        id: currentNote ? currentNote.id :  v4(),
        title: title,
        text: text,
        date: currentNote ? currentNote.date : new Date().toLocaleDateString()
      }
      addOrChangeNoteHandler(note)
      let message = currentNote ? 'изменена' : 'добавлена'
      toast.success(`Заметка успешно ${message}`, {
        position: 'top-right',
        autoClose: 2000
      })
      closeModal()
    }else {
      toast.error('Нужно минимум вести 2 символа', {
        position: 'top-right',
        autoClose: 2000
      })
    }

  }

  return (
    <>
      <div className="modal" onClick={() => closeModal()}>
        <div className="modal__box" onClick={(event) => event.stopPropagation()}>
          <h2 className="modal__box-title">
            {isEdit ? 'Изменить' : 'Добавить'} заметку
          </h2>
          <div className="modal__box-fields">
            <div className="modal__box-field">
              <input
                placeholder="title"
                type="text"
                className="modal__box-field-input"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
              />
              <span className="modal__box-field-span">Title</span>
            </div>
            <div className="modal__box-field">
              <input
                placeholder="text"
                type="text"
                className="modal__box-field-input"
                value={text}
                onChange={(event) => setText(event.target.value)}
              />
              <span className="modal__box-field-span">text</span>
            </div>
          </div>
          <div className="modal__box-buttons">
            <button onClick={() => closeModal()} className="modal__box-button color2">Отмена</button>
            <button onClick={() => addNoteOrChange()} className="modal__box-button color">
              {isEdit ? 'Изменить' : 'Добавить'}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Modal