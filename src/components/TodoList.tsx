import React from 'react';
import { Todo } from '../interfaces/todo';
import TodoCard from './TodoCard';

interface Props {
  todos: Todo[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onUpdate: (id: number, newTitle: string) => void;
}

export default function TodoList({ todos, onToggle, onDelete, onUpdate }: Props) {
  if (todos.length === 0) {
    return <div className="text-center text-gray-500 py-8">Liste boş.</div>;
  }

  return (
    <div className="flex flex-col gap-3">
      {todos.map(todo => (
        <TodoCard 
          key={todo.id} 
          todo={todo} 
          onToggle={onToggle} 
          onDelete={onDelete} 
          onUpdate={onUpdate} 
        />
      ))}
    </div>
  );
}
