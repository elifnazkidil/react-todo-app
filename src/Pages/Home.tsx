import React from 'react';
import { useTodos } from '../hooks/useTodos';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';

export default function Home() {
  const { todos, loading, addTodo, deleteTodo, updateTodo, toggleTodo } = useTodos();

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">Modern Görev & Veri Yönetimi</h1>
          <p className="text-gray-500">React + TypeScript + JSONPlaceholder API + LocalStorage</p>
        </div>

        <TodoForm onAdd={addTodo} />
        
        {loading ? (
          <div className="text-center py-8 text-indigo-500 font-semibold animate-pulse">
            Uzak API'den veriler yükleniyor...
          </div>
        ) : (
          <TodoList 
            todos={todos} 
            onToggle={toggleTodo} 
            onDelete={deleteTodo} 
            onUpdate={updateTodo} 
          />
        )}
      </div>
    </div>
  );
}
