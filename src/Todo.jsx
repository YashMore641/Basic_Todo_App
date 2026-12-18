import { useState } from 'react';

export default function Todo() {
    const [newTodo, setnewTodo] = useState('');
    const [todos, setTodos] = useState([]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (newTodo.trim()) {
            setTodos([...todos, {
                text: newTodo,
                completed: false,
                date: new Date().toLocaleDateString(),
                time: new Date().toLocaleTimeString()
            }]);

            setnewTodo('');
        }
    };

    const handleDelete = (index) => {
        setTodos(todos.filter((todo, i) => i !== index));
    };

    return (
        <div>
            <h1>TODO APPLICATION</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Add New Todo"
                    value={newTodo}
                    onChange={(e) => setnewTodo(e.target.value)}
                />

                <button type="submit">Add Todo</button>
            </form>

            <ul>
                {todos.map((todo, index) => (
                    <li key={index}>
                        <span>{todo.text}</span>
                        <p>Date: {todo.date}</p>
                        <p>Time: {todo.time}</p>
                        <button
                            type="button"
                            onClick={() => handleDelete(index)}
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
