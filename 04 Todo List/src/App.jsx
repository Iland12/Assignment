import { useState } from "react";
import "./App.css";

function TodoList() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  // Adding task
  const handleAdd = () => {
    if (task.trim() == "") return;
    setTodos([...todos, task]);
    setTask("");
  };

  // Deleting task
  const handleDelete = (hehe) => {
    // hehe>>the index no/value which to delete
    const newTodos = todos.filter((_, giu) => giu !== hehe); // _ >> task name & giu >> task number
    setTodos(newTodos);
  };

  return (
    <div className="todolist">
      <h2>Todo List</h2>
      <div className="input-box">
        <input
          type="text"
          placeholder="Enter the task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={handleAdd}>Add</button>
      </div>
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}
            <button onClick={() => handleDelete(index)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default TodoList;

//
//
// import { useState } from "react";
// import "./App.css";

// function TodoList() {
//   // State for input box
//   const [task, setTask] = useState("");

//   // State for todo list
//   const [todos, setTodos] = useState([]);

//   // ➕ Add task
//   const handleAdd = () => {
//     if (task.trim() === "") return; // stop if input is empty
//     setTodos([...todos, task]); // add task to list
//     setTask(""); // clear input box
//   };

//   // ❌ Delete task
//   const handleDelect = (hehe) => {
//     // hehe = index number of task to delete
//     const newTodos = todos.filter((_, giu) => giu !== hehe);
//     // _   = task name (not used)
//     // giu = task index number
//     setTodos(newTodos);
//   };

//   return (
//     <div className="todolist">
//       <h2>Todo List</h2>

//       {/* Input and Add button */}
//       <div className="input-box">
//         <input
//           type="text"
//           placeholder="Enter the task"
//           value={task}
//           onChange={(e) => setTask(e.target.value)}
//         />
//         <button onClick={handleAdd}>Add</button>
//       </div>

//       {/* Todo items */}
//       <ul>
//         {todos.map((todo, index) => (
//           <li key={index}>
//             {todo}
//             {/* IMPORTANT FIX IS HERE */}
//             <button onClick={() => handleDelect(index)}>Delete</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default TodoList;
