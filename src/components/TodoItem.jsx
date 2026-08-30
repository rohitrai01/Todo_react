import React, { useState } from "react";
import { Pencil, Check, Trash2 } from "lucide-react";
import { useTodo } from "../contexts";

function TodoItem({ todo }) {
  const [todoMsg, setTodoMsg] = useState(todo.todo);
  const [isTodoEditable, setIsTodoEditable] = useState(false);
  const { updateTodo, deleteTodo, toggleComplete } = useTodo();

  const toggleCompleted = () => toggleComplete(todo.id);

  const editTodo = () => {
    updateTodo({ ...todo, todo: todoMsg });
    setIsTodoEditable(false);
  };

  const handleEditClick = () => {
    if (todo.completed) return;
    isTodoEditable ? editTodo() : setIsTodoEditable(true);
  };

  return (
    <div
      className={`flex items-center gap-x-3 rounded-lg border border-black/10 px-3 py-2 shadow-sm shadow-white/50 transition-colors duration-300 text-black ${
        todo.completed ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"
      }`}
    >
      <input
        type="checkbox"
        className="h-4 w-4 shrink-0 cursor-pointer accent-black/70"
        checked={todo.completed}
        onChange={toggleCompleted}
      />

      <input
        type="text"
        className={`w-full rounded-lg border bg-transparent outline-none transition-colors duration-200 ${
          isTodoEditable
            ? "border-black/20 px-2 py-1 focus:ring-2 focus:ring-black/20"
            : "border-transparent"
        } ${todo.completed ? "text-black/50 line-through" : ""}`}
        value={todoMsg}
        onChange={(e) => setTodoMsg(e.target.value)}
        readOnly={!isTodoEditable}
      />

      <button
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/10 bg-gray-50 text-black/70 transition-all duration-150 hover:bg-gray-100 hover:scale-105 active:scale-95 disabled:opacity-40 disabled:hover:scale-100"
        onClick={handleEditClick}
        disabled={todo.completed}
        aria-label={isTodoEditable ? "Save todo" : "Edit todo"}
      >
        {isTodoEditable ? <Check size={16} /> : <Pencil size={16} />}
      </button>

      <button
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/10 bg-gray-50 text-red-500 transition-all duration-150 hover:bg-red-50 hover:scale-105 active:scale-95"
        onClick={() => deleteTodo(todo.id)}
        aria-label="Delete todo"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}

export default TodoItem;