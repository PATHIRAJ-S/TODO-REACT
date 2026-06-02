import { useState } from 'react'
import { FaPlus } from "react-icons/fa";
import { FaTrashAlt } from "react-icons/fa";
import "./App.css";

function App() {
  const [Input, setInput] = useState("");
  const [Todo,setTodo] = useState([]);
  

  const addTodo = () => {
    if (Input === "") return;
    setTodo([...Todo,Input]);
    setInput("");

  };

  const  deletetodo = (index) => {
     setTodo(Todo.filter((_, i) => i !== index)); 
  }

  


  return (
   
    <div>
      <h1>MY TODO LIST</h1>

  <input type="text"
   placeholder='Add a new task.....'
    value={Input} 
  onChange={(e) => setInput(e.target.value)}/>
      <button onClick={addTodo}>
        <FaPlus/>
        </button>

        <ul>
          {Todo.map((todos, index) => (
            <li key={index}>
              {todos}
              <button onClick={() => deletetodo(index)}>
                <FaTrashAlt />
              </button>

            </li>
          ))}
        </ul>




    </div>
    
  )
}

export default App
