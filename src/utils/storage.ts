import { Todo } from '../interfaces/todo';

export const saveToStorage = (key: string, data: Todo[]) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const getFromStorage = (key: string): Todo[] | null => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : null;
};
