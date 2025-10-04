import { useState } from "react";
import "./todo.css";

function ToDoList() {
    const [inputValue, setInputValue] = useState('');
    const [todo, setToDo] = useState([]);
    const [editIndex, setEditIndex] = useState(null);
    const [editValue, setEditValue] = useState('')

    function addToDo() {
        if (inputValue === '') {
            alert("Plz add todo")
        } else {
            const tempToDo = [...todo];
            tempToDo.push(inputValue);
            setToDo(tempToDo);
            setInputValue('');
        }

    }
    function deleteToDo(index) {
        const delToDo = [...todo]
        delToDo.splice(index, 1)
        setToDo(delToDo)
    }
    function startEditing(index) {
        setEditIndex(index);
        setEditValue(todo[index])
    }
    function saveEditing() {
        const editTodo = [...todo]
        editTodo[editIndex] = editValue
        setToDo(editTodo);
        setEditIndex(null)
        setEditValue('')
    }
    function cancelEdit() {
        setEditIndex(null)
        setEditValue('')
    }
    return (
        <div className="todo-app">
        <h1 className="todo-title">My ToDo List</h1>
      
        <div className="input-wrapper">
          <input
            type="text"
            className="todo-input"
            placeholder="Add a new todo..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addToDo()}
          />
          <button className="add-btn" onClick={addToDo}>Add</button>
        </div>
      
        <div className="todo-list">
          {todo.length === 0 && <p className="empty-msg">No todos here! Add some.</p>}
      
          {todo.map((todoData, index) => (
            <div key={index} className="todo-item">
              {editIndex === index ? (
                <>
                  <input
                    type="text"
                    className="edit-input"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') saveEditing();
                      if (e.key === 'Escape') cancelEdit();
                    }}
                  />
                  <button className="save-btn" onClick={saveEditing}>Save</button>
                  <button className="cancel-btn" onClick={cancelEdit}>Cancel</button>
                </>
              ) : (
                <>
                  <span className="todo-text">{todoData}</span>
                  <div className="btn-group">
                    <button className="edit-btn" onClick={() => startEditing(index)}>Edit</button>
                    <button className="delete-btn" onClick={() => deleteToDo(index)}>Delete</button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
      
    );
}

export default ToDoList;
