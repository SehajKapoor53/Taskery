import './App.css'
import Navbar from './components/Navbar'
import Todo from './components/Todo'
import { useState, useEffect} from 'react'
const STORAGE_KEY = "taskery-data";

const loadFromStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
};


function App() {
  const saved = loadFromStorage();
  
  const [todoName, setTodoName] = useState('')
  const [todos, setTodos] = useState(() => saved?.todos || []);
  const [finished, setFinished] = useState(() => saved?.finished || []);
  const [nextId, setNextId] = useState(() => saved?.nextId || 0);
  const [showFinished, setShowFinished] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [editDoneStatus, setEditDoneStatus] = useState(null)

  useEffect(() => {
  const data = {
    todos,
    finished,
    nextId,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}, [todos, finished, nextId]);


  const handleInput = (e) => {
    setTodoName(e.target.value)
  }

  const handleView = () => {
    setShowFinished(!showFinished)
  }

  const handleAdd = () => {
    if (todoName.trim() === '') {
      setTodoName('')
      return
    }

    // EDIT MODE
    if (isEditing) {
      if (editDoneStatus.isDone) {
        // Edit a FINISHED todo
        setFinished(prev =>
          prev.map(t =>
            t.id === editDoneStatus.id
              ? { ...t, text: todoName }
              : t
          )
        )
      } else {
        // Edit a NORMAL todo
        setTodos(prev =>
          prev.map(t =>
            t.id === editDoneStatus.id
              ? { ...t, text: todoName }
              : t
          )
        )
      }

      setTodoName('')
      setIsEditing(false)
      setEditDoneStatus(null)
      return
    }

    // ADD MODE
    const newTodo = { id: nextId, text: todoName, isDone: false }
    setNextId(nextId + 1)
    setTodos(prev => [...prev, newTodo])
    setTodoName('')
  }


  return (
    <>
      <Navbar />
      <div className="flex flex-col md:flex-row justify-center items-center w-full px-4 gap-3">

        <input value={todoName} placeholder='Todo Name' className="w-full max-w-xl my-5 p-4 border rounded-2xl outline-none" onChange={handleInput} />
        {/* <button className='bg-indigo-500 text-white cursor-pointer rounded-2xl w-15 h-10' onClick={handleAdd}>{isEditing ? "Edit" : "Add"}</button> */}
        <button onClick={handleAdd} className="bg-indigo-500 text-white rounded-2xl w-full md:w-20 h-10">{isEditing ? "Edit" : "Add"}</button>

      </div>
      <div className='mx-3 px-3'>
        <input type="checkbox" name="showFinished" onChange={handleView} /> <span>Show Finished Tasks</span></div>
      <div className="bg-indigo-500 my-5 p-5 rounded-lg mx-2">
        <h1 className='text-xl font-bold'>Your Todos</h1>
      </div>
      <div id="todos" className='mx-5'>
        {showFinished ? (
          finished.length === 0 ? (
            <h1 className='text-center text-gray-500'>No Todos Finished Yet</h1>
          ) : (
            finished.map((todo) => (
              <Todo
                key={todo.id}
                todo={todo}                                   // renamed prop
                utilities={{ setTodos, setFinished, setIsEditing, setTodoName, setEditDoneStatus }} // pass object
              />
            ))
          )
        ) : todos.length === 0 ? (
          <h1 className='text-center text-gray-500'>No Todos Available. Please add some todos.</h1>
        ) : (
          todos.map((todo) => (
            <Todo

              key={todo.id}
              todo={todo}
              utilities={{ setTodos, setFinished, setIsEditing, setTodoName, setEditDoneStatus }}
            />
          ))
        )}
      </div>
    </>
  )
}

export default App