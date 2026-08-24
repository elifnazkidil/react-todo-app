import { useState, useEffect } from 'react';
import { Todo } from '../interfaces/todo';
import { fetchTodos } from '../utils/api';
import { saveToStorage, getFromStorage } from '../utils/storage';

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeTodos = async () => {
      const localData = getFromStorage('app_todos');
      if (localData && localData.length > 0) {
        setTodos(localData);
      } else {
        try {
          const apiData = await fetchTodos();
          setTodos(apiData);
          saveToStorage('app_todos', apiData);
        } catch (error) {
          console.error("Veri çekme hatası:", error);
        }
      }
      setLoading(false);
    };
    initializeTodos();
  }, []);

  useEffect(() => {
    if (!loading) {
      saveToStorage('app_todos', todos);
    }
  }, [todos, loading]);

  const addTodo = (title: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      userId: 1,
      title,
      completed: false
    };
    setTodos([newTodo, ...todos]);
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const updateTodo = (id: number, newTitle: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, title: newTitle } : t));
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return { todos, loading, addTodo, deleteTodo, updateTodo, toggleTodo };
};
