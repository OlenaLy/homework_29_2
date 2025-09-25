import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";

export default function TodoList() {
    const [text, setText] = useState("");
    const todos = useSelector((state) => state.todo.list);
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        
        dispatch({ 
            type: "ADD_TODO", 
            payload:  { _id: crypto.randomUUID(), text, isDone: false }
        });
        setText("");
    };

    return (
        <div> 
            <h2>Які завдання на сьогодні потрібно виконати?</h2>
            <form onSubmit={handleSubmit}>
                <input 
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Введи завдання"
                />
                <button type="submit"> ADD </button>
            </form>
            <ul>
                {todos.map((t) => (
                    <li key={t._id}>{t.text}</li>
                    
                ))}
            </ul>
            <footer>
                <h3>Загальна кількість завдань: {todos ? todos.length : 0} </h3>
            </footer>
        </div>
    );
}
