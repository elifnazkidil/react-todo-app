import React, { useState } from 'react';
import { Todo } from '../interfaces/todo';

interface Props {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onUpdate: (id: number, newTitle: string) => void;
}

export default function TodoCard({ todo, onToggle, onDelete, onUpdate }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);

  const handleUpdate = () => {
    onUpdate(todo.id, editTitle);
    setIsEditing(false);
  };

  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
      <div className="flex items-center gap-3 flex-1">
        <input 
          type="checkbox" 
          checked={todo.completed} 
          onChange={() => onToggle(todo.id)}
          className="w-5 h-5 text-indigo-600 rounded cursor-pointer"
        />
        {isEditing ? (
          <input 
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="flex-1 border-b-2 border-indigo-500 focus:outline-none px-2"
            autoFocus
            onBlur={handleUpdate}
            onKeyDown={(e) => e.key === 'Enter' && handleUpdate()}
          />
        ) : (
          <span 
            onDoubleClick={() => setIsEditing(true)}
            className={`flex-1 cursor-pointer select-none ${todo.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}
          >
            {todo.title}
          </span>
        )}
      </div>
      <div className="flex gap-2 ml-4">
        <button 
          onClick={() => isEditing ? handleUpdate() : setIsEditing(true)}
          className="text-sm font-medium text-amber-500 hover:text-amber-700"
        >
          {isEditing ? 'Kaydet' : 'Düzenle'}
        </button>
        <button 
          onClick={() => onDelete(todo.id)}
          className="text-sm font-medium text-rose-500 hover:text-rose-700"
        >
          Sil
        </button>
      </div>
    </div>
  );
}
