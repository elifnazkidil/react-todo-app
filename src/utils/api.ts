import axios from 'axios';
import { Todo } from '../interfaces/todo';

const API_URL = 'https://jsonplaceholder.typicode.com/todos';

export const fetchTodos = async (): Promise<Todo[]> => {
  const response = await axios.get<Todo[]>(`${API_URL}?_limit=5`); // İlk 5'i çek
  return response.data;
};
