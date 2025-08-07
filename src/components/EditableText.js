import {useState} from 'react'
import './index.css'

const EditableText = () => {
  const [text, setText] = useState('')
  const [savedText, setSavedText] = useState('')
  const [isEditing, setIsEditing] = useState(true)

  const handleInputChange = event => {
    setText(event.target.value)
  }

  const handleSave = () => {
    setSavedText(text)
    setIsEditing(false)
  }

  const handleEdit = () => {
    setText(savedText)
    setIsEditing(true)
  }

  return (
    <div className="editable-text-container">
      <h1>Editable Text Input</h1>
      {isEditing ? (
        <div className="input-container">
          <input
            type="text"
            value={text}
            onChange={handleInputChange}
            className="text-input"
            placeholder="Enter text here"
          />
          <button type="button" className="save-button" onClick={handleSave}>
            Save
          </button>
        </div>
      ) : (
        <div className="display-container">
          <p className="saved-text">{savedText}</p>
          <button type="button" className="edit-button" onClick={handleEdit}>
            Edit
          </button>
        </div>
      )}
    </div>
  )
}

export default EditableText
