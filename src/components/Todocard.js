import './styles.css'
import { useState} from 'react';
function Todocard(props) {
  const {todo, changeInToggle, deleteTodo,editTodo} = props
  const {id, text, completed} = todo
  const [isEditing,setIsEditing]=useState(false)
  const [editedText,setEditedText]=useState(text)

  const toggleCheckBox = () => {
    changeInToggle(id)
  }

  const deleteTriggered = () => {
    deleteTodo(id)
  }
  const editMode=()=>{
    setIsEditing(true)
  }
const saveEdit=()=>{
    if(editedText.trim()!==""){
        editTodo(id,editedText)
        setIsEditing(false)
    }
    else{
        alert("Task cannot be empty")
    }
}
const editedTextChange=(event)=>{
    setEditedText(event.target.value)
}

  return (
    <li className="todo-item">
      <div className="todo-left">
        {!isEditing && <input
          onChange={toggleCheckBox}
          type="checkbox"
          checked={completed}
        />}
        {isEditing?(
            <input class="w-50" value={editedText} onChange={editedTextChange} />
        ):
        <label
          className={completed ? "completed-task" : ""}
        >
          {text}
        </label>
        }

      </div>
      <div>
      {isEditing?(
       <svg onClick={saveEdit} xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi me-3 bi-floppy2" viewBox="0 0 16 16">
  <path d="M1.5 0h11.586a1.5 1.5 0 0 1 1.06.44l1.415 1.414A1.5 1.5 0 0 1 16 2.914V14.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 14.5v-13A1.5 1.5 0 0 1 1.5 0M1 1.5v13a.5.5 0 0 0 .5.5H2v-4.5A1.5 1.5 0 0 1 3.5 9h9a1.5 1.5 0 0 1 1.5 1.5V15h.5a.5.5 0 0 0 .5-.5V2.914a.5.5 0 0 0-.146-.353l-1.415-1.415A.5.5 0 0 0 13.086 1H13v3.5A1.5 1.5 0 0 1 11.5 6h-7A1.5 1.5 0 0 1 3 4.5V1H1.5a.5.5 0 0 0-.5.5m9.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5z"/>
</svg>
      ):(<svg onClick={editMode} xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi me-3 bi-pencil" viewBox="0 0 16 16">
      <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325"/>
      </svg>)}
      <svg
        onClick={deleteTriggered}
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        fill="currentColor"
        className="bi bi-trash-fill delete-icon"
        viewBox="0 0 16 16"
      >
        <path d="M2.5 1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1H3v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h.5a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zm3 4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5M8 5a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7A.5.5 0 0 1 8 5m3 .5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 1 0"/>
      </svg>
      </div>
    </li>
  )
}

export default Todocard