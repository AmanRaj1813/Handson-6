import { useState } from "react";
import './toDo.css';

function ToDoApp(){
    const [todos, setTodos] = useState([]);
    const [inputValue, setInputValue] = useState('');

    const handleInputChange = (e) =>{
        setInputValue(e.target.value);
    };

    const addTodo = () =>{
        if(inputValue.trim() !== ''){
            setTodos([...todos,{ id: Date.now(), text: inputValue}]);
            setInputValue('');

        }
    };
     const deleteTodo = (id) =>{
        setTodos(todos.filter(todo => todo.id !== id));
    };
    
    return(
        <>
        <div className="app">
            <h1> Smart To-Do App</h1>
            <div className="add-todo">
            <input type="text" value={inputValue} onChange={handleInputChange} placeholder="Enter a task.." />
            <button onClick={addTodo}>Add Task</button>
            </div>
            {todos.length >5 && (<div className="warning">You have too many tasks!</div>)}
            <div className="todos-container">
            {todos.length === 0 ? (
            <p className="empty-message">No tasks yet!</p>
            ) : (
            <ul className="todos-list">
            {todos.map((todo) => ( <li key={todo.id} className="todo-item">
            <span>{todo.text}</span>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
            </li>
            ))}
            </ul>
                    )}
            </div>
        </div>
        
        </>
    )
}

export default ToDoApp;