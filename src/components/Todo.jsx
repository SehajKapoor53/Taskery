const Todo = (props) => {
    const { setTodos, setFinished, setIsEditing, setTodoName, setEditDoneStatus } = props.utilities;

   const handleEdit = () => {
    setIsEditing(true)
    setTodoName(props.todo.text)
    setEditDoneStatus(props.todo)   // Just store the todo you're editing
}

    

    const handleDelete = () => {
        setTodos(prev => prev.filter(prevObj => prevObj !== props.todo))
        setFinished(prev => prev.filter(prevObj => prevObj !== props.todo))
    }
    const handleIsDone = () => {
        const updatedIsDone = !props.todo.isDone
        const updatedTodo = { ...props.todo, isDone: updatedIsDone }
        setTodos(prev => prev.filter(prevObj => prevObj !== props.todo))
        setFinished(prev => prev.filter(prevObj => prevObj !== props.todo))

        if (updatedIsDone) {
            setFinished(prev => [...prev, updatedTodo])
        } else {
            setTodos(prev => [...prev, updatedTodo])
        }

    }


    return (
        <div className='flex justify-between items-center bg-indigo-200 my-2 p-3 rounded-lg shadow-md'>
            <div className='flex items-center justify-center'>
                <input className='cursor-pointer' type="checkbox" name="isDone" checked={props.todo.isDone} onChange={handleIsDone} />
                <span className='mx-2'>{props.todo.text}</span>
            </div>
            <div className='flex items-center justify-center gap-5'>
                <button className='cursor-pointer bg-indigo-500 text-white rounded-lg px-2 py-1' onClick={handleEdit}>Edit</button>
                <button className='cursor-pointer bg-red-500 text-white rounded-lg px-2 py-1' onClick={handleDelete}>Delete</button>
            </div>
        </div>
    )

}
export default Todo
