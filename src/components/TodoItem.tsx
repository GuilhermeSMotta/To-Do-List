import { Todo } from "../types/todo";

interface TodoItemProps {
  todo: Todo;
  toggleTodo: (id: number) => void;
}

export default function TodoItem({ todo, toggleTodo }: TodoItemProps) {
  return (
    <li
      onClick={() => toggleTodo(todo.id)}
      className={`cursor-pointer p-2 border rounded ${
        todo.completed ? "line-through text-gray-500 bg-gray-100" : ""
      }`}
    >
      {todo.text}
    </li>
  );
}
